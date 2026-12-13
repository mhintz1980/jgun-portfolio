import { AdditiveBlending, BufferGeometry, Float32BufferAttribute, Points, ShaderMaterial } from 'three'
import type { ResourceScope } from './resourceScope'

// Project the view ray onto two stationary cylindrical shells. The distant
// clerestory and nearer uprights slide past one another as the lens travels.
export const workshopFragment = /* glsl */ `
varying vec3 vWorldRay;
uniform float uWorkshop;

vec2 bay(vec3 ray, float radius, float count) {
  vec2 dir = ray.xz;
  float a = max(dot(dir,dir),.0001);
  float b = dot(cameraPosition.xz,dir);
  float c = dot(cameraPosition.xz,cameraPosition.xz)-radius*radius;
  float t = (sqrt(max(b*b-a*c,0.))-b)/a;
  vec3 hit = cameraPosition + ray*t;
  return vec2(atan(hit.z,hit.x)*count/6.2831853,hit.y/radius);
}

vec3 workshop(vec3 ray) {
  vec2 farWall = bay(ray, 7.5, 14.);
  float id = floor(farWall.x);
  float seed = fract(sin(id*43.12+11.3)*698.1);
  float x = abs(fract(farWall.x)-.5);
  float y = farWall.y;
  float sky = smoothstep(-.52,.32,y);
  vec3 light = mix(vec3(.009,.014,.024),vec3(.038,.077,.129),sky);
  float windowPane = (1.-smoothstep(.31,.49,x))*smoothstep(-.23,.22,y);
  light += vec3(.038,.089,.15)*windowPane*(.28+seed);
  // Out-of-focus high windows, warm task lamps and a dark beam below them.
  float line = y-.18-.08*seed;
  float bar = (1.-smoothstep(.24,.43,x))*exp(-line*line*820.);
  light += vec3(.13,.24,.32)*bar;
  float lamp = length(vec2(x*.44,y+.055-.14*seed));
  light += vec3(.64,.33,.11)*(.12*exp(-lamp*lamp*130.)+.7*(1.-smoothstep(.006,.03,lamp)))*step(.32,seed);
  light *= .44+.56*smoothstep(.012,.075,abs(y+.13));
  vec2 frame = bay(ray,2.1,9.);
  float post = abs(fract(frame.x+.21)-.5);
  light *= .24+.76*smoothstep(.035,.128,post);
  light += vec3(.033,.056,.075)*exp(-pow(abs(post-.105)*34.,2.));
  return mix(light,vec3(.01,.016,.025),smoothstep(.4,.94,abs(ray.y)));
}
`

// One depth-tested draw for suspended flecks. Fixed world positions keep
// forward, reverse and direct seeks identical without a particle simulation.
export function workshopDust(owned: ResourceScope) {
  const geometry = owned.own(new BufferGeometry())
  const positions = new Float32Array(1000 * 3)
  let seed = 9527
  const rand = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) | 0
    return (seed >>> 0) / 4294967296
  }
  for (let i = 0; i < positions.length; i += 3) {
    const angle = rand() * Math.PI * 2
    const radius = 0.16 + rand() * 1.65
    positions[i] = radius * Math.cos(angle)
    positions[i + 1] = (rand() - 0.5) * radius * 1.45
    positions[i + 2] = radius * Math.sin(angle)
  }
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  const material = owned.own(
    new ShaderMaterial({
      uniforms: { uStrength: { value: 0 }, uHeight: { value: 1 } },
      depthWrite: false,
      transparent: true,
      blending: AdditiveBlending,
      toneMapped: false,
      vertexShader: `
      uniform float uHeight;
      varying float vGlint;
      varying float vSeed;
      void main(){
        vec4 eye = modelViewMatrix*vec4(position,1.);
        float z = -eye.z;
        vSeed = fract(position.x*142.3+position.z*83.);
        vGlint = smoothstep(.12,.45,z)*(1.-smoothstep(1.3,2.4,z));
        gl_Position = projectionMatrix*eye;
        gl_PointSize = clamp((.0014+.004*vSeed*vSeed)*uHeight/max(.14,z),1.5,17.);
      }`,
      fragmentShader: `
      uniform float uStrength;
      varying float vGlint;
      varying float vSeed;
      void main() {
        vec2 q = gl_PointCoord-.5;
        float d = dot(q,q);
        float weight = (.24*exp(-d*19.)+.65*exp(-d*74.))*vGlint*uStrength;
        gl_FragColor = vec4(mix(vec3(.49,.78,1.),vec3(1.,.68,.33),step(.76,vSeed)),weight);
      }`,
    }),
  )
  const dust = new Points(geometry, material)
  dust.name = 'workshop-dust'
  dust.frustumCulled = false
  dust.renderOrder = 4
  return dust
}

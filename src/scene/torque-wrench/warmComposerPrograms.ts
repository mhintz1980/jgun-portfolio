import {
  type Camera,
  HalfFloatType,
  type Material,
  Mesh,
  type Object3D,
  type Scene,
  type WebGLRenderer,
  WebGLRenderTarget,
} from 'three'

// BackgroundWorld draws into a linear half-float buffer. Compiling against the
// screen selects different output and tone-mapping programs, unused in playback.
export function warmComposerPrograms(
  gl: WebGLRenderer,
  scene: Scene,
  camera: Camera,
  transition?: { ring: Object3D; wrench: Object3D; portal: Object3D; sourceRing: Object3D },
) {
  const previous = gl.getRenderTarget()
  const face = gl.getActiveCubeFace()
  const level = gl.getActiveMipmapLevel()
  const target = new WebGLRenderTarget(1, 1, { type: HalfFloatType })
  const { ring, wrench, portal, sourceRing } = transition ?? {}
  const ringVisible = ring?.visible
  const portalVisible = portal?.visible
  const opaque = new Set<Material>()
  try {
    gl.setRenderTarget(target)
    if (ring && wrench && portal && sourceRing) {
      // The ring adds two lights. During its entrance the wrench fades with
      // the portal light still on, then the sheet and its light retire.
      ring.visible = true
      // The opaque original reappears under the fading close-up on return.
      portal.visible = false
      gl.compile(sourceRing, camera, scene)
      portal.visible = true
      gl.compile(sourceRing, camera, scene)
      const collectOpaque = (object: Object3D) => {
        if (!(object instanceof Mesh)) return
        for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
          if (!material.transparent) opaque.add(material)
        }
      }
      wrench.traverse(collectOpaque)
      ring.traverse(collectOpaque)
      for (const material of opaque) material.transparent = true
      gl.compile(scene, camera)
      portal.visible = false
    }
    gl.compile(scene, camera)
  } finally {
    for (const material of opaque) material.transparent = false
    if (ring && ringVisible !== undefined) ring.visible = ringVisible
    if (portal && portalVisible !== undefined) portal.visible = portalVisible
    gl.setRenderTarget(previous, face, level)
    target.dispose()
  }
}

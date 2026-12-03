#!/usr/bin/env node
// Launch gate for dist/ (studiomark.dev): run after `npm run build`, before any deploy.
// Fails closed (exit 1) when a required page or asset is missing, when anything M249 ships,
// when any file exceeds the 24 MiB Cloudflare Pages guard (`R2`), or when raw 3D CAD/mesh
// geometry ships under armament paths (`R1`).
// Usage: node scripts/verify-launch-dist.mjs [--dist=dist]
import { existsSync, readdirSync, readFileSync, realpathSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { runInNewContext } from 'node:vm'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

export const MAX_CF_PAGES_BYTES = 24 * 1024 * 1024

export const FORBIDDEN_ARMAMENT_3D_EXT = new Set([
  '.glb',
  '.gltf',
  '.obj',
  '.fbx',
  '.step',
  '.stp',
  '.iges',
  '.igs',
  '.sldprt',
  '.sldasm',
  '.x_t',
  '.x_b',
  '.blend',
  '.stl',
])

const ARMAMENT_PATH = /(?:^armament\/|(?:^|\/)armament[-_/.])/i

export const REQUIRED = [
  'index.html',
  'torque-wrench/index.html',
  'quiet-machine/index.html',
  'home/index.html',
  'armament/index.html',
  ...[
    'armament-receiver',
    'armament-sections',
    'gearbox-housing',
    'gearbox-sections',
    'pump-assembly',
    'pump-door',
  ].map((name) => `home/drawings/${name}.webp`),
  'models/Default.glb',
  'models/knurling-tool.glb',
  'models/manufacturing-core-full.glb',
  'models/manufacturing-core-lite.glb',
  'models/msp-enclosure.glb',
  'models/rl300-lite.glb',
  'models/rl300-extra-parts.glb',
  'models/role-map.json',
  'draco/draco_decoder.js',
  'draco/draco_decoder.wasm',
  'draco/draco_wasm_wrapper.js',
  'drawing/jgun-sheet-v2.bin.gz',
  ...[1, 2, 3, 4, 5, 6, 7].flatMap((n) => [
    `images/rl300-shot-0${n}-poster.webp`,
    `images/rl300-shot-0${n}-poster-960.webp`,
  ]),
  ...[
    'assembled-finale',
    'cool-stress',
    'cutter-exit',
    'hobbed',
    'material-attempts',
    'revised-blank',
    'support-after',
    'support-before',
  ].flatMap((name) => [`inspection/shaft/${name}-desktop.webp`, `inspection/shaft/${name}-narrow.webp`]),
]

// Text files that ship code or markup; M249 must not appear in any of them.
const TEXT_EXT = new Set(['.html', '.js', '.mjs', '.css', '.json', '.txt', '.svg', '.map'])
const M249 = /m249/i

export function isForbiddenArmament3dPath(relPath) {
  const norm = relPath.split(path.sep).join('/')
  if (!ARMAMENT_PATH.test(norm)) return false
  const ext = path.extname(norm).toLowerCase()
  if (FORBIDDEN_ARMAMENT_3D_EXT.has(ext)) return true
  if (ext === '.gz' || ext === '.br') {
    const innerExt = path.extname(norm.slice(0, -ext.length)).toLowerCase()
    if (FORBIDDEN_ARMAMENT_3D_EXT.has(innerExt)) return true
  }
  return false
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name)
    if (statSync(full).isDirectory()) walk(full, out)
    else out.push(full)
  }
  return out
}

export function verifyLaunchDist(distDir) {
  const failures = []
  const warnings = []

  if (!existsSync(distDir)) {
    return {
      ok: false,
      exists: false,
      failures: [`${distDir} does not exist. Run npm run build first.`],
      warnings,
      fileCount: 0,
      totalBytes: 0,
    }
  }

  for (const file of REQUIRED) {
    const full = path.join(distDir, file)
    if (!existsSync(full)) failures.push(`missing ${file}`)
    else if (statSync(full).size === 0) failures.push(`empty ${file}`)
  }

  const files = walk(distDir)
  let totalBytes = 0
  for (const full of files) {
    const rel = path.relative(distDir, full).split(path.sep).join('/')
    const fileSize = statSync(full).size
    totalBytes += fileSize

    // R2: Cloudflare Pages 25 MiB hard per-file limit guard (24 MiB safety ceiling).
    if (fileSize > MAX_CF_PAGES_BYTES) {
      failures.push(
        `Cloudflare Pages 24 MiB limit exceeded (${(fileSize / 1048576).toFixed(2)} MiB > 24.00 MiB): ${rel}`,
      )
    }

    // R1: Zero raw 3D CAD/mesh geometry may ship under armament paths.
    if (isForbiddenArmament3dPath(rel)) {
      failures.push(`forbidden armament 3D geometry shipped (R1): ${rel}`)
    }

    if (M249.test(rel)) failures.push(`M249 file shipped: ${rel}`)
    if (TEXT_EXT.has(path.extname(full)) && M249.test(readFileSync(full, 'utf8')))
      failures.push(`M249 reference in ${rel}`)
    if (/^assets\/draco_/.test(rel)) failures.push(`unused hashed Draco copy shipped: ${rel}`)
    // Page entries must not preload the heavy Three.js chunk; it loads with the scene, not the HTML.
    if (rel.endsWith('.html') && /rel="modulepreload"[^>]*BufferGeometryUtils/.test(readFileSync(full, 'utf8')))
      failures.push(`${rel} preloads the Three.js chunk`)
  }

  // The root is a redirect shell and must not pull the legacy root app.
  const rootHtml = existsSync(path.join(distDir, 'index.html'))
    ? readFileSync(path.join(distDir, 'index.html'), 'utf8')
    : ''
  if (/<script[^>]+type="module"/.test(rootHtml))
    failures.push('dist/index.html loads a module script (legacy root app shipped)')
  const redirectScript =
    /<!-- shell:redirect:begin -->[\s\S]*?<script>([\s\S]*?)<\/script>[\s\S]*?<!-- shell:redirect:end -->/.exec(
      rootHtml,
    )?.[1]
  if (!redirectScript) failures.push('dist/index.html is missing its redirect script')
  else {
    const probes = [
      ['', '', '/home/'],
      ['?study=other&quality=lite', '#detail', '/home/?study=other&quality=lite#detail'],
      ['?study=rl300&quality=lite', '#air', '/quiet-machine/?quality=lite#air'],
    ]
    for (const [search, hash, expected] of probes) {
      const calls = []
      try {
        runInNewContext(
          redirectScript,
          { URLSearchParams, location: { search, hash, replace: (url) => calls.push(url) } },
          { timeout: 1000 },
        )
        if (calls.length !== 1 || calls[0] !== expected)
          failures.push(`dist/index.html redirect ${search}${hash} expected ${expected}, got ${JSON.stringify(calls)}`)
      } catch (error) {
        failures.push(`dist/index.html redirect ${search}${hash} failed: ${error.message}`)
      }
    }
  }

  const homePath = path.join(distDir, 'home/index.html')
  if (existsSync(homePath)) {
    const homeHtml = readFileSync(homePath, 'utf8').replace(/<!--[\s\S]*?-->/g, '')
    const homeHead = /<head\b[\s\S]*?<\/head>/i.exec(homeHtml)?.[0] ?? ''
    if (
      !/<meta\s+name="robots"\s+content="index,\s*follow"/i.test(homeHead) ||
      /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(homeHead)
    ) {
      failures.push('dist/home/index.html must have an indexable robots directive')
    }
  }

  return {
    ok: failures.length === 0,
    exists: true,
    failures,
    warnings,
    fileCount: files.length,
    totalBytes,
  }
}

function isDirectCliInvocation(metaUrl) {
  if (!process.argv[1]) return false
  try {
    return realpathSync(path.resolve(process.argv[1])) === realpathSync(fileURLToPath(metaUrl))
  } catch {
    return path.resolve(process.argv[1]) === fileURLToPath(metaUrl)
  }
}

if (isDirectCliInvocation(import.meta.url)) {
  const distArg = process.argv.find((arg) => arg.startsWith('--dist='))
  const DIST = path.resolve(ROOT, distArg ? distArg.slice('--dist='.length) : 'dist')
  const result = verifyLaunchDist(DIST)

  if (!result.exists) {
    console.error(`verify-launch-dist: ${DIST} does not exist. Run npm run build first.`)
    process.exit(1)
  }

  for (const line of result.warnings) console.warn(`WARN  ${line}`)
  if (!result.ok) {
    for (const line of result.failures) console.error(`FAIL  ${line}`)
    console.error(`verify-launch-dist: ${result.failures.length} failure(s) in ${DIST}`)
    process.exit(1)
  }
  console.log(
    `verify-launch-dist: OK — ${result.fileCount} files, ${(result.totalBytes / 1048576).toFixed(2)} MB, ${REQUIRED.length} required present, zero M249, zero armament 3D, all <= 24 MiB.`,
  )
}

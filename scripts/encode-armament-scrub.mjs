#!/usr/bin/env node
// Encode an ITAR-safe rendered PNG/WebP frame sequence into short-GOP scrubbable MP4 chunks (`R6`),
// a `hero.webp` poster, and progressive coarse WebP frames, failing closed above 24 MiB (`R2`).
//
// Usage:
//   node scripts/encode-armament-scrub.mjs \
//     --frames-dir=.scratch/armament-frames \
//     --pattern=frame_%04d.png \
//     --out-dir=public/armament \
//     [--manifest=public/armament/walkthrough-manifest.json] \
//     [--fps=30] [--chunk-frames=180] [--crf=21] [--max-chunk-mb=15] [--coarse-step=30]

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const MAX_CF_PAGES_BYTES = 24 * 1024 * 1024

function readFlagValue(argv, index, inlineValue, flagName) {
  if (inlineValue !== undefined) return { value: inlineValue, nextIndex: index }
  if (index + 1 >= argv.length) {
    throw new Error(`Missing value for ${flagName}`)
  }
  return { value: argv[index + 1], nextIndex: index + 1 }
}

export function parseEncodeCliArgs(argv) {
  const parsed = {
    framesDir: '',
    pattern: 'frame_%04d.png',
    outDir: '',
    manifestPath: '',
    fps: 30,
    fpsExplicit: false,
    chunkFrames: 180,
    chunkFramesExplicit: false,
    crf: 21,
    maxChunkMb: 15,
    coarseStep: 30,
    coarseStepExplicit: false,
    posterFrame: 0,
    writeManifest: true,
    dryRun: false,
    help: false,
  }

  for (let i = 0; i < argv.length; i += 1) {
    const raw = argv[i]
    if (raw === '--help' || raw === '-h') {
      parsed.help = true
      continue
    }
    if (raw === '--dry-run') {
      parsed.dryRun = true
      continue
    }
    if (raw === '--no-write-manifest') {
      parsed.writeManifest = false
      continue
    }

    const eqIdx = raw.indexOf('=')
    const name = eqIdx >= 0 ? raw.slice(0, eqIdx) : raw
    const inline = eqIdx >= 0 ? raw.slice(eqIdx + 1) : undefined

    switch (name) {
      case '--frames-dir': {
        const res = readFlagValue(argv, i, inline, name)
        parsed.framesDir = res.value
        i = res.nextIndex
        break
      }
      case '--pattern': {
        const res = readFlagValue(argv, i, inline, name)
        parsed.pattern = res.value
        i = res.nextIndex
        break
      }
      case '--out-dir': {
        const res = readFlagValue(argv, i, inline, name)
        parsed.outDir = res.value
        i = res.nextIndex
        break
      }
      case '--manifest': {
        const res = readFlagValue(argv, i, inline, name)
        parsed.manifestPath = res.value
        i = res.nextIndex
        break
      }
      case '--fps': {
        const res = readFlagValue(argv, i, inline, name)
        parsed.fps = Number(res.value)
        parsed.fpsExplicit = true
        i = res.nextIndex
        break
      }
      case '--chunk-frames': {
        const res = readFlagValue(argv, i, inline, name)
        parsed.chunkFrames = Number(res.value)
        parsed.chunkFramesExplicit = true
        i = res.nextIndex
        break
      }
      case '--crf': {
        const res = readFlagValue(argv, i, inline, name)
        parsed.crf = Number(res.value)
        i = res.nextIndex
        break
      }
      case '--max-chunk-mb': {
        const res = readFlagValue(argv, i, inline, name)
        parsed.maxChunkMb = Number(res.value)
        i = res.nextIndex
        break
      }
      case '--coarse-step': {
        const res = readFlagValue(argv, i, inline, name)
        parsed.coarseStep = Number(res.value)
        parsed.coarseStepExplicit = true
        i = res.nextIndex
        break
      }
      case '--poster-frame': {
        const res = readFlagValue(argv, i, inline, name)
        parsed.posterFrame = Number(res.value)
        i = res.nextIndex
        break
      }
      default:
        throw new Error(`Unknown CLI argument: ${raw}`)
    }
  }

  if (!parsed.help) {
    if (!parsed.framesDir) throw new Error('--frames-dir is required')
    if (!parsed.outDir) throw new Error('--out-dir is required')
    if (!(parsed.fps > 0) || !Number.isFinite(parsed.fps)) throw new Error('--fps must be a positive number')
    if (!(parsed.chunkFrames >= 1) || !Number.isInteger(parsed.chunkFrames)) {
      throw new Error('--chunk-frames must be an integer >= 1')
    }
    if (!(parsed.crf >= 0 && parsed.crf <= 51) || !Number.isFinite(parsed.crf)) {
      throw new Error('--crf must be between 0 and 51')
    }
    if (!(parsed.maxChunkMb > 0) || !Number.isFinite(parsed.maxChunkMb)) {
      throw new Error('--max-chunk-mb must be a positive number')
    }
    if (!(parsed.coarseStep >= 1) || !Number.isInteger(parsed.coarseStep)) {
      throw new Error('--coarse-step must be an integer >= 1')
    }
  }

  return parsed
}

export function compilePrintfFramePattern(pattern) {
  const match = /^(.*?)%(0?\d*)d(.*)$/.exec(pattern)
  if (!match) {
    throw new Error(`--pattern "${pattern}" must contain a printf integer token such as %04d or %d`)
  }
  const [, prefix, widthSpec, suffix] = match
  const padWidth = widthSpec.startsWith('0') && widthSpec.length > 1 ? Number(widthSpec) : 0
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const regex = new RegExp(`^${esc(prefix)}(\\d+)${esc(suffix)}$`)
  return {
    regex,
    format(index) {
      const digits = padWidth > 0 ? String(index).padStart(padWidth, '0') : String(index)
      return `${prefix}${digits}${suffix}`
    },
  }
}

export function discoverFrameSequence(framesDir, pattern) {
  if (!fs.existsSync(framesDir)) {
    throw new Error(`Frames directory does not exist: ${framesDir}`)
  }
  const compiled = compilePrintfFramePattern(pattern)
  const matched = []
  for (const name of fs.readdirSync(framesDir)) {
    const m = compiled.regex.exec(name)
    if (m) {
      matched.push({ number: Number(m[1]), name })
    }
  }
  matched.sort((a, b) => a.number - b.number)
  if (matched.length === 0) {
    throw new Error(`No frame files matching "${pattern}" found in ${framesDir}`)
  }

  for (let i = 1; i < matched.length; i += 1) {
    if (matched[i].number !== matched[i - 1].number + 1) {
      throw new Error(
        `Non-contiguous frame sequence in ${framesDir}: gap between ${matched[i - 1].name} and ${matched[i].name}`,
      )
    }
  }

  return {
    count: matched.length,
    firstNumber: matched[0].number,
    files: matched.map((item) => path.join(framesDir, item.name)),
    formatFileName: compiled.format,
  }
}

function sanitizeSlug(id) {
  return (
    String(id)
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'chunk'
  )
}

function roundProgress(value) {
  return Number(value.toFixed(6))
}

export function planMediaChunks({ frameCount, chunkFrames = 180, chapters = [], chunkFramesExplicit = false }) {
  if (!(frameCount >= 1) || !Number.isInteger(frameCount)) {
    throw new Error(`frameCount must be a positive integer, got ${frameCount}`)
  }

  const rawSlices = []

  if (Array.isArray(chapters) && chapters.length > 0) {
    let cursor = 0
    for (let i = 0; i < chapters.length; i += 1) {
      if (cursor >= frameCount) break
      const ch = chapters[i]
      const isLast = i === chapters.length - 1
      const targetEnd = isLast
        ? frameCount - 1
        : Math.min(frameCount - 1, Math.max(cursor, Math.round(ch.end * frameCount) - 1))
      const slug = sanitizeSlug(ch.id || `ch${String(i + 1).padStart(2, '0')}`)

      if (chunkFramesExplicit && targetEnd - cursor + 1 > chunkFrames) {
        let part = 1
        let subCursor = cursor
        while (subCursor <= targetEnd) {
          const subEnd = Math.min(targetEnd, subCursor + chunkFrames - 1)
          const subSpan = targetEnd - cursor + 1
          const p0 = ch.start + ((subCursor - cursor) / subSpan) * (ch.end - ch.start)
          const p1 = ch.start + ((subEnd + 1 - cursor) / subSpan) * (ch.end - ch.start)
          rawSlices.push({
            id: `${slug}-p${part}`,
            frameStart: subCursor,
            frameEnd: subEnd,
            progressStart: roundProgress(subCursor === 0 ? 0 : p0),
            progressEnd: roundProgress(subEnd === frameCount - 1 ? 1 : p1),
          })
          subCursor = subEnd + 1
          part += 1
        }
      } else {
        rawSlices.push({
          id: slug,
          frameStart: cursor,
          frameEnd: targetEnd,
          progressStart: roundProgress(i === 0 ? 0 : ch.start),
          progressEnd: roundProgress(isLast ? 1 : ch.end),
        })
      }
      cursor = targetEnd + 1
    }
  } else {
    let chunkIdx = 0
    for (let start = 0; start < frameCount; start += chunkFrames) {
      chunkIdx += 1
      const end = Math.min(frameCount - 1, start + chunkFrames - 1)
      const id = `ch${String(chunkIdx).padStart(2, '0')}`
      rawSlices.push({
        id,
        frameStart: start,
        frameEnd: end,
        progressStart: roundProgress(start / frameCount),
        progressEnd: roundProgress(end === frameCount - 1 ? 1 : (end + 1) / frameCount),
      })
    }
  }

  return rawSlices.map((slice) => ({
    id: slice.id,
    src: `./${slice.id}.mp4`,
    frameStart: slice.frameStart,
    frameEnd: slice.frameEnd,
    progressStart: slice.progressStart,
    progressEnd: slice.progressEnd,
  }))
}

export function buildR6FfmpegChunkArgs({ inputPatternPath, startNumber, frameCount, fps, crf, outPath }) {
  return [
    '-y',
    '-hide_banner',
    '-loglevel',
    'error',
    '-framerate',
    String(fps),
    '-start_number',
    String(startNumber),
    '-i',
    inputPatternPath,
    '-frames:v',
    String(frameCount),
    '-vf',
    'scale=trunc(iw/2)*2:trunc(ih/2)*2',
    '-c:v',
    'libx264',
    '-profile:v',
    'high',
    '-pix_fmt',
    'yuv420p',
    '-bf',
    '0',
    '-g',
    '4',
    '-keyint_min',
    '4',
    '-sc_threshold',
    '0',
    '-tune',
    'fastdecode',
    '-crf',
    String(crf),
    '-preset',
    'slow',
    '-movflags',
    '+faststart',
    '-an',
    outPath,
  ]
}

export function enforceChunkByteBudget(filePath, bytes, maxChunkMb = 15) {
  if (bytes <= 0) {
    throw new Error(`Encoded MP4 chunk is empty (0 bytes): ${filePath}`)
  }
  if (bytes > MAX_CF_PAGES_BYTES) {
    throw new Error(
      `R2 Cloudflare Pages 24 MiB ceiling exceeded: ${filePath} is ${(bytes / 1048576).toFixed(2)} MiB (${bytes} bytes > ${MAX_CF_PAGES_BYTES} bytes)`,
    )
  }
  const softBudgetBytes = maxChunkMb * 1024 * 1024
  return {
    bytes,
    megabytes: bytes / 1048576,
    exceededSoftTarget: bytes > softBudgetBytes,
  }
}

function printUsage() {
  console.log(
    [
      'Usage: node scripts/encode-armament-scrub.mjs --frames-dir=<dir> --out-dir=<dir> [options]',
      '',
      'Options:',
      '  --frames-dir=<dir>       Directory containing rendered sequence frames (required)',
      '  --pattern=<printf>       Filename pattern (default: frame_%04d.png)',
      '  --out-dir=<dir>          Destination directory for MP4 chunks + WebPs (required)',
      '  --manifest=<file>        Optional walkthrough-manifest.json to read chapters & update media',
      '  --fps=<n>                Sequence frame rate (default: 30)',
      '  --chunk-frames=<n>       Frames per MP4 chunk (default: 180)',
      '  --crf=<n>                x264 CRF quality (default: 21)',
      '  --max-chunk-mb=<n>       Soft target chunk size in MiB (default: 15; hard fail > 24 MiB)',
      '  --coarse-step=<n>        Coarse WebP preview stride in frames (default: 30)',
      '  --poster-frame=<n>       0-based frame index for hero.webp poster (default: 0)',
      '  --no-write-manifest      Print media JSON block without writing back to --manifest',
      '  --dry-run                Validate inputs and print planned chunks without running ffmpeg',
    ].join('\n'),
  )
}

export function runEncodeCli(argv = process.argv.slice(2)) {
  const args = parseEncodeCliArgs(argv)
  if (args.help) {
    printUsage()
    return
  }

  const framesDir = path.resolve(args.framesDir)
  const outDir = path.resolve(args.outDir)

  let manifest = null
  const manifestFullPath = args.manifestPath ? path.resolve(args.manifestPath) : ''
  if (manifestFullPath) {
    if (!fs.existsSync(manifestFullPath)) {
      throw new Error(`Manifest file does not exist: ${manifestFullPath}`)
    }
    manifest = JSON.parse(fs.readFileSync(manifestFullPath, 'utf8'))
  }

  const fps = args.fpsExplicit ? args.fps : (manifest?.fps ?? args.fps)
  const coarseStep = args.coarseStepExplicit ? args.coarseStep : (manifest?.media?.coarseStep ?? args.coarseStep)

  const sequence = discoverFrameSequence(framesDir, args.pattern)
  if (manifest?.frameCount && manifest.frameCount !== sequence.count) {
    console.warn(
      `WARN  manifest.frameCount (${manifest.frameCount}) differs from discovered frame files (${sequence.count}); encoding ${sequence.count} frames.`,
    )
  }

  const plannedChunks = planMediaChunks({
    frameCount: sequence.count,
    chunkFrames: args.chunkFrames,
    chapters: manifest?.chapters ?? [],
    chunkFramesExplicit: args.chunkFramesExplicit,
  })

  if (!args.dryRun) {
    fs.mkdirSync(outDir, { recursive: true })
    fs.mkdirSync(path.join(outDir, 'coarse'), { recursive: true })
  }

  const inputPatternPath = path.join(framesDir, args.pattern)
  const encodedChunks = []

  for (const chunk of plannedChunks) {
    const count = chunk.frameEnd - chunk.frameStart + 1
    const startNumber = sequence.firstNumber + chunk.frameStart
    const outMp4 = path.join(outDir, `${chunk.id}.mp4`)
    const ffmpegArgs = buildR6FfmpegChunkArgs({
      inputPatternPath,
      startNumber,
      frameCount: count,
      fps,
      crf: args.crf,
      outPath: outMp4,
    })

    if (args.dryRun) {
      console.error(`[dry-run] ffmpeg ${ffmpegArgs.join(' ')}`)
      encodedChunks.push(chunk)
      continue
    }

    console.error(`Encoding ${outMp4} (frames ${chunk.frameStart}..${chunk.frameEnd}, fps=${fps}, crf=${args.crf})...`)
    execFileSync('ffmpeg', ffmpegArgs, { stdio: 'inherit' })
    const bytes = fs.statSync(outMp4).size
    const budget = enforceChunkByteBudget(outMp4, bytes, args.maxChunkMb)
    if (budget.exceededSoftTarget) {
      console.warn(
        `WARN  ${chunk.id}.mp4 is ${budget.megabytes.toFixed(2)} MiB (> --max-chunk-mb=${args.maxChunkMb} MiB soft target; <= 24 MiB CF ceiling)`,
      )
    }
    encodedChunks.push({ ...chunk, bytes })
  }

  const posterIdx = Math.max(0, Math.min(sequence.count - 1, args.posterFrame))
  const posterInput = sequence.files[posterIdx]
  const posterOut = path.join(outDir, 'hero.webp')
  if (args.dryRun) {
    console.error(`[dry-run] poster ${posterInput} -> ${posterOut}`)
  } else {
    execFileSync(
      'ffmpeg',
      ['-y', '-hide_banner', '-loglevel', 'error', '-i', posterInput, '-c:v', 'libwebp', '-quality', '84', posterOut],
      { stdio: 'inherit' },
    )
  }

  for (let f = 0; f < sequence.count; f += coarseStep) {
    const coarseIn = sequence.files[f]
    const coarseOut = path.join(outDir, 'coarse', `frame_${String(f).padStart(4, '0')}.webp`)
    if (args.dryRun) {
      console.error(`[dry-run] coarse ${coarseIn} -> ${coarseOut}`)
    } else {
      execFileSync(
        'ffmpeg',
        ['-y', '-hide_banner', '-loglevel', 'error', '-i', coarseIn, '-c:v', 'libwebp', '-quality', '78', coarseOut],
        { stdio: 'inherit' },
      )
    }
  }

  const mediaBlock = {
    mode: encodedChunks.length === 1 ? 'video-single' : 'video-chunks',
    poster: './hero.webp',
    coarseStep,
    coarsePattern: './coarse/frame_%04d.webp',
    chunks: encodedChunks,
  }

  if (manifest && manifestFullPath && args.writeManifest && !args.dryRun) {
    const updated = {
      ...manifest,
      fps,
      frameCount: sequence.count,
      media: mediaBlock,
    }
    fs.writeFileSync(manifestFullPath, `${JSON.stringify(updated, null, 2)}\n`, 'utf8')
    console.error(`Updated media.chunks in ${manifestFullPath}`)
  }

  console.log(JSON.stringify({ media: mediaBlock }, null, 2))
  return mediaBlock
}

function isDirectCliInvocation(metaUrl) {
  if (!process.argv[1]) return false
  try {
    return fs.realpathSync(path.resolve(process.argv[1])) === fs.realpathSync(fileURLToPath(metaUrl))
  } catch {
    return path.resolve(process.argv[1]) === fileURLToPath(metaUrl)
  }
}

if (isDirectCliInvocation(import.meta.url)) {
  try {
    runEncodeCli()
  } catch (error) {
    console.error(`encode-armament-scrub: ${error instanceof Error ? error.message : String(error)}`)
    process.exit(1)
  }
}

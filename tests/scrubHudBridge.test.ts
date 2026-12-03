import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { describe, expect, it, vi } from 'vitest'
import {
  computeContainedMediaRect,
  resolveActiveChunk,
  sampleWalkthroughAtProgress,
  toTorqueOverlaySample,
  writeStationFrame,
} from '../src/scene/scrub-walkthrough/ScrubHudBridge'
import { createChunkVideoScrubber, unlockVideos } from '../src/scene/scrub-walkthrough/chunkVideoScrubber'
import type { ScrubWalkthroughManifest } from '../src/scene/scrub-walkthrough/scrubWalkthroughTypes'
import type { StationFrame } from '../src/scene/stations/stationStore'
import { isTorqueHotspotActiveForSample } from '../src/scene/torque-wrench/hotspotData'

interface VerifyLaunchDistModule {
  MAX_CF_PAGES_BYTES: number
  FORBIDDEN_ARMAMENT_3D_EXT: ReadonlySet<string>
  REQUIRED: readonly string[]
  isForbiddenArmament3dPath: (relPath: string) => boolean
  verifyLaunchDist: (distDir: string) => {
    ok: boolean
    exists: boolean
    failures: string[]
    warnings: string[]
    fileCount: number
    totalBytes: number
  }
}

interface EncodeArmamentModule {
  MAX_CF_PAGES_BYTES: number
  parseEncodeCliArgs: (argv: string[]) => {
    framesDir: string
    pattern: string
    outDir: string
    fps: number
    chunkFrames: number
    crf: number
    maxChunkMb: number
  }
  planMediaChunks: (opts: {
    frameCount: number
    chunkFrames?: number
    chapters?: readonly { id: string; start: number; end: number }[]
    chunkFramesExplicit?: boolean
  }) => {
    id: string
    src: string
    frameStart: number
    frameEnd: number
    progressStart: number
    progressEnd: number
  }[]
  buildR6FfmpegChunkArgs: (opts: {
    inputPatternPath: string
    startNumber: number
    frameCount: number
    fps: number
    crf: number
    outPath: string
  }) => string[]
  enforceChunkByteBudget: (
    filePath: string,
    bytes: number,
    maxChunkMb?: number,
  ) => {
    bytes: number
    megabytes: number
    exceededSoftTarget: boolean
  }
}

function buildFixtureManifest(): ScrubWalkthroughManifest {
  const frames = [0, 1, 2, 3, 4].map((f) => {
    const p = f / 4
    return {
      f,
      p,
      st: f * 2,
      modelBox: [0.1 + 0.04 * f, 0.2, 0.7 + 0.04 * f, 0.8] as const,
      axis: [0.15, 0.5, 0.85, 0.5, f === 4 ? 0 : 1] as const,
      anchors: {
        'receiver-lug': [0.2 + 0.1 * f, 0.4 + 0.05 * f, f === 3 ? 0 : 1] as const,
        'receiver-secondary': [0.3 + 0.05 * f, 0.45, 1] as const,
        'edge-callout': [0.02, 0.5, 1] as const,
        'lcd-manometer': [0.6, 0.55, 1] as const,
      },
    }
  })

  return {
    version: 1,
    projectId: 'armament-walkthrough',
    fps: 30,
    frameCount: 5,
    resolution: [1920, 1080],
    media: {
      mode: 'video-chunks',
      poster: './hero.webp',
      coarseStep: 30,
      chunks: [
        { id: 'ch01', src: './ch01.mp4', frameStart: 0, frameEnd: 1, progressStart: 0, progressEnd: 0.4 },
        { id: 'ch02', src: './ch02.mp4', frameStart: 2, frameEnd: 3, progressStart: 0.4, progressEnd: 0.8 },
        { id: 'ch03', src: './ch03.mp4', frameStart: 4, frameEnd: 4, progressStart: 0.8, progressEnd: 1 },
      ],
    },
    chapters: [
      {
        id: 'drafting',
        label: '01',
        title: 'Receiver Envelope',
        lede: 'Datum structure',
        body: 'Primary datum registration.',
        start: 0,
        end: 0.5,
      },
      {
        id: 'close',
        label: '02',
        title: 'Final Lockup',
        lede: 'Assembly closure',
        body: 'Final torque verification.',
        start: 0.5,
        end: 1,
      },
    ],
    beats: [
      {
        id: 'beat-open',
        chapterId: 'drafting',
        start: 0.1,
        end: 0.65,
        title: 'Receiver Datum A',
        copy: 'Datum axis alignment.',
      },
      {
        id: 'beat-close',
        chapterId: 'close',
        start: 0.75,
        end: 1,
        title: 'Closeout',
        copy: 'Readout verification.',
        activeAnchors: ['lcd-manometer', 'edge-callout'],
      },
    ],
    stations: [
      {
        id: 's1-receiver',
        window: [0.15, 0.6],
        part: 'RECEIVER HOUSING',
        partNo: 'ARM-001',
        note: 'Datum A bore alignment.',
        anchorId: 'receiver-lug',
        secondaryAnchorId: 'receiver-secondary',
        centreline: true,
        datumFlag: 'A',
      },
      {
        id: 's2-summary',
        window: [0.8, 0.96],
        part: 'SUMMARY',
        partNo: 'ARM-REV-01',
        note: 'Verified tolerances.',
        card: true,
      },
    ],
    frames,
  }
}

describe('ScrubHudBridge — media rect & frame projection', () => {
  it('computes contain and cover rects with centered and custom focal points', () => {
    const pillarbox = computeContainedMediaRect(2000, 1000, 1920, 1080, 'contain')
    expect(pillarbox.height).toBeCloseTo(1000, 5)
    expect(pillarbox.width).toBeCloseTo((1920 * 1000) / 1080, 5)
    expect(pillarbox.left).toBeCloseTo((2000 - pillarbox.width) * 0.5, 5)
    expect(pillarbox.top).toBeCloseTo(0, 5)

    const letterbox = computeContainedMediaRect(1920, 1200, 1920, 1080, 'contain')
    expect(letterbox).toEqual({ left: 0, top: 60, width: 1920, height: 1080 })

    const mobileCover = computeContainedMediaRect(390, 844, 1920, 1080, 'cover', [0.75, 0.5])
    expect(mobileCover.height).toBeCloseTo(844, 5)
    expect(mobileCover.width).toBeCloseTo((1920 * 844) / 1080, 5)
    // Subject at normalized x = 0.75 lands at 75% of the 390px container width.
    expect(mobileCover.left + 0.75 * mobileCover.width).toBeCloseTo(390 * 0.75, 5)

    const degenerate = computeContainedMediaRect(0, -50, Number.NaN, 1080, 'contain')
    expect(degenerate).toEqual({ left: 0, top: 0, width: 0, height: 0 })
  })

  it('clamps out-of-range progress and interpolates adjacent visible frames cleanly', () => {
    const manifest = buildFixtureManifest()

    const under = sampleWalkthroughAtProgress(manifest, -0.5, 1920, 1080, 'contain')
    expect(under.progress).toBe(0)
    expect(under.frameFloor).toBe(0)
    expect(under.frameCeil).toBe(0)
    expect(under.chapter?.id).toBe('drafting')
    expect(under.beat).toBeNull()
    expect(under.anchors['receiver-lug'].visible).toBe(false)
    expect(under.anchors['receiver-lug'].reason).toBe('inactive')

    const over = sampleWalkthroughAtProgress(manifest, 1.5, 1920, 1080, 'contain')
    expect(over.progress).toBe(1)
    expect(over.frameFloor).toBe(4)
    expect(over.frameCeil).toBe(4)
    expect(over.chapter?.id).toBe('close')
    expect(over.beat?.id).toBe('beat-close')

    // Progress 0.375 -> exact frame 1.5 (halfway between frame 1 and frame 2), inside beat-open and s1-receiver.
    const mid = sampleWalkthroughAtProgress(manifest, 0.375, 1920, 1080, 'contain')
    expect(mid.frameFloor).toBe(1)
    expect(mid.frameCeil).toBe(2)
    expect(mid.frameAlpha).toBeCloseTo(0.5, 6)
    expect(mid.subjectTime).toBeCloseTo(3, 6)
    expect(mid.station?.id).toBe('s1-receiver')

    const lug = mid.anchors['receiver-lug']
    // f1: [0.3, 0.45], f2: [0.4, 0.50] -> mid [0.35, 0.475] on 1920x1080.
    expect(lug.visible).toBe(true)
    expect(lug.reason).toBe('visible')
    expect(lug.x).toBeCloseTo(0.35 * 1920, 4)
    expect(lug.y).toBeCloseTo(0.475 * 1080, 4)
  })

  it('enforces R5 visibility windows, raycast occlusion, and cover-crop viewport bounds', () => {
    const manifest = buildFixtureManifest()

    // Between beats (0.70 is outside [0.1, 0.65] and [0.75, 1.0]): R5 suppresses all anchors.
    const gap = sampleWalkthroughAtProgress(manifest, 0.7, 1920, 1080, 'contain')
    expect(gap.beat).toBeNull()
    expect(gap.station).toBeNull()
    expect(gap.anchors['lcd-manometer'].visible).toBe(false)
    expect(gap.anchors['lcd-manometer'].reason).toBe('inactive')

    // Frame 3 (progress 0.75 -> wait: inside s1-receiver at progress 0.58 -> exact 2.32, near frame 2;
    // at progress 0.60 -> exact 2.4; let's check occlusion when f3 has vis=0: at progress 0.6875 -> outside station;
    // test occlusion inside station by checking a custom manifest copy where frame 2 is occluded).
    const occludedManifest: ScrubWalkthroughManifest = {
      ...manifest,
      frames: manifest.frames.map((frame) =>
        frame.f === 2 ? { ...frame, anchors: { ...frame.anchors, 'receiver-lug': [0, 0, 0] as const } } : frame,
      ),
    }
    // At progress 0.48 (exact = 1.92, alpha = 0.92 toward frame 2): must NOT lerp toward (0,0) and marks occluded!
    const nearOccluded = sampleWalkthroughAtProgress(occludedManifest, 0.48, 1920, 1080, 'contain')
    expect(nearOccluded.anchors['receiver-lug'].visible).toBe(false)
    expect(nearOccluded.anchors['receiver-lug'].reason).toBe('occluded')
    expect(nearOccluded.anchors['receiver-lug'].x).toBeCloseTo(0.3 * 1920, 4)

    // Under narrow mobile cover (390x844), xNorm = 0.02 projects to negative X -> 'outside-view'.
    const cropped = sampleWalkthroughAtProgress(manifest, 0.9, 390, 844, 'cover')
    expect(cropped.anchors['edge-callout'].visible).toBe(false)
    expect(cropped.anchors['edge-callout'].reason).toBe('outside-view')
  })

  it('mutates StationFrame in place without reallocating tuple arrays and adapts TorqueOverlaySample', () => {
    const manifest = buildFixtureManifest()
    const target: StationFrame = {
      index: -1,
      u: 0,
      width: 1,
      height: 1,
      anchor: [0, 0, 0],
      secondary: [0, 0, 0],
      model: [0, 0, 0, 0],
      axis: [0, 0, 0, 0, 0],
    }
    const anchorRef = target.anchor
    const secondaryRef = target.secondary
    const modelRef = target.model
    const axisRef = target.axis

    const returned = writeStationFrame(target, manifest, 0.375, 1920, 1080, 'contain')
    expect(returned).toBe(target)
    expect(target.anchor).toBe(anchorRef)
    expect(target.secondary).toBe(secondaryRef)
    expect(target.model).toBe(modelRef)
    expect(target.axis).toBe(axisRef)
    expect(target.index).toBe(0)
    expect(target.u).toBeCloseTo((0.375 - 0.15) / (0.6 - 0.15), 5)
    expect(target.anchor[2]).toBe(1)
    expect(target.secondary[2]).toBe(1)
    expect(target.axis[4]).toBe(1)

    // Summary card station (`card: true`) keeps index=1 while hiding point reticle (`anchor[2] = 0`).
    writeStationFrame(target, manifest, 0.88, 1920, 1080, 'contain')
    expect(target.index).toBe(1)
    expect(target.anchor[2]).toBe(0)
    expect(target.axis[4]).toBe(0)

    // Outside station window resets index to -1.
    writeStationFrame(target, manifest, 0.05, 1920, 1080, 'contain')
    expect(target.index).toBe(-1)
    expect(target.anchor[2]).toBe(0)

    // TorqueOverlaySample adapter integrates directly with `isTorqueHotspotActiveForSample`.
    const sample = toTorqueOverlaySample(manifest, 0.99, 1920, 1080, 'contain', {
      anchorWindows: { 'lcd-manometer': [0.986, 0.995] },
    })
    const lcd = sample.anchors.find((a) => a.id === 'lcd-manometer')
    expect(lcd?.visible).toBe(true)
    expect(lcd?.x).toBeCloseTo(0.6 * 1920, 4)
    expect(isTorqueHotspotActiveForSample('lcd-manometer', sample)).toBe(true)
  })
})

describe('resolveActiveChunk & chunkVideoScrubber', () => {
  it('resolves active chunk, localFrameIndex, (localFrameIndex + 0.5) / fps, and preloadNextChunk', () => {
    const manifest = buildFixtureManifest()

    const start = resolveActiveChunk(manifest, 0)
    expect(start.chunk?.id).toBe('ch01')
    expect(start.localFrameIndex).toBe(0)
    expect(start.localTimeSeconds).toBeCloseTo(0.5 / 30, 6)
    expect(start.preloadNextChunk?.id).toBe('ch02')

    const handoff = resolveActiveChunk(manifest, 0.4)
    expect(handoff.chunk?.id).toBe('ch02')
    expect(handoff.localFrameIndex).toBe(0)
    expect(handoff.globalFrameIndex).toBe(2)
    expect(handoff.preloadNextChunk?.id).toBe('ch03')

    const end = resolveActiveChunk(manifest, 1)
    expect(end.chunk?.id).toBe('ch03')
    expect(end.localFrameIndex).toBe(0)
    expect(end.globalFrameIndex).toBe(4)
    expect(end.preloadNextChunk).toBeNull()
  })

  it('preloads active + adjacent Blob URLs, coalesces !seeking, unlocks iOS video, and revokes Blobs on dispose', async () => {
    const manifest = buildFixtureManifest()
    const createdUrls: string[] = []
    const revokedUrls: string[] = []
    const origCreate = URL.createObjectURL
    const origRevoke = URL.revokeObjectURL
    URL.createObjectURL = vi.fn(() => {
      const u = `blob:test/${createdUrls.length + 1}`
      createdUrls.push(u)
      return u
    })
    URL.revokeObjectURL = vi.fn((u: string) => {
      revokedUrls.push(u)
    })

    const listeners = new Map<string, Set<() => void>>()
    let playCalled = 0
    const mockVideoStub = {
      muted: false,
      playsInline: false,
      preload: '',
      src: '',
      currentTime: 0,
      seeking: false,
      readyState: 0,
      videoWidth: 1920,
      videoHeight: 1080,
      error: null,
      addEventListener(type: string, fn: () => void) {
        if (!listeners.has(type)) listeners.set(type, new Set())
        listeners.get(type)!.add(fn)
      },
      removeEventListener(type: string, fn: () => void) {
        listeners.get(type)?.delete(fn)
      },
      load() {
        mockVideoStub.readyState = 2
      },
      play() {
        playCalled += 1
        return Promise.resolve()
      },
      pause() {},
      removeAttribute(attr: string) {
        if (attr === 'src') mockVideoStub.src = ''
      },
    }
    const mockVideo = mockVideoStub as unknown as HTMLVideoElement

    const emit = (type: string) => {
      for (const fn of listeners.get(type) ?? []) fn()
    }

    const fetchedUrls: string[] = []
    const fakeFetch = vi.fn(async (input: RequestInfo | URL) => {
      fetchedUrls.push(String(input))
      return new Response(new Uint8Array([1, 2, 3, 4]), { status: 200 })
    }) as unknown as typeof fetch

    try {
      const scrubber = createChunkVideoScrubber({
        manifest,
        baseUrl: '/armament',
        video: mockVideo,
        maxCachedBlobs: 2,
        fetchImpl: fakeFetch,
      })

      await scrubber.start(0)
      // Wait a microtask for adjacent chunk prefetch to settle.
      await new Promise((resolve) => setTimeout(resolve, 10))

      expect(fetchedUrls).toContain('/armament/ch01.mp4')
      expect(fetchedUrls).toContain('/armament/ch02.mp4')
      expect(createdUrls.length).toBe(2)

      // Before first paint (`hasPainted === false`), unlockVideos() kicks play()->pause().
      unlockVideos()
      await new Promise((resolve) => setTimeout(resolve, 5))
      expect(playCalled).toBe(1)

      // Simulate seeking lock: rapid seeks coalesce until `seeked` fires.
      Object.assign(mockVideo, { seeking: true })
      scrubber.seekProgress(0.35) // localFrameIndex = 1 inside ch01
      expect(scrubber.state.wantedLocalFrame).toBe(1)
      expect(scrubber.state.lastSeekFrame).toBe(0)

      Object.assign(mockVideo, { seeking: false })
      emit('seeked')
      expect(scrubber.state.hasPainted).toBe(true)
      expect(scrubber.state.lastSeekFrame).toBe(1)
      expect(mockVideo.currentTime).toBeCloseTo(1.5 / 30, 6)

      scrubber.dispose()
      expect(revokedUrls).toEqual(createdUrls)
      expect(scrubber.state.closed).toBe(true)
    } finally {
      URL.createObjectURL = origCreate
      URL.revokeObjectURL = origRevoke
    }
  })
})

describe('encode-armament-scrub.mjs (R6 flags + R2 24 MiB ceiling)', () => {
  it('plans chunks, emits exact R6 FFmpeg flags, and fails closed above 24 MiB', async () => {
    const modUrl = pathToFileURL(path.resolve(process.cwd(), 'scripts/encode-armament-scrub.mjs')).href
    const enc = (await import(/* @vite-ignore */ modUrl)) as EncodeArmamentModule

    const parsed = enc.parseEncodeCliArgs([
      '--frames-dir=.scratch/frames',
      '--out-dir=public/armament',
      '--crf=22',
      '--chunk-frames=150',
    ])
    expect(parsed.crf).toBe(22)
    expect(parsed.chunkFrames).toBe(150)

    const chunks = enc.planMediaChunks({ frameCount: 360, chunkFrames: 180 })
    expect(chunks).toEqual([
      { id: 'ch01', src: './ch01.mp4', frameStart: 0, frameEnd: 179, progressStart: 0, progressEnd: 0.5 },
      { id: 'ch02', src: './ch02.mp4', frameStart: 180, frameEnd: 359, progressStart: 0.5, progressEnd: 1 },
    ])

    const ffArgs = enc.buildR6FfmpegChunkArgs({
      inputPatternPath: 'frames/frame_%04d.png',
      startNumber: 1,
      frameCount: 180,
      fps: 30,
      crf: 21,
      outPath: 'out/ch01.mp4',
    })
    const joined = ffArgs.join(' ')
    expect(joined).toContain(
      '-c:v libx264 -profile:v high -pix_fmt yuv420p -bf 0 -g 4 -keyint_min 4 -sc_threshold 0 -tune fastdecode -crf 21 -preset slow -movflags +faststart -an',
    )

    expect(enc.enforceChunkByteBudget('ch01.mp4', 10 * 1024 * 1024, 15).exceededSoftTarget).toBe(false)
    expect(enc.enforceChunkByteBudget('ch01.mp4', 18 * 1024 * 1024, 15).exceededSoftTarget).toBe(true)
    expect(() => enc.enforceChunkByteBudget('ch01.mp4', enc.MAX_CF_PAGES_BYTES + 1, 15)).toThrow(/24 MiB/)
  })
})

describe('verify-launch-dist.mjs (R1 zero armament 3D + R2 24 MiB CF Pages guard)', () => {
  it('enforces R1 and R2 on both exported verifier and CLI process while keeping legitimate assets green', async () => {
    const scriptPath = path.resolve(process.cwd(), 'scripts/verify-launch-dist.mjs')
    const modUrl = pathToFileURL(scriptPath).href
    const verifier = (await import(/* @vite-ignore */ modUrl)) as VerifyLaunchDistModule

    expect(verifier.MAX_CF_PAGES_BYTES).toBe(24 * 1024 * 1024)
    for (const ext of [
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
    ]) {
      expect(verifier.FORBIDDEN_ARMAMENT_3D_EXT.has(ext)).toBe(true)
      expect(verifier.isForbiddenArmament3dPath(`armament/part${ext.toUpperCase()}`)).toBe(true)
      expect(verifier.isForbiddenArmament3dPath(`models/armament-part${ext}`)).toBe(true)
    }

    // Legitimate shipped assets must NEVER trigger R1.
    expect(verifier.isForbiddenArmament3dPath('models/Default.glb')).toBe(false)
    expect(verifier.isForbiddenArmament3dPath('models/msp-enclosure.glb')).toBe(false)
    expect(verifier.isForbiddenArmament3dPath('home/drawings/armament-receiver.webp')).toBe(false)
    expect(verifier.isForbiddenArmament3dPath('armament/index.html')).toBe(false)
    expect(verifier.isForbiddenArmament3dPath('armament/ch01.mp4')).toBe(false)

    // Construct a minimal valid temporary dist tree to prove end-to-end R1 & R2 rejection.
    const tmpDist = fs.mkdtempSync(path.join(os.tmpdir(), 'jgun-verify-dist-'))
    try {
      for (const req of verifier.REQUIRED) {
        const full = path.join(tmpDist, req)
        fs.mkdirSync(path.dirname(full), { recursive: true })
        fs.writeFileSync(full, 'placeholder-bytes', 'utf8')
      }
      fs.writeFileSync(
        path.join(tmpDist, 'index.html'),
        [
          '<!doctype html><html><head>',
          '<!-- shell:redirect:begin --><script>',
          'const p = new URLSearchParams(location.search);',
          'if (p.get("study") === "rl300") { p.delete("study"); const q = p.toString(); location.replace("/quiet-machine/" + (q ? "?" + q : "") + location.hash); }',
          'else { location.replace("/home/" + location.search + location.hash); }',
          '</script><!-- shell:redirect:end -->',
          '</head><body></body></html>',
        ].join('\n'),
        'utf8',
      )
      fs.writeFileSync(
        path.join(tmpDist, 'home/index.html'),
        '<!doctype html><html><head><meta name="robots" content="index, follow"></head><body></body></html>',
        'utf8',
      )

      const cleanResult = verifier.verifyLaunchDist(tmpDist)
      expect(cleanResult.ok).toBe(true)
      expect(cleanResult.failures).toEqual([])

      // Inject forbidden armament 3D file (`R1`) and oversized >24 MiB file (`R2`).
      const leakedGlb = path.join(tmpDist, 'armament/receiver.glb')
      fs.writeFileSync(leakedGlb, 'glTF-binary-stub', 'utf8')

      const oversizedMp4 = path.join(tmpDist, 'armament/oversized.mp4')
      fs.writeFileSync(oversizedMp4, 'x', 'utf8')
      fs.truncateSync(oversizedMp4, verifier.MAX_CF_PAGES_BYTES + 1024)

      const failedResult = verifier.verifyLaunchDist(tmpDist)
      expect(failedResult.ok).toBe(false)
      expect(failedResult.failures.some((f) => f.includes('R1') && f.includes('armament/receiver.glb'))).toBe(true)
      expect(failedResult.failures.some((f) => f.includes('24 MiB') && f.includes('armament/oversized.mp4'))).toBe(true)

      const cliRun = spawnSync(process.execPath, [scriptPath, `--dist=${tmpDist}`], { encoding: 'utf8' })
      expect(cliRun.status).toBe(1)
      expect(cliRun.stderr).toContain('armament/receiver.glb')
      expect(cliRun.stderr).toContain('armament/oversized.mp4')
    } finally {
      fs.rmSync(tmpDist, { recursive: true, force: true })
    }
  })
})

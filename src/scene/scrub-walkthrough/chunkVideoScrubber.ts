import { resolveActiveChunk } from './ScrubHudBridge'
import type { ScrubMediaChunk, ScrubWalkthroughManifest } from './scrubWalkthroughTypes'

/**
 * Multi-chunk evolution of `proto/merged/video-scrubber.js` following `scroll-scrubbed-visual-sequence`:
 * - Fetches active chunk + prefetches adjacent chunk as `Blob` URLs (zero HTTP Range stalls).
 * - Coalesces rapid scroll seeks via `!video.seeking` and settles onto the exact final frame on `seeked`.
 * - Uses `requestVideoFrameCallback` where supported with `seeked` fallback.
 * - Suspends decoding while `document.hidden` or explicitly paused.
 * - Provides `unlockVideos()` for iOS Safari gesture unlock and `dispose()` revoking every Blob URL.
 */

export interface ScrubTextureTarget {
  image?: HTMLVideoElement | null
  isVideoTexture?: boolean
  needsUpdate?: boolean
  update?: () => void
}

interface VideoFrameMetadataLike {
  readonly mediaTime: number
}

type VideoWithRVFC = HTMLVideoElement & {
  requestVideoFrameCallback?: (callback: (now: number, metadata: VideoFrameMetadataLike) => void) => number
  cancelVideoFrameCallback?: (handle: number) => void
}

export interface ChunkVideoScrubberState {
  started: boolean
  ready: boolean
  hasPainted: boolean
  failed: boolean
  closed: boolean
  paused: boolean
  activeChunkId: string | null
  activeChunkIndex: number
  wantedProgress: number
  wantedGlobalFrame: number
  wantedLocalFrame: number
  lastSeekFrame: number
  shownLocalFrame: number
  shownGlobalFrame: number
  videoWidth: number
  videoHeight: number
  readonly cachedChunkIds: string[]
}

export interface ChunkVideoScrubberOptions {
  readonly manifest: ScrubWalkthroughManifest
  /** Optional base URL or folder prefix prepended to relative `chunk.src` values. */
  readonly baseUrl?: string
  /** Optional `<video>` element to reuse; creates a muted inline `<video>` when omitted. */
  readonly video?: HTMLVideoElement
  /** Optional Three.js `VideoTexture`-compatible target updated only on painted frames. */
  readonly tex?: ScrubTextureTarget
  /** Maximum resident Blob URLs kept in memory (defaults to `3`: prev + active + next). */
  readonly maxCachedBlobs?: number
  /** Custom `fetch` implementation for tests or custom loaders. */
  readonly fetchImpl?: typeof fetch
  readonly onPainted?: (state: ChunkVideoScrubberState) => void
  readonly onChunkChange?: (chunk: ScrubMediaChunk, chunkIndex: number) => void
  readonly onFallback?: (error: unknown) => void
}

export interface ChunkVideoScrubber {
  readonly state: ChunkVideoScrubberState
  readonly video: HTMLVideoElement
  start: (initialProgress?: number) => Promise<void>
  seekProgress: (progress: number) => void
  seekFrame: (globalFrameIndex: number) => void
  setPaused: (paused: boolean) => void
  dispose: () => void
}

interface ActiveScrubberHandle {
  readonly video: HTMLVideoElement
  readonly state: ChunkVideoScrubberState
  kickSeek: () => void
}

const activeScrubbers = new Set<ActiveScrubberHandle>()

/**
 * Call once from a user gesture (`pointerdown` / `touchstart` / `keydown`) so iOS Safari
 * permits frame decoding on muted inline `<video>` elements before first paint.
 */
export function unlockVideos(): void {
  for (const handle of activeScrubbers) {
    if (!handle.state.hasPainted && !handle.state.closed && handle.video.readyState >= 2) {
      handle.video
        .play()
        .then(() => {
          if (!handle.state.closed) handle.video.pause()
          handle.kickSeek()
        })
        .catch(() => {})
    }
  }
}

function clamp01(value: number): number {
  if (Number.isNaN(value) || value === -Infinity) return 0
  if (value === Infinity) return 1
  return Math.max(0, Math.min(1, value))
}

function resolveChunkUrl(src: string, baseUrl?: string): string {
  if (!baseUrl || /^(?:https?:|blob:|data:|\/)/i.test(src)) {
    return src
  }
  const cleanBase = baseUrl.replace(/\/+$/, '')
  const cleanSrc = src.replace(/^\.\//, '')
  return `${cleanBase}/${cleanSrc}`
}

export function createChunkVideoScrubber(options: ChunkVideoScrubberOptions): ChunkVideoScrubber {
  const { manifest, baseUrl, tex, onPainted, onChunkChange, onFallback } = options
  const fps = manifest.fps > 0 ? manifest.fps : 30
  const maxCachedBlobs = Math.max(2, options.maxCachedBlobs ?? 3)
  const fetchFn = options.fetchImpl ?? globalThis.fetch.bind(globalThis)

  if (tex) {
    tex.isVideoTexture = true
    tex.update = () => {}
  }

  const video = (options.video ?? document.createElement('video')) as VideoWithRVFC
  video.muted = true
  video.playsInline = true
  video.preload = 'auto'

  const blobUrls = new Map<string, string>()
  const blobLruOrder: string[] = []
  const inFlight = new Map<string, { promise: Promise<string | null>; controller: AbortController }>()

  const state: ChunkVideoScrubberState = {
    started: false,
    ready: false,
    hasPainted: false,
    failed: false,
    closed: false,
    paused: false,
    activeChunkId: null,
    activeChunkIndex: -1,
    wantedProgress: 0,
    wantedGlobalFrame: 0,
    wantedLocalFrame: -1,
    lastSeekFrame: -1,
    shownLocalFrame: -1,
    shownGlobalFrame: -1,
    videoWidth: 0,
    videoHeight: 0,
    cachedChunkIds: blobLruOrder,
  }

  let rvfcBound = false
  let rvfcHandle: number | null = null
  let mountToken = 0
  let lastDirection: 1 | -1 = 1

  function isDocumentHidden(): boolean {
    return typeof document !== 'undefined' && Boolean(document.hidden)
  }

  function canDecodeNow(): boolean {
    return !state.closed && !state.failed && !state.paused && !isDocumentHidden()
  }

  function touchBlobLru(chunkId: string): void {
    const existingIdx = blobLruOrder.indexOf(chunkId)
    if (existingIdx >= 0) blobLruOrder.splice(existingIdx, 1)
    blobLruOrder.push(chunkId)
  }

  function evictExcessBlobs(protectedIds: ReadonlySet<string>): void {
    while (blobUrls.size > maxCachedBlobs) {
      let victimIdx = -1
      for (let i = 0; i < blobLruOrder.length; i += 1) {
        if (!protectedIds.has(blobLruOrder[i])) {
          victimIdx = i
          break
        }
      }
      if (victimIdx < 0) break
      const [victimId] = blobLruOrder.splice(victimIdx, 1)
      const url = blobUrls.get(victimId)
      if (url) {
        URL.revokeObjectURL(url)
        blobUrls.delete(victimId)
      }
    }
  }

  function ensureChunkBlobUrl(chunk: ScrubMediaChunk): Promise<string | null> {
    if (state.closed) return Promise.resolve(null)
    const cached = blobUrls.get(chunk.id)
    if (cached) {
      touchBlobLru(chunk.id)
      return Promise.resolve(cached)
    }

    const pending = inFlight.get(chunk.id)
    if (pending) return pending.promise

    const controller = new AbortController()
    const url = resolveChunkUrl(chunk.src, baseUrl)
    const promise = fetchFn(url, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`)
        const blob = await res.blob()
        if (state.closed || controller.signal.aborted) return null
        const objectUrl = URL.createObjectURL(blob)
        blobUrls.set(chunk.id, objectUrl)
        touchBlobLru(chunk.id)
        return objectUrl
      })
      .catch((err: unknown) => {
        if (state.closed || controller.signal.aborted) return null
        throw err
      })
      .finally(() => {
        inFlight.delete(chunk.id)
      })

    inFlight.set(chunk.id, { promise, controller })
    return promise
  }

  function prefetchAdjacentChunk(activeIndex: number, forwardChunk: ScrubMediaChunk | null): void {
    if (!canDecodeNow()) return
    const chunks = manifest.media.chunks
    const backwardChunk = activeIndex > 0 ? chunks[activeIndex - 1] : null
    const candidate = lastDirection < 0 ? (backwardChunk ?? forwardChunk) : (forwardChunk ?? backwardChunk)
    if (!candidate) return

    const protectedIds = new Set<string>()
    if (state.activeChunkId) protectedIds.add(state.activeChunkId)
    protectedIds.add(candidate.id)

    ensureChunkBlobUrl(candidate)
      .then((blobUrl) => {
        if (blobUrl && !state.closed) {
          evictExcessBlobs(protectedIds)
        }
      })
      .catch(() => {
        // Adjacent prefetch failures are non-fatal; active chunk load handles fallback reporting.
      })
  }

  function issueSeek(localFrame: number): void {
    state.lastSeekFrame = localFrame
    video.currentTime = (localFrame + 0.5) / fps
  }

  function kickSeek(): void {
    if (
      state.ready &&
      canDecodeNow() &&
      !video.seeking &&
      state.wantedLocalFrame >= 0 &&
      state.wantedLocalFrame !== state.lastSeekFrame
    ) {
      issueSeek(state.wantedLocalFrame)
    }
  }

  function markPainted(mediaTime: number): void {
    if (state.closed) return
    const activeChunk =
      state.activeChunkIndex >= 0 && state.activeChunkIndex < manifest.media.chunks.length
        ? manifest.media.chunks[state.activeChunkIndex]
        : null
    const chunkFrameCount = activeChunk ? Math.max(1, activeChunk.frameEnd - activeChunk.frameStart + 1) : 1
    const rawIdx = Math.floor(mediaTime * fps + 0.001)
    const localIdx = Math.max(0, Math.min(chunkFrameCount - 1, rawIdx))
    state.shownLocalFrame = localIdx
    state.shownGlobalFrame = activeChunk ? activeChunk.frameStart + localIdx : localIdx
    if (tex) tex.needsUpdate = true
    if (!state.hasPainted) {
      state.hasPainted = true
    }
    onPainted?.(state)
  }

  function bindRVFC(): void {
    if (rvfcBound || typeof video.requestVideoFrameCallback !== 'function') return
    rvfcBound = true
    const onVideoFrame = (_now: number, meta: VideoFrameMetadataLike) => {
      if (state.closed) return
      markPainted(meta.mediaTime)
      if (typeof video.requestVideoFrameCallback === 'function') {
        rvfcHandle = video.requestVideoFrameCallback(onVideoFrame)
      }
    }
    rvfcHandle = video.requestVideoFrameCallback(onVideoFrame)
  }

  const onSeeked = () => {
    if (state.closed) return
    if (typeof video.requestVideoFrameCallback !== 'function' || !state.hasPainted) {
      markPainted(video.currentTime)
    }
    kickSeek()
  }

  const onError = () => {
    if (state.closed || state.failed) return
    state.failed = true
    onFallback?.(video.error ?? new Error('Chunk video element decode error'))
  }

  const onLoadedData = () => {
    if (state.closed || state.ready) return
    state.ready = true
    state.videoWidth = video.videoWidth || 0
    state.videoHeight = video.videoHeight || 0
    if (tex) tex.image = video
    bindRVFC()
    issueSeek(Math.max(state.wantedLocalFrame, 0))
  }

  const onVisibilityChange = () => {
    if (!isDocumentHidden()) {
      kickSeek()
    }
  }

  video.addEventListener('seeked', onSeeked)
  video.addEventListener('error', onError)
  video.addEventListener('loadeddata', onLoadedData)
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('visibilitychange', onVisibilityChange)
  }

  const handle: ActiveScrubberHandle = { video, state, kickSeek }

  async function mountChunk(
    chunk: ScrubMediaChunk,
    chunkIndex: number,
    preloadNext: ScrubMediaChunk | null,
  ): Promise<void> {
    const token = ++mountToken
    state.activeChunkId = chunk.id
    state.activeChunkIndex = chunkIndex
    state.ready = false
    state.lastSeekFrame = -1

    try {
      const objectUrl = await ensureChunkBlobUrl(chunk)
      if (state.closed || token !== mountToken || !objectUrl) return

      const protectedIds = new Set<string>([chunk.id])
      if (preloadNext) protectedIds.add(preloadNext.id)
      evictExcessBlobs(protectedIds)

      video.src = objectUrl
      video.load()
      onChunkChange?.(chunk, chunkIndex)
      if (video.readyState >= 2) {
        onLoadedData()
      }
      prefetchAdjacentChunk(chunkIndex, preloadNext)
    } catch (err) {
      if (state.closed || token !== mountToken) return
      state.failed = true
      onFallback?.(err)
    }
  }

  function applyTargetProgress(progress: number): Promise<void> | undefined {
    const clamped = clamp01(progress)
    if (clamped < state.wantedProgress) lastDirection = -1
    else if (clamped > state.wantedProgress) lastDirection = 1
    state.wantedProgress = clamped

    const resolved = resolveActiveChunk(manifest, clamped)
    state.wantedGlobalFrame = resolved.globalFrameIndex
    state.wantedLocalFrame = resolved.localFrameIndex

    if (!state.started || state.closed || state.failed) return undefined
    if (!resolved.chunk) return undefined

    if (resolved.chunk.id !== state.activeChunkId) {
      return mountChunk(resolved.chunk, resolved.chunkIndex, resolved.preloadNextChunk)
    }

    prefetchAdjacentChunk(resolved.chunkIndex, resolved.preloadNextChunk)
    kickSeek()
    return undefined
  }

  async function start(initialProgress = state.wantedProgress): Promise<void> {
    if (state.started || state.closed) return
    state.started = true
    activeScrubbers.add(handle)
    await applyTargetProgress(initialProgress)
  }

  function seekProgress(progress: number): void {
    void applyTargetProgress(progress)
  }

  function seekFrame(globalFrameIndex: number): void {
    const maxIdx = Math.max(1, manifest.frameCount - 1)
    const clampedIdx = Math.max(0, Math.min(manifest.frameCount - 1, Math.round(globalFrameIndex)))
    seekProgress(manifest.frameCount <= 1 ? 0 : clampedIdx / maxIdx)
  }

  function setPaused(paused: boolean): void {
    if (state.paused === paused) return
    state.paused = paused
    if (!paused) {
      kickSeek()
    }
  }

  function dispose(): void {
    if (state.closed) return
    state.closed = true
    mountToken += 1
    activeScrubbers.delete(handle)

    video.removeEventListener('seeked', onSeeked)
    video.removeEventListener('error', onError)
    video.removeEventListener('loadeddata', onLoadedData)
    if (typeof document !== 'undefined' && typeof document.removeEventListener === 'function') {
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }

    if (rvfcHandle !== null && typeof video.cancelVideoFrameCallback === 'function') {
      video.cancelVideoFrameCallback(rvfcHandle)
      rvfcHandle = null
    }

    for (const entry of inFlight.values()) {
      entry.controller.abort()
    }
    inFlight.clear()

    try {
      video.pause()
    } catch {
      // Non-DOM test doubles or detached elements may not implement pause().
    }
    video.removeAttribute('src')
    video.load()
    if (tex && tex.image === video) {
      tex.image = null
    }

    for (const objectUrl of blobUrls.values()) {
      URL.revokeObjectURL(objectUrl)
    }
    blobUrls.clear()
    blobLruOrder.length = 0
  }

  return {
    state,
    video,
    start,
    seekProgress,
    seekFrame,
    setPaused,
    dispose,
  }
}

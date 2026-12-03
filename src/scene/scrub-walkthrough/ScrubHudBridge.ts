import type { StationFrame } from '../stations/stationStore'
import type { TorqueOverlaySample } from '../torque-wrench/hotspotData'
import type {
  ScrubMediaChunk,
  ScrubMediaFit,
  ScrubWalkthroughBeat,
  ScrubWalkthroughChapter,
  ScrubWalkthroughFrame,
  ScrubWalkthroughManifest,
  ScrubWalkthroughStation,
} from './scrubWalkthroughTypes'

export interface MediaRect {
  left: number
  top: number
  width: number
  height: number
}

export type AnchorVisibilityReason = 'visible' | 'inactive' | 'occluded' | 'outside-view' | 'missing'

export interface ProjectedAnchorSample {
  readonly id: string
  readonly x: number
  readonly y: number
  readonly visible: boolean
  readonly rawVisible: boolean
  readonly inWindow: boolean
  readonly inViewport: boolean
  readonly reason: AnchorVisibilityReason
}

export interface ProjectedAxisSample {
  readonly x1: number
  readonly y1: number
  readonly x2: number
  readonly y2: number
  readonly visible: boolean
}

export interface WalkthroughProgressSample {
  readonly progress: number
  readonly frameIndex: number
  readonly frameFloor: number
  readonly frameCeil: number
  readonly frameAlpha: number
  readonly subjectTime: number
  readonly mediaRect: MediaRect
  readonly chapter: ScrubWalkthroughChapter | null
  readonly chapterIndex: number
  readonly beat: ScrubWalkthroughBeat | null
  readonly beatIndex: number
  readonly beatProgress: number
  readonly station: ScrubWalkthroughStation | null
  readonly stationIndex: number
  readonly stationU: number
  /** Projected `[minX, minY, maxX, maxY]` in CSS viewport pixels. */
  readonly modelBox: [number, number, number, number]
  readonly axis: ProjectedAxisSample
  readonly anchors: Record<string, ProjectedAnchorSample>
}

export interface TorqueOverlayAdapterOptions {
  readonly focalPoint?: readonly [number, number]
  readonly manual?: boolean
  readonly focusId?: string | null
  readonly studyVisible?: boolean
  readonly ringVisible?: boolean
  readonly explode?: number
  readonly surroundingsOpacity?: number
  /** Explicit ordered anchor IDs to emit; defaults to union of station IDs and frame anchor keys. */
  readonly anchorIds?: readonly string[]
  /** Optional `[start, end]` visibility windows keyed by anchor ID (e.g. `TORQUE_HOTSPOTS` windows). */
  readonly anchorWindows?: Readonly<Record<string, readonly [number, number]>>
  /** Optional diagnostic occluder label per anchor when `reason === 'occluded'`. */
  readonly occluders?: Readonly<Record<string, string>>
}

export interface ActiveChunkResolution {
  readonly chunk: ScrubMediaChunk | null
  readonly chunkIndex: number
  readonly globalFrameIndex: number
  readonly localFrameIndex: number
  readonly localTimeSeconds: number
  readonly preloadNextChunk: ScrubMediaChunk | null
}

// Reusable module-scoped scratch structs so `writeStationFrame` runs with zero heap allocations.
const scratchRect: MediaRect = { left: 0, top: 0, width: 0, height: 0 }
const scratchFrameLookup = { floor: 0, ceil: 0, alpha: 0, frameIndex: 0 }
const scratchPoint = { x: 0, y: 0, rawVisible: false, exists: false }
const scratchAxis = { x1: 0, y1: 0, x2: 0, y2: 0, rawVisible: false }

function clamp01(value: number): number {
  if (Number.isNaN(value) || value === -Infinity) return 0
  if (value === Infinity) return 1
  return Math.max(0, Math.min(1, value))
}

function clampInt(value: number, min: number, max: number): number {
  if (max < min) return min
  return Math.max(min, Math.min(max, value))
}

function includesId(list: readonly string[], id: string): boolean {
  for (let i = 0; i < list.length; i += 1) {
    if (list[i] === id) return true
  }
  return false
}

/**
 * Computes the rendered media rectangle in CSS viewport pixels for `object-fit: contain | cover`
 * and optional normalized `focalPoint` (`[fx, fy]` in `0..1`, defaulting to `[0.5, 0.5]`).
 */
export function computeContainedMediaRect(
  containerWidth: number,
  containerHeight: number,
  mediaWidth: number,
  mediaHeight: number,
  fit: ScrubMediaFit = 'contain',
  focalPoint?: readonly [number, number],
  out?: MediaRect,
): MediaRect {
  const target = out ?? { left: 0, top: 0, width: 0, height: 0 }
  const cw = Number.isFinite(containerWidth) && containerWidth > 0 ? containerWidth : 0
  const ch = Number.isFinite(containerHeight) && containerHeight > 0 ? containerHeight : 0
  const mw = Number.isFinite(mediaWidth) && mediaWidth > 0 ? mediaWidth : 0
  const mh = Number.isFinite(mediaHeight) && mediaHeight > 0 ? mediaHeight : 0

  if (cw === 0 || ch === 0 || mw === 0 || mh === 0) {
    target.left = 0
    target.top = 0
    target.width = cw
    target.height = ch
    return target
  }

  const scaleX = cw / mw
  const scaleY = ch / mh
  const scale = fit === 'cover' ? Math.max(scaleX, scaleY) : Math.min(scaleX, scaleY)
  const width = mw * scale
  const height = mh * scale
  const fx = focalPoint ? clamp01(focalPoint[0]) : 0.5
  const fy = focalPoint ? clamp01(focalPoint[1]) : 0.5

  target.left = (cw - width) * fx
  target.top = (ch - height) * fy
  target.width = width
  target.height = height
  return target
}

function resolveFramePair(
  manifest: ScrubWalkthroughManifest,
  clampedProgress: number,
  out: typeof scratchFrameLookup,
): void {
  const frames = manifest.frames
  const len = frames.length
  const maxFrameCountIdx = Math.max(0, manifest.frameCount - 1)

  if (len === 0) {
    out.floor = 0
    out.ceil = 0
    out.alpha = 0
    out.frameIndex = clampInt(Math.round(clampedProgress * maxFrameCountIdx), 0, maxFrameCountIdx)
    return
  }

  if (len === 1) {
    out.floor = 0
    out.ceil = 0
    out.alpha = 0
    out.frameIndex = clampInt(frames[0].f, 0, maxFrameCountIdx)
    return
  }

  // Canonical dense per-frame track (`frames.length === manifest.frameCount`): O(1) floor/ceil.
  if (len === manifest.frameCount) {
    const exact = clampedProgress * (len - 1)
    const floor = clampInt(Math.floor(exact), 0, len - 1)
    const ceil = clampInt(Math.ceil(exact), 0, len - 1)
    out.floor = floor
    out.ceil = ceil
    out.alpha = floor === ceil ? 0 : exact - floor
    out.frameIndex = clampInt(Math.round(exact), 0, maxFrameCountIdx)
    return
  }

  // Sparse or non-uniform `p` track: binary search adjacent keyframes by `p`.
  if (clampedProgress <= frames[0].p) {
    out.floor = 0
    out.ceil = 0
    out.alpha = 0
    out.frameIndex = clampInt(frames[0].f, 0, maxFrameCountIdx)
    return
  }
  const last = len - 1
  if (clampedProgress >= frames[last].p) {
    out.floor = last
    out.ceil = last
    out.alpha = 0
    out.frameIndex = clampInt(frames[last].f, 0, maxFrameCountIdx)
    return
  }

  let lo = 0
  let hi = last
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1
    if (frames[mid].p <= clampedProgress) lo = mid
    else hi = mid
  }
  const p0 = frames[lo].p
  const p1 = frames[hi].p
  const span = p1 - p0
  const alpha = span > 1e-9 ? clamp01((clampedProgress - p0) / span) : 0
  out.floor = lo
  out.ceil = hi
  out.alpha = alpha
  const interpFrame = frames[lo].f + (frames[hi].f - frames[lo].f) * alpha
  out.frameIndex = clampInt(Math.round(interpFrame), 0, maxFrameCountIdx)
}

function findActiveRangeIndex<T extends { readonly start: number; readonly end: number }>(
  items: readonly T[],
  clampedProgress: number,
): number {
  let matched = -1
  for (let i = 0; i < items.length; i += 1) {
    const item = items[i]
    if (clampedProgress >= item.start && clampedProgress < item.end) {
      matched = i
    }
  }
  if (matched >= 0) return matched
  // Boundary fallback when progress lands strictly on the closing `end` of a range (e.g. `1.0`).
  for (let i = items.length - 1; i >= 0; i -= 1) {
    const item = items[i]
    if (clampedProgress >= item.start && clampedProgress <= item.end) {
      return i
    }
  }
  return -1
}

function findActiveStationIndex(stations: readonly ScrubWalkthroughStation[], clampedProgress: number): number {
  let index = -1
  for (let i = 0; i < stations.length; i += 1) {
    const [w0, w1] = stations[i].window
    if (clampedProgress >= w0 && (clampedProgress < w1 || (w1 >= 1 && clampedProgress === 1))) {
      index = i
    }
  }
  return index
}

function isAnchorWithinConfiguredWindows(
  id: string,
  clampedProgress: number,
  manifest: ScrubWalkthroughManifest,
  activeBeat: ScrubWalkthroughBeat | null,
  extraWindows?: Readonly<Record<string, readonly [number, number]>>,
): boolean {
  // R5 beat window enforcement: if beats exist, an active beat is required.
  if (manifest.beats.length > 0) {
    if (!activeBeat) return false
    if (activeBeat.activeAnchors && !includesId(activeBeat.activeAnchors, id)) return false
  }

  // R5 station window enforcement: if any station binds this anchor ID, progress must lie inside it.
  let boundToStation = false
  for (let i = 0; i < manifest.stations.length; i += 1) {
    const s = manifest.stations[i]
    const primaryId = s.anchorId ?? s.id
    if (s.id === id || primaryId === id || s.secondaryAnchorId === id) {
      boundToStation = true
      if (clampedProgress >= s.window[0] && clampedProgress <= s.window[1]) {
        return true
      }
    }
  }
  if (boundToStation) return false

  const extra = extraWindows?.[id]
  if (extra) {
    return clampedProgress >= extra[0] && clampedProgress <= extra[1]
  }

  return true
}

function interpolateAnchorInto(
  id: string,
  f0: ScrubWalkthroughFrame,
  f1: ScrubWalkthroughFrame,
  alpha: number,
  rect: MediaRect,
  out: typeof scratchPoint,
): void {
  const a0 = f0.anchors[id]
  const a1 = f1.anchors[id]
  if (!a0 && !a1) {
    out.x = 0
    out.y = 0
    out.rawVisible = false
    out.exists = false
    return
  }

  out.exists = true
  const v0 = a0 ? a0[2] >= 0.5 : false
  const v1 = a1 ? a1[2] >= 0.5 : false

  let normX: number
  let normY: number
  let rawVisible: boolean

  if (v0 && v1 && a0 && a1) {
    normX = a0[0] + (a1[0] - a0[0]) * alpha
    normY = a0[1] + (a1[1] - a0[1]) * alpha
    rawVisible = true
  } else if (v0 && a0) {
    // Never blend valid coordinates toward an occluded/off-frustum sample.
    normX = a0[0]
    normY = a0[1]
    rawVisible = alpha < 0.5
  } else if (v1 && a1) {
    normX = a1[0]
    normY = a1[1]
    rawVisible = alpha >= 0.5
  } else {
    const fallback = (alpha < 0.5 ? a0 : a1) ?? a0 ?? a1!
    normX = fallback[0]
    normY = fallback[1]
    rawVisible = false
  }

  out.x = rect.left + normX * rect.width
  out.y = rect.top + normY * rect.height
  out.rawVisible = rawVisible
}

function interpolateAxisInto(
  f0: ScrubWalkthroughFrame,
  f1: ScrubWalkthroughFrame,
  alpha: number,
  rect: MediaRect,
  out: typeof scratchAxis,
): void {
  const ax0 = f0.axis
  const ax1 = f1.axis
  if (!ax0 && !ax1) {
    out.x1 = 0
    out.y1 = 0
    out.x2 = 0
    out.y2 = 0
    out.rawVisible = false
    return
  }

  const v0 = ax0 ? ax0[4] >= 0.5 : false
  const v1 = ax1 ? ax1[4] >= 0.5 : false
  let nx1: number
  let ny1: number
  let nx2: number
  let ny2: number
  let rawVisible: boolean

  if (v0 && v1 && ax0 && ax1) {
    nx1 = ax0[0] + (ax1[0] - ax0[0]) * alpha
    ny1 = ax0[1] + (ax1[1] - ax0[1]) * alpha
    nx2 = ax0[2] + (ax1[2] - ax0[2]) * alpha
    ny2 = ax0[3] + (ax1[3] - ax0[3]) * alpha
    rawVisible = true
  } else if (v0 && ax0) {
    nx1 = ax0[0]
    ny1 = ax0[1]
    nx2 = ax0[2]
    ny2 = ax0[3]
    rawVisible = alpha < 0.5
  } else if (v1 && ax1) {
    nx1 = ax1[0]
    ny1 = ax1[1]
    nx2 = ax1[2]
    ny2 = ax1[3]
    rawVisible = alpha >= 0.5
  } else {
    const fallback = (alpha < 0.5 ? ax0 : ax1) ?? ax0 ?? ax1!
    nx1 = fallback[0]
    ny1 = fallback[1]
    nx2 = fallback[2]
    ny2 = fallback[3]
    rawVisible = false
  }

  out.x1 = rect.left + nx1 * rect.width
  out.y1 = rect.top + ny1 * rect.height
  out.x2 = rect.left + nx2 * rect.width
  out.y2 = rect.top + ny2 * rect.height
  out.rawVisible = rawVisible
}

function interpolateModelBoxInto(
  f0: ScrubWalkthroughFrame,
  f1: ScrubWalkthroughFrame,
  alpha: number,
  rect: MediaRect,
  out: [number, number, number, number],
): void {
  const b0 = f0.modelBox
  const b1 = f1.modelBox
  const minX = b0[0] + (b1[0] - b0[0]) * alpha
  const minY = b0[1] + (b1[1] - b0[1]) * alpha
  const maxX = b0[2] + (b1[2] - b0[2]) * alpha
  const maxY = b0[3] + (b1[3] - b0[3]) * alpha
  out[0] = rect.left + minX * rect.width
  out[1] = rect.top + minY * rect.height
  out[2] = rect.left + maxX * rect.width
  out[3] = rect.top + maxY * rect.height
}

function isPointInsideViewport(x: number, y: number, viewportWidth: number, viewportHeight: number): boolean {
  return x >= 0 && x <= viewportWidth && y >= 0 && y <= viewportHeight
}

function interpolateSubjectTime(
  f0: ScrubWalkthroughFrame | undefined,
  f1: ScrubWalkthroughFrame | undefined,
  alpha: number,
  beat: ScrubWalkthroughBeat | null,
  beatProgress: number,
): number {
  if (f0?.st !== undefined && f1?.st !== undefined) {
    return f0.st + (f1.st - f0.st) * alpha
  }
  if (f0?.st !== undefined) return f0.st
  if (f1?.st !== undefined) return f1.st
  if (beat?.subjectTimeRange) {
    return beat.subjectTimeRange[0] + (beat.subjectTimeRange[1] - beat.subjectTimeRange[0]) * beatProgress
  }
  return 0
}

/**
 * Samples the walkthrough manifest at `progress`, interpolating adjacent frames, projecting
 * normalized `[0..1]` geometry into CSS viewport pixels, resolving active `chapter` / `beat` /
 * `station`, and enforcing `R5` visibility windows.
 */
export function sampleWalkthroughAtProgress(
  manifest: ScrubWalkthroughManifest,
  progress: number,
  viewportWidth: number,
  viewportHeight: number,
  fit: ScrubMediaFit = 'contain',
  focalPoint: readonly [number, number] | undefined = manifest.focalPoint,
): WalkthroughProgressSample {
  const clampedProgress = clamp01(progress)
  const vw = Number.isFinite(viewportWidth) && viewportWidth > 0 ? viewportWidth : 0
  const vh = Number.isFinite(viewportHeight) && viewportHeight > 0 ? viewportHeight : 0
  const mediaRect = computeContainedMediaRect(vw, vh, manifest.resolution[0], manifest.resolution[1], fit, focalPoint)

  resolveFramePair(manifest, clampedProgress, scratchFrameLookup)
  const { floor, ceil, alpha, frameIndex } = scratchFrameLookup

  const chapterIndex = findActiveRangeIndex(manifest.chapters, clampedProgress)
  const chapter = chapterIndex >= 0 ? manifest.chapters[chapterIndex] : null

  const beatIndex = findActiveRangeIndex(manifest.beats, clampedProgress)
  const beat = beatIndex >= 0 ? manifest.beats[beatIndex] : null
  const beatSpan = beat ? beat.end - beat.start : 0
  const beatProgress = beat && beatSpan > 1e-9 ? clamp01((clampedProgress - beat.start) / beatSpan) : 0

  const rawStationIndex = findActiveStationIndex(manifest.stations, clampedProgress)
  const stationAllowed = manifest.beats.length === 0 || beat !== null
  const stationIndex = stationAllowed ? rawStationIndex : -1
  const station = stationIndex >= 0 ? manifest.stations[stationIndex] : null
  const stationSpan = station ? station.window[1] - station.window[0] : 0
  const stationU = station && stationSpan > 1e-9 ? clamp01((clampedProgress - station.window[0]) / stationSpan) : 0

  const modelBox: [number, number, number, number] = [0, 0, 0, 0]
  const anchors: Record<string, ProjectedAnchorSample> = {}
  let axisSample: ProjectedAxisSample = { x1: 0, y1: 0, x2: 0, y2: 0, visible: false }

  const f0 = manifest.frames[floor]
  const f1 = manifest.frames[ceil]
  const subjectTime = interpolateSubjectTime(f0, f1, alpha, beat, beatProgress)

  if (f0 && f1 && vw > 0 && vh > 0) {
    interpolateModelBoxInto(f0, f1, alpha, mediaRect, modelBox)
    interpolateAxisInto(f0, f1, alpha, mediaRect, scratchAxis)
    const axisAllowed = stationAllowed && (!station || Boolean(station.centreline) || manifest.stations.length === 0)
    axisSample = {
      x1: scratchAxis.x1,
      y1: scratchAxis.y1,
      x2: scratchAxis.x2,
      y2: scratchAxis.y2,
      visible: scratchAxis.rawVisible && axisAllowed,
    }

    const keys = new Set<string>()
    for (const key of Object.keys(f0.anchors)) keys.add(key)
    for (const key of Object.keys(f1.anchors)) keys.add(key)
    for (let i = 0; i < manifest.stations.length; i += 1) {
      const s = manifest.stations[i]
      if (!s.card) keys.add(s.anchorId ?? s.id)
      if (s.secondaryAnchorId) keys.add(s.secondaryAnchorId)
    }

    for (const id of keys) {
      interpolateAnchorInto(id, f0, f1, alpha, mediaRect, scratchPoint)
      const inWindow = isAnchorWithinConfiguredWindows(id, clampedProgress, manifest, beat)
      const inViewport = scratchPoint.exists && isPointInsideViewport(scratchPoint.x, scratchPoint.y, vw, vh)
      let reason: AnchorVisibilityReason
      let visible = false
      if (!scratchPoint.exists) {
        reason = 'missing'
      } else if (!inWindow) {
        reason = 'inactive'
      } else if (!scratchPoint.rawVisible) {
        reason = 'occluded'
      } else if (!inViewport) {
        reason = 'outside-view'
      } else {
        reason = 'visible'
        visible = true
      }

      anchors[id] = {
        id,
        x: scratchPoint.x,
        y: scratchPoint.y,
        visible,
        rawVisible: scratchPoint.rawVisible,
        inWindow,
        inViewport,
        reason,
      }
    }
  }

  return {
    progress: clampedProgress,
    frameIndex,
    frameFloor: floor,
    frameCeil: ceil,
    frameAlpha: alpha,
    subjectTime,
    mediaRect,
    chapter,
    chapterIndex,
    beat,
    beatIndex,
    beatProgress,
    station,
    stationIndex,
    stationU,
    modelBox,
    axis: axisSample,
    anchors,
  }
}

function resetStationFrameInactive(target: StationFrame, width: number, height: number): StationFrame {
  target.index = -1
  target.u = 0
  target.width = width
  target.height = height
  target.anchor[0] = 0
  target.anchor[1] = 0
  target.anchor[2] = 0
  target.secondary[0] = 0
  target.secondary[1] = 0
  target.secondary[2] = 0
  target.axis[0] = 0
  target.axis[1] = 0
  target.axis[2] = 0
  target.axis[3] = 0
  target.axis[4] = 0
  return target
}

/**
 * Mutates a pre-allocated `StationFrame` (`src/scene/stations/stationStore.ts`) in place
 * with zero per-frame heap allocations so `ToleranceStations` runs with zero GC pressure.
 */
export function writeStationFrame(
  target: StationFrame,
  manifest: ScrubWalkthroughManifest,
  progress: number,
  viewportWidth: number,
  viewportHeight: number,
  fit: ScrubMediaFit = 'contain',
  focalPoint: readonly [number, number] | undefined = manifest.focalPoint,
): StationFrame {
  const vw = Number.isFinite(viewportWidth) && viewportWidth > 0 ? viewportWidth : 0
  const vh = Number.isFinite(viewportHeight) && viewportHeight > 0 ? viewportHeight : 0

  if (vw === 0 || vh === 0 || manifest.frames.length === 0) {
    target.model[0] = 0
    target.model[1] = 0
    target.model[2] = 0
    target.model[3] = 0
    return resetStationFrameInactive(target, vw, vh)
  }

  const clampedProgress = clamp01(progress)
  computeContainedMediaRect(vw, vh, manifest.resolution[0], manifest.resolution[1], fit, focalPoint, scratchRect)
  resolveFramePair(manifest, clampedProgress, scratchFrameLookup)
  const f0 = manifest.frames[scratchFrameLookup.floor]
  const f1 = manifest.frames[scratchFrameLookup.ceil]
  const alpha = scratchFrameLookup.alpha

  interpolateModelBoxInto(f0, f1, alpha, scratchRect, target.model)

  const beatIndex = findActiveRangeIndex(manifest.beats, clampedProgress)
  const activeBeat = beatIndex >= 0 ? manifest.beats[beatIndex] : null
  if (manifest.beats.length > 0 && !activeBeat) {
    return resetStationFrameInactive(target, vw, vh)
  }

  const stationIndex = findActiveStationIndex(manifest.stations, clampedProgress)
  if (stationIndex < 0) {
    return resetStationFrameInactive(target, vw, vh)
  }

  const station = manifest.stations[stationIndex]
  const span = station.window[1] - station.window[0]
  target.index = stationIndex
  target.u = span > 1e-9 ? clamp01((clampedProgress - station.window[0]) / span) : 0
  target.width = vw
  target.height = vh

  const primaryId = station.anchorId ?? station.id
  const primaryAllowed = !activeBeat?.activeAnchors || includesId(activeBeat.activeAnchors, primaryId)
  if (!station.card && primaryAllowed) {
    interpolateAnchorInto(primaryId, f0, f1, alpha, scratchRect, scratchPoint)
    target.anchor[0] = scratchPoint.x
    target.anchor[1] = scratchPoint.y
    target.anchor[2] =
      scratchPoint.exists && scratchPoint.rawVisible && isPointInsideViewport(scratchPoint.x, scratchPoint.y, vw, vh)
        ? 1
        : 0
  } else {
    target.anchor[0] = 0
    target.anchor[1] = 0
    target.anchor[2] = 0
  }

  const secondaryId = station.secondaryAnchorId
  const secondaryAllowed =
    secondaryId !== undefined && (!activeBeat?.activeAnchors || includesId(activeBeat.activeAnchors, secondaryId))
  if (secondaryId !== undefined && secondaryAllowed) {
    interpolateAnchorInto(secondaryId, f0, f1, alpha, scratchRect, scratchPoint)
    target.secondary[0] = scratchPoint.x
    target.secondary[1] = scratchPoint.y
    target.secondary[2] =
      scratchPoint.exists && scratchPoint.rawVisible && isPointInsideViewport(scratchPoint.x, scratchPoint.y, vw, vh)
        ? 1
        : 0
  } else {
    target.secondary[0] = 0
    target.secondary[1] = 0
    target.secondary[2] = 0
  }

  if (station.centreline) {
    interpolateAxisInto(f0, f1, alpha, scratchRect, scratchAxis)
    target.axis[0] = scratchAxis.x1
    target.axis[1] = scratchAxis.y1
    target.axis[2] = scratchAxis.x2
    target.axis[3] = scratchAxis.y2
    target.axis[4] = scratchAxis.rawVisible ? 1 : 0
  } else {
    target.axis[0] = 0
    target.axis[1] = 0
    target.axis[2] = 0
    target.axis[3] = 0
    target.axis[4] = 0
  }

  return target
}

/**
 * Produces a `TorqueOverlaySample`-compatible object (`src/scene/torque-wrench/hotspotData.ts`)
 * for `TorqueHUD` and `TorqueInspectionOverlay`.
 */
export function toTorqueOverlaySample(
  manifest: ScrubWalkthroughManifest,
  progress: number,
  viewportWidth: number,
  viewportHeight: number,
  fit: ScrubMediaFit = 'contain',
  opts?: TorqueOverlayAdapterOptions,
): TorqueOverlaySample {
  const clampedProgress = clamp01(progress)
  const vw = Number.isFinite(viewportWidth) && viewportWidth > 0 ? viewportWidth : 0
  const vh = Number.isFinite(viewportHeight) && viewportHeight > 0 ? viewportHeight : 0
  const focalPoint = opts?.focalPoint ?? manifest.focalPoint

  computeContainedMediaRect(vw, vh, manifest.resolution[0], manifest.resolution[1], fit, focalPoint, scratchRect)
  resolveFramePair(manifest, clampedProgress, scratchFrameLookup)

  const beatIndex = findActiveRangeIndex(manifest.beats, clampedProgress)
  const beat = beatIndex >= 0 ? manifest.beats[beatIndex] : null
  const beatSpan = beat ? beat.end - beat.start : 0
  const beatProgress = beat && beatSpan > 1e-9 ? clamp01((clampedProgress - beat.start) / beatSpan) : 0

  const f0 = manifest.frames[scratchFrameLookup.floor]
  const f1 = manifest.frames[scratchFrameLookup.ceil]
  const alpha = scratchFrameLookup.alpha
  const subjectTime = interpolateSubjectTime(f0, f1, alpha, beat, beatProgress)

  const manual = opts?.manual ?? false
  const studyVisible = opts?.studyVisible ?? beat?.studyVisible ?? false
  const ringVisible = opts?.ringVisible ?? beat?.ringVisible ?? false
  const explode = opts?.explode ?? beat?.explode ?? 1
  const surroundingsOpacity = opts?.surroundingsOpacity ?? beat?.surroundingsOpacity ?? 1
  const focusId = opts?.focusId ?? null

  const orderedIds: string[] = []
  if (opts?.anchorIds) {
    for (let i = 0; i < opts.anchorIds.length; i += 1) {
      orderedIds.push(opts.anchorIds[i])
    }
  } else {
    const seen = new Set<string>()
    for (let i = 0; i < manifest.stations.length; i += 1) {
      const s = manifest.stations[i]
      const primary = s.anchorId ?? s.id
      if (!s.card && !seen.has(primary)) {
        seen.add(primary)
        orderedIds.push(primary)
      }
    }
    if (f0) {
      for (const key of Object.keys(f0.anchors)) {
        if (!seen.has(key)) {
          seen.add(key)
          orderedIds.push(key)
        }
      }
    }
    if (f1) {
      for (const key of Object.keys(f1.anchors)) {
        if (!seen.has(key)) {
          seen.add(key)
          orderedIds.push(key)
        }
      }
    }
  }

  const anchors = orderedIds.map((id) => {
    if (!f0 || !f1 || vw === 0 || vh === 0) {
      return { id, x: 0, y: 0, visible: false, reason: 'missing', occluder: '' }
    }
    interpolateAnchorInto(id, f0, f1, alpha, scratchRect, scratchPoint)
    const inWindow =
      !manual &&
      !studyVisible &&
      !ringVisible &&
      isAnchorWithinConfiguredWindows(id, clampedProgress, manifest, beat, opts?.anchorWindows)
    const inViewport = scratchPoint.exists && isPointInsideViewport(scratchPoint.x, scratchPoint.y, vw, vh)

    let reason: AnchorVisibilityReason
    let visible = false
    let occluder = ''
    if (!scratchPoint.exists) {
      reason = 'missing'
    } else if (!inWindow) {
      reason = 'inactive'
    } else if (!scratchPoint.rawVisible) {
      reason = 'occluded'
      occluder = opts?.occluders?.[id] ?? 'sidecar'
    } else if (!inViewport) {
      reason = 'outside-view'
    } else {
      reason = 'visible'
      visible = true
    }

    return {
      id,
      x: scratchPoint.x,
      y: scratchPoint.y,
      visible,
      reason,
      occluder,
    }
  })

  return {
    progress: clampedProgress,
    subjectTime,
    studyVisible,
    manual,
    focusId,
    explode,
    surroundingsOpacity,
    ringVisible,
    anchors,
  }
}

/**
 * Resolves the active MP4 video chunk, chunk-local frame index, exact center-of-frame timestamp
 * `(localFrameIndex + 0.5) / fps`, and the next forward chunk to prefetch.
 */
export function resolveActiveChunk(manifest: ScrubWalkthroughManifest, progress: number): ActiveChunkResolution {
  const clampedProgress = clamp01(progress)
  const chunks = manifest.media.chunks
  const fps = manifest.fps > 0 ? manifest.fps : 30
  const maxGlobalIdx = Math.max(0, manifest.frameCount - 1)

  if (chunks.length === 0) {
    const globalFrameIndex = clampInt(Math.round(clampedProgress * maxGlobalIdx), 0, maxGlobalIdx)
    return {
      chunk: null,
      chunkIndex: -1,
      globalFrameIndex,
      localFrameIndex: globalFrameIndex,
      localTimeSeconds: (globalFrameIndex + 0.5) / fps,
      preloadNextChunk: null,
    }
  }

  let chunkIndex = 0
  if (clampedProgress <= chunks[0].progressStart) {
    chunkIndex = 0
  } else {
    chunkIndex = chunks.length - 1
    for (let i = 0; i < chunks.length; i += 1) {
      const c = chunks[i]
      if (clampedProgress >= c.progressStart && (clampedProgress < c.progressEnd || i === chunks.length - 1)) {
        chunkIndex = i
        break
      }
    }
  }

  const chunk = chunks[chunkIndex]
  const chunkFrameCount = Math.max(1, chunk.frameEnd - chunk.frameStart + 1)
  const progressSpan = chunk.progressEnd - chunk.progressStart
  const localProgress = progressSpan > 1e-9 ? clamp01((clampedProgress - chunk.progressStart) / progressSpan) : 0
  const localFrameIndex = clampInt(Math.floor(localProgress * chunkFrameCount), 0, chunkFrameCount - 1)
  const globalFrameIndex = clampInt(chunk.frameStart + localFrameIndex, 0, maxGlobalIdx)
  const localTimeSeconds = (localFrameIndex + 0.5) / fps
  const preloadNextChunk = chunkIndex + 1 < chunks.length ? chunks[chunkIndex + 1] : null

  return {
    chunk,
    chunkIndex,
    globalFrameIndex,
    localFrameIndex,
    localTimeSeconds,
    preloadNextChunk,
  }
}

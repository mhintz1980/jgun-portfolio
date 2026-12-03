/**
 * ITAR-safe scrubbable walkthrough manifest schema (v1).
 *
 * Blender exports pre-rendered MP4/WebP visuals alongside 2D normalized `[0..1]` screen-space
 * bounds, centerlines, and surface anchors (`world_to_camera_view` + raycast visibility).
 * Zero 3D mesh geometry leaves the authoring workstation (`R1`).
 */

export type ScrubMediaMode = 'video-chunks' | 'video-single' | 'webp-ring'

export type ScrubMediaFit = 'contain' | 'cover'

export interface ScrubMediaChunk {
  readonly id: string
  /** Relative path (e.g. `./ch01.mp4`, <= 24 MiB for Cloudflare Pages `R2`) or CDN URL. */
  readonly src: string
  readonly frameStart: number
  /** Inclusive end frame index within `0..frameCount - 1`. */
  readonly frameEnd: number
  /** Normalized global scroll progress `0..1` where this chunk begins. */
  readonly progressStart: number
  /** Normalized global scroll progress `0..1` where this chunk ends. */
  readonly progressEnd: number
  /** Optional encoded payload size in bytes recorded by `encode-armament-scrub.mjs`. */
  readonly bytes?: number
}

export interface ScrubWalkthroughMedia {
  readonly mode: ScrubMediaMode
  /** Initial poster asset shown until the first real video/sequence frame paints. */
  readonly poster: string
  /** Frame interval for progressive coarse WebP previews (e.g. `30`). */
  readonly coarseStep?: number
  /** Optional printf-style or relative pattern for coarse WebP frames (e.g. `./coarse/frame_%04d.webp`). */
  readonly coarsePattern?: string
  readonly chunks: readonly ScrubMediaChunk[]
}

export interface ScrubBackdropPalette {
  readonly top: string
  readonly bottom: string
  readonly accent: string
  readonly accentAlpha: number
}

export interface ScrubWalkthroughChapter {
  readonly id: string
  readonly label: string
  readonly title: string
  readonly lede: string
  readonly body: string
  /** Global scroll progress `0..1`. */
  readonly start: number
  /** Global scroll progress `0..1`. */
  readonly end: number
  readonly backdrop?: ScrubBackdropPalette
}

export interface ScrubWalkthroughBeat {
  readonly id: string
  readonly chapterId: string
  /** Global scroll progress `0..1`. */
  readonly start: number
  /** Global scroll progress `0..1`. */
  readonly end: number
  readonly title: string
  readonly copy: string
  readonly pacingMultiplier?: number
  /** Drives `TorqueHUD` / inspection-mode gating when an isolated sub-study owns the frame. */
  readonly studyVisible?: boolean
  readonly ringVisible?: boolean
  readonly explode?: number
  readonly surroundingsOpacity?: number
  readonly subjectTimeRange?: readonly [number, number]
  /** Optional explicit allow-list of anchor IDs permitted to appear during this beat (`R5`). */
  readonly activeAnchors?: readonly string[]
}

export type ScrubFcfSymbol = 'TOTAL_RUNOUT' | 'RUNOUT' | 'PROFILE' | 'FLATNESS' | 'DIAMETER'

export type ScrubFcfCell =
  | { readonly kind: 'symbol'; readonly symbol: ScrubFcfSymbol | (string & {}) }
  | { readonly kind: 'text'; readonly text: string }
  | { readonly kind: 'datum'; readonly text: string }

export interface ScrubWalkthroughStation {
  readonly id: string
  /** Global scroll progress window `[start, end]` during which this station is active (`R5`). */
  readonly window: readonly [number, number]
  readonly part: string
  readonly partNo: string
  readonly note: string
  /** Optional key into `frame.anchors`; defaults to `id`. */
  readonly anchorId?: string
  /** Optional secondary leader anchor key into `frame.anchors` (maps to `StationFrame.secondary`). */
  readonly secondaryAnchorId?: string
  readonly fcf?: readonly ScrubFcfCell[]
  readonly fcf2?: readonly ScrubFcfCell[]
  readonly datumFlag?: string
  readonly centreline?: boolean
  readonly background?: string
  readonly card?: boolean
}

export interface ScrubWalkthroughFrame {
  /** Frame index `0..frameCount - 1`. */
  readonly f: number
  /** Normalized global scroll progress `0..1`. */
  readonly p: number
  /** Optional subject clock in seconds (for telemetry / FOS / study sync). */
  readonly st?: number
  /** Normalized `[minX, minY, maxX, maxY]` in `[0..1]` image space (top-left origin). */
  readonly modelBox: readonly [number, number, number, number]
  /** Optional normalized `[x1, y1, x2, y2, visible(0|1)]` datum centerline segment. */
  readonly axis?: readonly [number, number, number, number, number]
  /** Per-anchor `[xNorm, yNorm, visible(0|1)]` keyed by station or hotspot ID. */
  readonly anchors: Readonly<Record<string, readonly [number, number, number]>>
}

export interface ScrubWalkthroughManifest {
  readonly version: 1
  readonly projectId: string
  readonly fps: number
  readonly frameCount: number
  readonly resolution: readonly [number, number]
  /** Optional `[fx, fy]` normalized focal point (`0..1`) matching CSS `object-position`. */
  readonly focalPoint?: readonly [number, number]
  readonly media: ScrubWalkthroughMedia
  readonly chapters: readonly ScrubWalkthroughChapter[]
  readonly beats: readonly ScrubWalkthroughBeat[]
  readonly stations: readonly ScrubWalkthroughStation[]
  readonly frames: readonly ScrubWalkthroughFrame[]
}

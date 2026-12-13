import { describe, expect, it } from 'vitest'
import { TORQUE_BEATS } from './beats'
import { TORQUE_HOTSPOTS } from './hotspotData'
import { TORQUE_HUD_STEPS, TORQUE_RAIL_TOOLTIPS, TORQUE_TERM_TOOLTIPS } from './hudCopy'
import { LABEL_MOVES } from './privateDrafting'
import { CHAPTER_COPY } from './Story'
import { STATIONS } from '../stations/stationData'
import {
  SHAFT_ATTRIBUTION_TEXT,
  SHAFT_CAPTION_TEXT,
  SHAFT_CARD_TEXT,
  SHAFT_RECAP_CAPTION_TEXT,
  SHAFT_STAMP_TEXT,
} from '../inspection/shaft/script'
import { SHAFT_TRANSCRIPT } from '../../components/ShaftStoryLayer'

/**
 * Owner rule 2026-12-12: no part or assembly number is ever shown to the viewer. Catalog tokens
 * (A000591, K000004, P001835…) stay the internal CAD key — mesh names, `userData.partNumber`,
 * role-map lookups — and must never reach copy, callouts, captions, a11y text or the drawing sheet.
 *
 * These are the viewer-facing surfaces, asserted whole so a newly added string is covered
 * automatically. The only excluded field is `TORQUE_HOTSPOTS[].part`, which is the internal CAD
 * identity for maintenance and is not rendered (see hotspotData.ts).
 */
const PART_NUMBER = /\b[AKP]\d{6}\b/

function collect(value: unknown, out: string[]): void {
  if (typeof value === 'string') {
    out.push(value)
    return
  }
  if (Array.isArray(value)) {
    for (const item of value) collect(item, out)
    return
  }
  if (value && typeof value === 'object') {
    for (const nested of Object.values(value)) collect(nested, out)
  }
}

const strings = (value: unknown): string[] => {
  const out: string[] = []
  collect(value, out)
  return out
}

/** Callout copy minus the internal identity field. */
const hotspotCopy = TORQUE_HOTSPOTS.map(({ part: _internalPart, ...copy }) => copy)

const SURFACES: ReadonlyArray<readonly [string, unknown]> = [
  ['Story CHAPTER_COPY', CHAPTER_COPY],
  ['hudCopy steps', TORQUE_HUD_STEPS],
  ['hudCopy rail tooltips', TORQUE_RAIL_TOOLTIPS],
  ['hudCopy term tooltips', TORQUE_TERM_TOOLTIPS],
  ['beat copy', TORQUE_BEATS],
  ['hotspot callouts', hotspotCopy],
  ['shaft card text', SHAFT_CARD_TEXT],
  ['shaft captions', SHAFT_CAPTION_TEXT],
  ['shaft transcript', SHAFT_TRANSCRIPT],
  ['drawing sheet labels', LABEL_MOVES],
  ['station cards', STATIONS],
]

describe('viewer-facing copy carries no part or assembly numbers (owner 2026-12-12)', () => {
  for (const [name, surface] of SURFACES) {
    it(`${name} is free of catalog tokens`, () => {
      expect(strings(surface).filter((text) => PART_NUMBER.test(text))).toEqual([])
    })
  }

  it('keeps the standalone shaft strings clean', () => {
    for (const text of [SHAFT_STAMP_TEXT, SHAFT_ATTRIBUTION_TEXT, SHAFT_RECAP_CAPTION_TEXT]) {
      expect(PART_NUMBER.test(text)).toBe(false)
    }
  })
})

import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { createTorqueWrenchStore } from '../../state/torqueWrenchStore'
import { TorqueWrenchPage } from './TorqueWrenchPage'

// Node environment only (the shared-test pattern): markup and store-contract assertions. Runtime
// mount/focus/remount proof under a real DOM belongs to the parent's browser evidence.

const CHAPTER_IDS = ['drafting', 'breakthrough', 'mechanism', 'inspection', 'close']
const count = (haystack: string, needle: string) => haystack.split(needle).length - 1
const anchors = (haystack: string) => haystack.match(/<a\b[^>]*>/g) ?? []

function markupFor(store: ReturnType<typeof createTorqueWrenchStore>) {
  return renderToStaticMarkup(<TorqueWrenchPage store={store} />)
}

describe('TorqueWrenchPage static foundation', () => {
  it('carries no end-card footer or site nav row in any tier (owner review 2026-12-12)', () => {
    // The previous end card - a "More pages" nav row plus the colophon - sat under the fixed HUD in
    // the closing frames and read as a second, older HUD. Navigation returns as HUD controls, which
    // is tracked as a TODO.md follow-up, so the page deliberately carries no page links today.
    for (const tier of ['full', 'lite', 'poster'] as const) {
      const markup = markupFor(createTorqueWrenchStore({ tier }))
      expect(markup, tier).not.toContain('torque-footer')
      expect(markup, tier).not.toContain('torque-colophon')
      expect(count(markup, 'aria-label="More pages"'), tier).toBe(0)
      expect(count(markup, 'aria-label="Pages"'), tier).toBe(0)
      expect(
        anchors(markup).filter((tag) => tag.includes('aria-current="page"')),
        tier,
      ).toHaveLength(0)
      expect(markup, tier).not.toMatch(/m249/i)
    }
  })

  it('renders the five ordered chapters exactly once in every tier', () => {
    for (const tier of ['full', 'lite', 'poster'] as const) {
      const markup = markupFor(createTorqueWrenchStore({ tier }))
      expect(count(markup, 'class="torque-chapter"')).toBe(5)
      let position = -1
      for (const id of CHAPTER_IDS) {
        const at = markup.indexOf(`torque-chapter-${id}-title`)
        expect(at, `${id} should appear in ${tier}`).toBeGreaterThan(position)
        position = at
      }
    }
  })

  it('keeps the story and controls mounted while the full-tier scene is pending', () => {
    const markup = markupFor(createTorqueWrenchStore({ tier: 'full' }))
    expect(markup).toContain('data-torque-stage="pending"')
    expect(markup).not.toContain('data-torque-scene=')
    expect(markup).toContain('href="#torque-story"')
    expect(markup).toContain('aria-controls="torque-inspection-detail"')
    expect(markup).toContain('role="region"')
  })

  it('poster tier shows pending poster slots, no scene, and the same story', () => {
    const markup = markupFor(createTorqueWrenchStore({ tier: 'poster' }))
    expect(markup).toContain('data-torque-stage="poster"')
    expect(count(markup, 'data-torque-poster-pending="stage-6"')).toBe(5)
    expect(markup).not.toContain('data-torque-scene=')
    expect(count(markup, 'class="torque-chapter"')).toBe(5)
    expect(markup).not.toContain('<img')
  })

  it('a failed scene falls back to the poster layer with the story intact', () => {
    const store = createTorqueWrenchStore({ tier: 'full' })
    store.setSceneStatus('failed')
    const markup = markupFor(store)
    expect(markup).toContain('data-torque-stage="poster"')
    expect(markup).not.toContain('data-torque-scene=')
    expect(count(markup, 'class="torque-chapter"')).toBe(5)
    expect(markup).toContain('aria-controls="torque-inspection-detail"')
  })
})

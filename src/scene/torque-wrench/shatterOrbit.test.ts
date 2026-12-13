import type Lenis from 'lenis'
import { afterEach, expect, it, vi } from 'vitest'
import { torqueScrollFraction } from './scrollPacing'
import { installShatterOrbit } from './shatterOrbit'

afterEach(() => vi.unstubAllGlobals())

function fixture(reduced = false) {
  const media = Object.assign(new EventTarget(), { matches: reduced })
  vi.stubGlobal('window', Object.assign(new EventTarget(), { matchMedia: () => media }))
  vi.stubGlobal('document', new EventTarget())
  let input!: (data: { deltaY: number; event: { ctrlKey: boolean } }) => void
  const off = vi.fn()
  const lenis = {
    limit: 80000,
    scroll: 0,
    isLocked: false,
    on: (_event: string, callback: typeof input) => {
      input = callback
      return off
    },
    scrollTo: vi.fn(),
    stop: vi.fn(),
    start: vi.fn(),
  }
  const orbit = installShatterOrbit(lenis as unknown as Lenis)
  const seek = (p: number) => {
    lenis.scroll = torqueScrollFraction(p) * lenis.limit
    orbit.tick()
  }
  const wheel = (deltaY: number) => input({ deltaY, event: { ctrlKey: false } })
  return { orbit, lenis, seek, wheel, off }
}

it('runs the remaining orbit once from a forward crossing and releases on reversal', () => {
  const { lenis, seek, wheel, orbit, off } = fixture()
  seek(0.429)
  wheel(100)
  seek(0.441)
  lenis.isLocked = true
  wheel(150)
  seek(0.445)
  expect(lenis.scrollTo).toHaveBeenCalledTimes(1)
  const [target, options] = lenis.scrollTo.mock.calls[0]
  expect(target).toBeCloseTo(torqueScrollFraction(0.452) * lenis.limit)
  expect(options.duration).toBeCloseTo(1.2)
  expect(options.lock).toBe(true)
  wheel(-100)
  expect(lenis.stop).toHaveBeenCalledOnce()
  expect(lenis.start).toHaveBeenCalledOnce()
  orbit.dispose()
  expect(off).toHaveBeenCalledOnce()
})

it('leaves restored positions, direct seeks, reduced motion and large skips alone', () => {
  for (const reduced of [false, true]) {
    const { lenis, seek, wheel, orbit } = fixture(reduced)
    seek(0.44)
    wheel(100)
    seek(0.445)
    seek(0.41)
    wheel(100)
    seek(reduced ? 0.435 : 0.49)
    expect(lenis.scrollTo).not.toHaveBeenCalled()
    orbit.dispose()
  }
})

it('cancels on keyboard navigation and never restarts an externally stopped scroller', () => {
  const { lenis, seek, wheel, orbit } = fixture()
  seek(0.429)
  wheel(150)
  seek(0.431)
  lenis.isLocked = true
  window.dispatchEvent(new Event('keydown'))
  expect(lenis.start).toHaveBeenCalledOnce()
  lenis.isLocked = false
  seek(0.429)
  wheel(150)
  seek(0.431)
  Object.assign(lenis, { isStopped: true, isLocked: false })
  document.dispatchEvent(new Event('visibilitychange'))
  expect(lenis.start).toHaveBeenCalledOnce()
  orbit.dispose()
})

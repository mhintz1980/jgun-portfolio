import type Lenis from 'lenis'
import { BULLET_TIME_SHOT_SPECS } from './bulletTime'
import { torqueScrollFraction } from './scrollPacing'

function timedShot([start, end]: readonly [number, number], duration: number) {
  return { enter: torqueScrollFraction(start), exit: torqueScrollFraction(end), duration }
}

const shots = [
  timedShot(BULLET_TIME_SHOT_SPECS.shatter.window, 2.4),
  timedShot(BULLET_TIME_SHOT_SPECS.ringSwitch.window, 1.75),
]

// Drive the actual document with the conductor's Lenis clock. Direct seeks,
// restored positions and reverse scrubs stay on the ordinary scroll mapping.
export function installShatterOrbit(lenis: Lenis) {
  const events = new AbortController()
  const options = { capture: true, signal: events.signal }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  let armed: (typeof shots)[number] | undefined
  let armedUntil = 0
  let running = false
  function cancel() {
    armed = undefined
    if (!running) return
    running = false
    if (lenis.isStopped || !lenis.isLocked) return
    // Reset both the programmatic animation and its target to the current pixel.
    lenis.stop()
    lenis.start()
  }
  const unsubscribe = lenis.on('virtual-scroll', ({ deltaY, event }) => {
    if (event.ctrlKey || ('touches' in event && event.touches.length > 1) || deltaY < 0) return cancel()
    if (running || !deltaY || reduced.matches || lenis.isStopped || lenis.isLocked) return
    if (!armed) armed = shots.find((shot) => lenis.scroll < shot.enter * lenis.limit)
    armedUntil = performance.now() + 1000
  })
  window.addEventListener('keydown', cancel, options)
  window.addEventListener('pointerdown', cancel, options)
  // Mobile browser chrome changes height during a swipe. Only a change in
  // layout width invalidates the shot, e.g. an orientation change.
  let width = window.innerWidth
  window.addEventListener(
    'resize',
    () => {
      if (width !== window.innerWidth) cancel()
      width = window.innerWidth
    },
    options,
  )
  window.addEventListener('pagehide', cancel, options)
  document.addEventListener('visibilitychange', cancel, options)
  reduced.addEventListener('change', cancel, options)
  return {
    cancel,
    tick() {
      if (running && !lenis.isLocked) running = false
      if (!armed || running) return
      if (performance.now() > armedUntil || lenis.isStopped || lenis.isLocked || reduced.matches) return cancel()
      const { enter, exit, duration } = armed
      const fraction = lenis.scroll / lenis.limit
      if (fraction < enter || !Number.isFinite(fraction)) return
      armed = undefined
      if (fraction >= exit) return
      if (Math.round(exit * lenis.limit) === lenis.targetScroll) return
      running = true
      lenis.scrollTo(exit * lenis.limit, {
        lock: true,
        // The authored camera already accelerates and eases to rest.
        duration: duration * ((exit - fraction) / (exit - enter)),
        easing: (u) => u,
        onComplete: () => {
          running = false
        },
      })
    },
    dispose() {
      events.abort()
      unsubscribe()
      // The conductor destroys Lenis immediately after removing these listeners.
    },
  }
}

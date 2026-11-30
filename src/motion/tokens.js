import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

// Shared motion tokens across PropMitra
export const EASE_OUT = [0.22, 1, 0.36, 1]

export const SPRING_INTERACTIVE = {
  type: 'spring',
  stiffness: 400,
  damping: 32,
  mass: 0.85,
}

export const DURATION = {
  fast: 0.15,
  base: 0.4,
  slow: 0.8,
}

export const STAGGER = 0.07

export const VIEWPORT_ONCE = { once: true, amount: 0.2 }

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.base,
      delay,
      ease: EASE_OUT,
    },
  }),
}

export const staggerContainerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: STAGGER,
    },
  },
}

export const staggerItemVariant = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.base,
      ease: EASE_OUT,
    },
  },
}

export function useCountUp(target, active, durationMs = 700, start = 1) {
  const prefersReduced = useReducedMotion()
  const [value, setValue] = useState(prefersReduced ? target : start)

  useEffect(() => {
    if (prefersReduced) {
      setValue(target)
      return
    }
    if (!active) return

    let frameId
    let startTime = null

    function step(ts) {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / durationMs, 1)
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(start + (target - start) * eased)
      setValue(current)
      if (progress < 1) {
        frameId = requestAnimationFrame(step)
      }
    }

    frameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frameId)
  }, [target, active, durationMs, start, prefersReduced])

  return prefersReduced ? target : value
}

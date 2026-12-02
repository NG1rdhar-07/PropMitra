import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { DURATION, EASE_OUT, SPRING_INTERACTIVE } from '../motion/tokens'

const SLIDES = [
  { id: 'front', src: '/assets/dash-echo-front.png', label: 'Front View' },
  { id: 'angle', src: '/assets/dash-echo-angle.png', label: '3/4 Angle' },
  { id: 'side', src: '/assets/dash-echo-side.png', label: 'Side Profile' },
  { id: 'back', src: '/assets/dash-echo-back.png', label: 'Back Angle' },
  {
    id: 'lightest',
    src: '/assets/dash-echo-lightest.jpg',
    label: "India's Lightest Camera Glasses",
  },
]

export function HeroCarousel() {
  const prefersReduced = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef(null)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [paused])

  function handleTouchStart(e) {
    setPaused(true)
    touchStartX.current = e.touches[0].clientX
  }

  function handleTouchEnd(e) {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX
      if (diff > 40) setActiveIndex((i) => (i + 1) % SLIDES.length)
      else if (diff < -40) setActiveIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)
    }
    touchStartX.current = null
    setPaused(false)
  }

  const activeSlide = SLIDES[activeIndex]

  return (
    <div
      className="w-full min-w-0 select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Crossfade + Scale (1.04 -> 1) + Subtle Slow Float */}
      <div
        className="relative flex h-[228px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-neutral-200 bg-white px-6 py-4"
        aria-roledescription="carousel"
        aria-label="Dash Echo Smart Glasses views"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: DURATION.base, ease: EASE_OUT }}
            className="flex items-center justify-center w-full h-full"
          >
            <motion.img
              src={activeSlide.src}
              alt={`Dash Echo Smart Glasses — ${activeSlide.label}`}
              animate={prefersReduced ? {} : { y: [0, -5, 0] }}
              transition={
                prefersReduced
                  ? {}
                  : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
              }
              className="max-h-[188px] w-auto object-contain"
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Thumbnail Strip Underneath with Animated Active Ring */}
      <div
        className="mt-2.5 grid grid-cols-5 gap-1.5 py-1"
        role="tablist"
        aria-label="Carousel thumbnails"
      >
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Slide ${idx + 1}: ${slide.label}`}
              aria-selected={isActive}
              className={`relative h-12 w-full rounded-xl flex items-center justify-center p-1 bg-white border transition-opacity ${
                isActive ? 'border-transparent opacity-100' : 'border-neutral-200 opacity-70 hover:opacity-100'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="heroActiveThumb"
                  transition={SPRING_INTERACTIVE}
                  className="pointer-events-none absolute inset-0 rounded-xl border-2 border-neutral-950"
                />
              )}
              <img
                src={slide.src}
                alt={slide.label}
                className="h-full w-full object-contain"
                draggable={false}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

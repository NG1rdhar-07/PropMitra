import { useEffect, useRef, useState } from 'react'

const SLIDES = [
  {
    id: 'front',
    src: '/assets/dash-echo-front.png',
    label: 'Front View',
    caption: 'Front view · Dual noise-canceling mics & camera',
  },
  {
    id: 'angle',
    src: '/assets/dash-echo-angle.png',
    label: '3/4 Angle',
    caption: '3/4 angle · Lightweight fit for daily site visits',
  },
  {
    id: 'side',
    src: '/assets/dash-echo-side.png',
    label: 'Side Profile',
    caption: 'Side profile · Open-ear speakers',
  },
  {
    id: 'back',
    src: '/assets/dash-echo-back.png',
    label: 'Back Angle',
    caption: 'Back angle · Hands-free "Hey Echo" wake word',
  },
  {
    id: 'recall-view',
    src: '/assets/dash-echo-angle.png',
    label: 'Voice Recall',
    caption: '“Hey Echo, what was the maintenance at Palm Residency?” → ₹3,200/mo',
  },
]

export function HeroCarousel() {
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % SLIDES.length
        if (trackRef.current) {
          trackRef.current.scrollTo({
            left: next * trackRef.current.clientWidth,
            behavior: 'smooth',
          })
        }
        return next
      })
    }, 4500)
    return () => clearInterval(timer)
  }, [paused])

  function goToSlide(idx) {
    setActiveIndex(idx)
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: idx * trackRef.current.clientWidth,
        behavior: 'smooth',
      })
    }
  }

  function handleScroll() {
    const el = trackRef.current
    if (!el || el.clientWidth === 0) return
    const idx = Math.round(el.scrollLeft / el.clientWidth)
    if (idx !== activeIndex && idx >= 0 && idx < SLIDES.length) {
      setActiveIndex(idx)
    }
  }

  return (
    <div
      className="w-full min-w-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      {/* Native Scroll-Snap Swipeable Carousel */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex w-full overflow-x-auto snap-x snap-mandatory no-scrollbar rounded-[24px] border border-neutral-200 bg-white"
        aria-roledescription="carousel"
        aria-label="Dash Echo Smart Glasses views"
      >
        {SLIDES.map((slide) => (
          <div key={slide.id} className="w-full shrink-0 snap-center">
            <div className="flex h-[240px] w-full flex-col items-center justify-center bg-white px-5 py-4">
              <img
                src={slide.src}
                alt={`Dash Echo Smart Glasses — ${slide.label}`}
                className="max-h-[175px] w-auto object-contain"
                draggable={false}
              />
              <p className="mt-2 text-center text-sm font-medium text-neutral-600">
                {slide.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Thumbnail Strip Underneath */}
      <div
        className="mt-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar py-1"
        role="tablist"
        aria-label="Carousel thumbnails"
      >
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Slide ${idx + 1}: ${slide.label}`}
              aria-selected={isActive}
              className={`shrink-0 h-12 w-16 rounded-xl overflow-hidden border transition-all flex items-center justify-center p-1 bg-white ${
                isActive
                  ? 'border-neutral-950 ring-2 ring-neutral-950'
                  : 'border-neutral-200 opacity-70 hover:opacity-100'
              }`}
            >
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

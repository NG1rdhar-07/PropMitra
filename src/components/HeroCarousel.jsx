import { useEffect, useRef, useState } from 'react'

const SLIDES = [
  { id: 'front', src: '/assets/dash-echo-front.png', label: 'Front View' },
  { id: 'angle', src: '/assets/dash-echo-angle.png', label: '3/4 Angle' },
  { id: 'side', src: '/assets/dash-echo-side.png', label: 'Side Profile' },
  { id: 'back', src: '/assets/dash-echo-back.png', label: 'Back Angle' },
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
      {/* Pure Spectacle Image Carousel (No text inside images) */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex w-full overflow-x-auto snap-x snap-mandatory no-scrollbar rounded-[24px] border border-neutral-200 bg-white"
        aria-roledescription="carousel"
        aria-label="Dash Echo Smart Glasses views"
      >
        {SLIDES.map((slide) => (
          <div key={slide.id} className="w-full shrink-0 snap-center">
            <div className="flex h-[228px] w-full items-center justify-center bg-white px-6 py-4">
              <img
                src={slide.src}
                alt={`Dash Echo Smart Glasses — ${slide.label}`}
                className="max-h-[188px] w-auto object-contain"
                draggable={false}
              />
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
              className={`shrink-0 h-12 w-16 rounded-xl overflow-hidden border transition-all duration-300 flex items-center justify-center p-1 bg-white ${
                isActive
                  ? 'border-neutral-950 ring-2 ring-neutral-950 scale-[1.03]'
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

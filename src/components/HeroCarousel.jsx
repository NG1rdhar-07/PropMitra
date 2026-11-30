import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Columns3, Volume2 } from 'lucide-react'

const SLIDES = [
  {
    id: 'front',
    type: 'photo',
    src: '/assets/dash-echo-front.png',
    label: 'Front View',
    caption: 'Classic frame with dual noise-canceling mics & camera',
  },
  {
    id: 'angle',
    type: 'photo',
    src: '/assets/dash-echo-angle.png',
    label: '3/4 Angle',
    caption: 'Lightweight everyday fit for back-to-back site visits',
  },
  {
    id: 'side',
    type: 'photo',
    src: '/assets/dash-echo-side.png',
    label: 'Side Profile',
    caption: 'Open-ear speakers keep you aware of your surroundings',
  },
  {
    id: 'back',
    type: 'photo',
    src: '/assets/dash-echo-back.png',
    label: 'Temple Detail',
    caption: 'Hands-free "Hey Echo" wake word—no screen on lenses',
  },
  {
    id: 'recall-feature',
    type: 'feature',
    src: '/assets/dash-echo-angle.png',
    label: 'Voice Recall',
    icon: Volume2,
    title: '“Hey Echo, what was the maintenance at Palm Residency?”',
    caption: 'Echo (open-ear): “₹3,200/month, recorded during your first visit.”',
  },
  {
    id: 'match-feature',
    type: 'feature',
    src: '/assets/dash-echo-front.png',
    label: 'Buyer Match',
    icon: Columns3,
    title: 'Instant 3 BHK match for Priya on your phone.',
    caption: 'Ranked results, missing-field flags & editable WhatsApp draft.',
  },
]

export function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef(null)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [paused])

  function prev() {
    setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)
  }

  function next() {
    setIndex((i) => (i + 1) % SLIDES.length)
  }

  function handleTouchStart(e) {
    setPaused(true)
    touchStartX.current = e.touches[0].clientX
  }

  function handleTouchEnd(e) {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX
      if (diff > 40) next()
      else if (diff < -40) prev()
    }
    touchStartX.current = null
    setPaused(false)
  }

  return (
    <div
      className="relative select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Sliding Track Viewport */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {SLIDES.map((slide) => (
            <div key={slide.id} className="w-full shrink-0">
              {slide.type === 'photo' ? (
                <div className="relative flex h-64 sm:h-80 flex-col items-center justify-center bg-white px-6 py-4">
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-slate-900/90 px-2.5 py-1 text-[10px] font-semibold text-white">
                    {slide.label}
                  </span>
                  <img
                    src={slide.src}
                    alt={`Dash Echo Smart Glasses — ${slide.label}`}
                    className="max-h-44 sm:max-h-56 w-auto object-contain transition-transform duration-500"
                    draggable={false}
                  />
                  <p className="mt-2 text-center text-[11px] font-medium text-slate-500">
                    {slide.caption}
                  </p>
                </div>
              ) : (
                <div className="relative flex h-64 sm:h-80 flex-col justify-between bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 p-6 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold text-white">
                      {slide.label}
                    </span>
                    <img
                      src={slide.src}
                      alt="Dash Echo"
                      className="h-9 w-16 rounded-lg bg-white/95 object-contain p-1"
                      draggable={false}
                    />
                  </div>

                  <div className="my-auto">
                    <div className="mb-2.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300">
                      <slide.icon className="h-4 w-4" />
                    </div>
                    <h2 className="text-base sm:text-xl font-bold leading-snug text-white">
                      {slide.title}
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {slide.caption}
                    </p>
                  </div>

                  <p className="text-[10px] text-slate-400">
                    Concept prototype · simulated data
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Prev / Next Arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-sm border border-slate-200 hover:bg-white transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-sm border border-slate-200 hover:bg-white transition-colors"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Thumbnail + Dot Bar */}
      <div className="mt-3 flex items-center justify-center gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}: ${s.label}`}
            aria-selected={i === index}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === index ? 'w-6 bg-teal-700' : 'w-2 bg-slate-300 hover:bg-slate-400'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

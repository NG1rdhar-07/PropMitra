import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, MessageSquare, Mic, Volume2 } from 'lucide-react'

const SLIDES = [
  {
    id: 'echo-hero',
    thumbSrc: '/assets/dash-echo-angle.png',
    thumbLabel: 'Echo',
    render: () => (
      <div className="flex h-[232px] w-full items-center justify-center bg-[#F5F5F7] px-6 py-4">
        <img
          src="/assets/dash-echo-angle.png"
          alt="Dash Echo Smart Glasses"
          className="max-h-[188px] w-auto object-contain"
          draggable={false}
        />
      </div>
    ),
  },
  {
    id: 'capture-slide',
    thumbSrc: '/assets/dash-echo-front.png',
    thumbLabel: 'Capture',
    render: () => (
      <div className="flex h-[232px] w-full flex-col justify-between bg-[#F5F5F7] p-5">
        <div className="flex items-center gap-2.5 self-start rounded-2xl bg-neutral-950 px-4 py-2.5 text-white">
          <Mic className="h-4 w-4 shrink-0 text-amber-400" />
          <p className="text-sm font-medium leading-snug">
            &ldquo;Hey Echo, add this property to my portfolio.&rdquo;
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-3.5">
          <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded-xl bg-[#F5F5F7] text-sm font-semibold text-neutral-600">
            Sample
          </div>
          <div className="min-w-0">
            <p className="text-base font-bold text-neutral-950 truncate">Sunview Enclave</p>
            <p className="text-sm text-neutral-600">3 BHK · ₹84 lakh · Covered</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'portfolio-slide',
    thumbSrc: '/assets/dash-echo-side.png',
    thumbLabel: 'Portfolio',
    render: () => (
      <div className="flex h-[232px] w-full flex-col justify-center gap-2.5 bg-[#F5F5F7] p-5">
        <p className="text-sm font-semibold text-neutral-500">Phone Portfolio (Sample)</p>
        {[
          { name: 'Palm Residency, Tower B', meta: '₹92 lakh · ₹3,200/mo' },
          { name: 'Lakeview Heights', meta: '₹88 lakh · ₹2,600/mo' },
          { name: 'Cedar Grove', meta: '₹96 lakh · Not recorded' },
        ].map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-2 rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5"
          >
            <span className="text-sm font-semibold text-neutral-950 truncate">{item.name}</span>
            <span className="text-sm text-neutral-600 shrink-0">{item.meta}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'recall-slide',
    thumbSrc: '/assets/dash-echo-back.png',
    thumbLabel: 'Recall',
    render: () => (
      <div className="flex h-[232px] w-full flex-col justify-center gap-3 bg-neutral-950 p-5 text-white">
        <div className="flex items-start gap-2.5 rounded-2xl bg-white/10 px-4 py-3">
          <Mic className="h-4 w-4 shrink-0 text-amber-400 mt-1" />
          <p className="text-sm font-medium leading-snug">
            &ldquo;What was the maintenance at Palm Residency?&rdquo;
          </p>
        </div>
        <div className="flex items-start gap-2.5 rounded-2xl bg-teal-900/60 border border-teal-700/60 px-4 py-3">
          <Volume2 className="h-4 w-4 shrink-0 text-teal-300 mt-1" />
          <p className="text-sm font-semibold leading-snug text-teal-100">
            &ldquo;₹3,200 per month, recorded during your first visit.&rdquo;
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'match-slide',
    thumbSrc: null,
    thumbLabel: 'Match',
    render: () => (
      <div className="flex h-[232px] w-full flex-col justify-center gap-3 bg-[#F5F5F7] p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-neutral-700">Buyer: Priya (3 BHK)</span>
          <span className="rounded-full bg-teal-700 px-3 py-0.5 text-sm font-semibold text-white">
            Strong match
          </span>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4 space-y-1.5">
          <p className="text-base font-bold text-neutral-950">Palm Residency, Tower B</p>
          <p className="flex items-center gap-2 text-sm text-neutral-700">
            <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0" />
            ₹92L in budget · Covered parking · Good light
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'whatsapp-slide',
    thumbSrc: null,
    thumbLabel: 'Follow-up',
    render: () => (
      <div className="flex h-[232px] w-full flex-col justify-center gap-3 bg-[#F5F5F7] p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-neutral-700">
          <MessageSquare className="h-4 w-4 text-teal-700" />
          <span>Editable WhatsApp Draft</span>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4 space-y-1.5">
          <p className="text-sm text-neutral-800 leading-snug">
            Hi Priya, top 3 BHK picks: Palm Residency (₹92L, ₹3,200/mo), Cedar Grove (₹96L)...
          </p>
          <span className="inline-block rounded-full bg-neutral-950 px-3.5 py-1 text-sm font-semibold text-white">
            Send (simulated)
          </span>
        </div>
      </div>
    ),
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
        className="flex w-full overflow-x-auto snap-x snap-mandatory no-scrollbar rounded-[24px] border border-neutral-200 bg-[#F5F5F7]"
        aria-roledescription="carousel"
        aria-label="PropMitra and Dash Echo showcase"
      >
        {SLIDES.map((slide) => (
          <div key={slide.id} className="w-full shrink-0 snap-center">
            {slide.render()}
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
              aria-label={`Slide ${idx + 1}: ${slide.thumbLabel}`}
              aria-selected={isActive}
              className={`shrink-0 h-12 min-w-[60px] rounded-xl overflow-hidden border transition-all flex items-center justify-center px-2 ${
                isActive
                  ? 'border-neutral-950 ring-2 ring-neutral-950 bg-white'
                  : 'border-neutral-200 bg-[#F5F5F7] opacity-75 hover:opacity-100'
              }`}
            >
              {slide.thumbSrc ? (
                <img
                  src={slide.thumbSrc}
                  alt={slide.thumbLabel}
                  className="h-9 w-12 object-contain"
                  draggable={false}
                />
              ) : (
                <span className="text-sm font-semibold text-neutral-800">{slide.thumbLabel}</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

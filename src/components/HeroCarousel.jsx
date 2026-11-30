import { useState } from 'react'
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Columns3,
  Eye,
  MessageSquare,
  Mic,
  Volume2,
} from 'lucide-react'

const SLIDES = [
  {
    id: 'echo-official',
    type: 'official-image',
    badge: 'Official Dash Echo Hardware',
    caption: 'Noise-canceling mics · Single-snapshot camera · Open-ear speakers',
  },
  {
    id: 'why-glasses',
    type: 'custom',
    badge: 'Why Glasses, Not a Phone',
    title: 'Keep your eyes on the buyer, not your screen.',
    subtitle:
      'Your hands are busy opening doors and pointing out rooms. Recall details mid-conversation without pulling out your phone.',
    icon: Eye,
    accent: 'from-slate-900 to-teal-950',
    pill: 'Hands-free site visits',
  },
  {
    id: 'voice-recall',
    type: 'custom',
    badge: 'Voice-First Recall',
    title: '“Hey Echo, what was the maintenance at Palm Residency?”',
    subtitle: 'Echo (open-ear): “₹3,200 per month, recorded during your first visit.”',
    icon: Volume2,
    accent: 'from-teal-900 to-slate-900',
    pill: 'Instant spoken recall',
  },
  {
    id: 'snapshot-capture',
    type: 'custom',
    badge: 'Single-Snapshot Capture',
    title: '“Hey Echo, add this property to my portfolio.”',
    subtitle:
      'Captures one photo + spoken details into a clean property record on your phone. No live video, no AR overlay.',
    icon: Camera,
    accent: 'from-slate-900 to-amber-950',
    pill: 'Permission-first capture',
  },
  {
    id: 'buyer-matching',
    type: 'custom',
    badge: 'Buyer Matching',
    title: 'Ranked matches for Priya in seconds.',
    subtitle:
      'Compares 3 BHK Jaipur options against ₹75L–₹1Cr budget, covered parking & notes—clearly flagging “Not recorded” gaps.',
    icon: Columns3,
    accent: 'from-emerald-950 to-slate-900',
    pill: 'Transparent match reasons',
  },
  {
    id: 'whatsapp-followup',
    type: 'custom',
    badge: 'Follow-Up Ready',
    title: 'Editable WhatsApp summary after every visit.',
    subtitle:
      'Review side-by-side comparisons on your phone and send a clear follow-up draft in one tap.',
    icon: MessageSquare,
    accent: 'from-slate-900 to-teal-900',
    pill: 'Complements your CRM',
  },
]

export function HeroCarousel() {
  const [index, setIndex] = useState(0)

  function prev() {
    setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)
  }

  function next() {
    setIndex((i) => (i + 1) % SLIDES.length)
  }

  const slide = SLIDES[index]

  return (
    <div className="relative">
      {/* Slide Frame */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {slide.type === 'official-image' ? (
          <div className="relative flex h-64 sm:h-72 flex-col items-center justify-center bg-gradient-to-b from-slate-50 to-white p-5">
            <span className="absolute top-3.5 left-3.5 rounded-full bg-slate-900/90 px-2.5 py-1 text-[10px] font-semibold text-white">
              {slide.badge}
            </span>
            <img
              src="/assets/dash-echo.png"
              alt="Dash Echo Smart Glasses"
              className="max-h-44 w-auto object-contain"
            />
            <p className="mt-2 text-center text-[11px] font-medium text-slate-600">
              {slide.caption}
            </p>
          </div>
        ) : (
          <div
            className={`relative flex h-64 sm:h-72 flex-col justify-between bg-gradient-to-br ${slide.accent} p-6 text-white`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white backdrop-blur-xs">
                {slide.badge}
              </span>
              <span className="rounded-full border border-white/20 px-2.5 py-0.5 text-[10px] text-slate-200">
                {slide.pill}
              </span>
            </div>

            <div className="my-auto py-2">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-teal-300">
                <slide.icon className="h-5 w-5" />
              </div>
              <h2 className="text-lg sm:text-xl font-bold leading-snug text-white">
                {slide.title}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                {slide.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-[10px] text-slate-300">
              <Mic className="h-3 w-3 text-amber-400" />
              <span>Concept prototype · simulated data</span>
            </div>
          </div>
        )}

        {/* Prev / Next Controls */}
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

      {/* Dots */}
      <div className="mt-3 flex items-center justify-center gap-1.5" role="tablist" aria-label="Carousel slides">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}: ${s.badge}`}
            aria-selected={i === index}
            className={`h-2 rounded-full transition-all ${
              i === index ? 'w-6 bg-teal-700' : 'w-2 bg-slate-300 hover:bg-slate-400'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

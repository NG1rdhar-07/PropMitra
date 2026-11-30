import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Camera,
  CheckCircle2,
  Columns3,
  Layers,
  MessageSquare,
  Mic,
  Search,
  Smartphone,
  Sparkles,
  Users,
  Volume2,
} from 'lucide-react'
import { HeroCarousel } from '../components/HeroCarousel'

const ECHO_FEATURES = [
  {
    id: 'mics',
    icon: Mic,
    label: 'Mics',
    detail: 'Dual noise-canceling mics capture your site-visit notes clearly.',
  },
  {
    id: 'camera',
    icon: Camera,
    label: 'Camera',
    detail: 'Single-shot camera snaps balcony, parking & room photos hands-free.',
  },
  {
    id: 'audio',
    icon: Volume2,
    label: 'Open-ear',
    detail: 'Open-ear speakers read back maintenance & prices near the buyer.',
  },
  {
    id: 'wake',
    icon: Sparkles,
    label: 'Hey Echo',
    detail: 'Say "Hey Echo, what was the maintenance at Palm Residency?" → ₹3,200/mo.',
  },
]

function ScrollReveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.14 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`transition-all duration-700 ${
        visible
          ? 'opacity-100 translate-y-0 blur-0'
          : 'opacity-0 translate-y-7 blur-[2px]'
      } ${className}`}
    >
      {children}
    </div>
  )
}

function TypewriterText({ text }) {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)
  const [charCount, setCharCount] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started || charCount >= text.length) return
    const timer = setTimeout(() => {
      setCharCount((c) => c + 1)
    }, 45)
    return () => clearTimeout(timer)
  }, [started, charCount, text])

  return (
    <p
      ref={ref}
      className="min-h-[76px] text-[28px] font-bold tracking-tight text-neutral-950 leading-tight"
    >
      <span>{text.slice(0, charCount)}</span>
      <span
        aria-hidden="true"
        className="typewriter-cursor inline-block ml-0.5 font-normal text-neutral-950"
      >
        |
      </span>
    </p>
  )
}

export function LandingPage({ onOpenBuyNow }) {
  const heroRef = useRef(null)
  const [showStickyBar, setShowStickyBar] = useState(false)
  const [selectedFeatureId, setSelectedFeatureId] = useState('mics')

  useEffect(() => {
    function onScroll() {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      setShowStickyBar(rect.bottom < 80)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const selectedFeature =
    ECHO_FEATURES.find((f) => f.id === selectedFeatureId) || ECHO_FEATURES[0]

  return (
    <div className="min-h-screen bg-white md:bg-[#F5F5F7] text-[#0A0A0A] overflow-x-hidden">
      <div className="mx-auto w-full md:max-w-[480px] min-h-screen bg-white md:shadow-sm overflow-x-hidden">
        {/* Minimal Sticky Header — Live demo button on top right */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-neutral-100 bg-white/95 px-5 backdrop-blur-md">
          <span className="text-base font-bold tracking-tight text-neutral-950">PropMitra</span>
          <Link
            to="/demo"
            className="inline-flex min-h-10 items-center rounded-full border border-neutral-300 px-4 text-sm font-semibold text-neutral-900 hover:bg-neutral-50 transition-colors"
          >
            Live demo
          </Link>
        </header>

        <main className="px-5 pb-28">
          {/* 1. First Screen */}
          <section ref={heroRef} className="pt-3 pb-7">
            <HeroCarousel />

            <div className="mt-3.5 space-y-2.5">
              <p className="text-sm font-medium text-neutral-500">PropMitra × Dash Echo</p>

              <div className="flex items-baseline justify-between gap-2">
                <h1 className="text-[34px] font-bold tracking-tight text-neutral-950 leading-none">
                  PropMitra
                </h1>
                <p className="text-xl font-bold text-neutral-950 shrink-0">From ₹14,999</p>
              </div>

              {/* Interactive Hardware Feature Icons (moved out of carousel images) */}
              <div className="pt-1 space-y-2">
                <div className="grid grid-cols-4 gap-2">
                  {ECHO_FEATURES.map((feat) => {
                    const Icon = feat.icon
                    const active = feat.id === selectedFeatureId
                    return (
                      <button
                        key={feat.id}
                        type="button"
                        onClick={() => setSelectedFeatureId(feat.id)}
                        className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-2xl border px-1.5 py-2 text-sm font-medium transition-all ${
                          active
                            ? 'border-neutral-950 bg-neutral-950 text-white'
                            : 'border-neutral-200 bg-[#F5F5F7] text-neutral-800 hover:bg-neutral-200/70'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="truncate max-w-full">{feat.label}</span>
                      </button>
                    )
                  })}
                </div>
                <p className="text-sm text-neutral-600 leading-snug min-h-[40px] transition-opacity duration-300">
                  {selectedFeature.detail}
                </p>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={onOpenBuyNow}
                  className="flex min-h-12 w-full items-center justify-center rounded-full bg-neutral-950 px-6 text-base font-semibold text-white hover:bg-neutral-800 active:scale-[0.98] transition-all"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </section>

          {/* 2. Typewriter Animation on Scroll */}
          <section className="py-10 border-t border-neutral-100">
            <TypewriterText text="Capture every property. Find the right home for every buyer." />
          </section>

          {/* 3. Problem */}
          <section className="py-8 border-t border-neutral-100">
            <ScrollReveal>
              <h2 className="text-[26px] font-bold tracking-tight text-neutral-950 leading-tight">
                Brokers visit 5 homes a day, and forget key details.
              </h2>
            </ScrollReveal>

            <div className="mt-4 flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar">
              {[
                { icon: Layers, text: 'Price, maintenance & parking get mixed up' },
                { icon: MessageSquare, text: 'Photos & notes stay buried in WhatsApp' },
                { icon: Smartphone, text: 'Checking your phone breaks buyer trust' },
              ].map(({ icon: Icon, text }, idx) => (
                <ScrollReveal key={text} delay={idx * 110} className="shrink-0 snap-start">
                  <div className="w-[220px] h-full rounded-[24px] bg-[#F5F5F7] p-5">
                    <Icon className="h-6 w-6 text-neutral-950 mb-3" />
                    <p className="text-base font-semibold text-neutral-950 leading-snug">{text}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>

          {/* 4. How It Works + Why Glasses */}
          <section className="py-8 border-t border-neutral-100">
            <ScrollReveal>
              <h2 className="text-[26px] font-bold tracking-tight text-neutral-950 leading-tight">
                How it works
              </h2>
            </ScrollReveal>

            <div className="mt-4 space-y-3">
              {[
                { icon: Camera, step: 'Capture', text: 'Snap photo and speak details' },
                { icon: Mic, step: 'Recall', text: 'Ask Echo mid-conversation' },
                { icon: Users, step: 'Match', text: 'Compare and draft WhatsApp' },
              ].map(({ icon: Icon, step, text }, idx) => (
                <ScrollReveal key={step} delay={idx * 110}>
                  <div className="flex items-center gap-4 rounded-[24px] bg-[#F5F5F7] p-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-neutral-950">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-base font-bold text-neutral-950">{step}</p>
                      <p className="text-sm text-neutral-600">{text}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={150}>
              <p className="mt-6 text-[22px] font-bold tracking-tight text-neutral-950 leading-snug">
                Hands stay busy. Eyes stay on the buyer.
              </p>
            </ScrollReveal>
          </section>

          {/* 5. Benefits (2x2 grid) */}
          <section className="py-8 border-t border-neutral-100">
            <ScrollReveal>
              <h2 className="text-[26px] font-bold tracking-tight text-neutral-950 leading-tight">
                Why brokers use it
              </h2>
            </ScrollReveal>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { icon: Mic, text: 'Instant hands-free recall' },
                { icon: Search, text: 'Missing info marked clearly' },
                { icon: Columns3, text: 'Side-by-side buyer match' },
                { icon: CheckCircle2, text: 'Works with your CRM' },
              ].map(({ icon: Icon, text }, idx) => (
                <ScrollReveal key={text} delay={idx * 90}>
                  <div className="h-full rounded-[24px] bg-[#F5F5F7] p-4">
                    <Icon className="h-5 w-5 text-neutral-950 mb-2.5" />
                    <p className="text-sm font-semibold text-neutral-950 leading-snug">{text}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>

          {/* 6. Final CTA */}
          <section className="py-8 border-t border-neutral-100 text-center space-y-3">
            <ScrollReveal>
              <h2 className="text-[26px] font-bold tracking-tight text-neutral-950">
                Reserve early access
              </h2>
              <button
                type="button"
                onClick={onOpenBuyNow}
                className="mt-3 flex min-h-12 w-full items-center justify-center rounded-full bg-neutral-950 px-6 text-base font-semibold text-white hover:bg-neutral-800 active:scale-[0.98] transition-all"
              >
                Buy Now
              </button>
              <p className="mt-2.5 text-sm text-neutral-500">
                Simulated early-access flow, no payment collected.
              </p>
            </ScrollReveal>
          </section>

          {/* Footer */}
          <footer className="pt-4 border-t border-neutral-100 text-center text-sm text-neutral-500">
            Concept prototype, simulated data · Official Dash Echo image from Dash Glasses
          </footer>
        </main>
      </div>

      {/* Thin Sticky Bottom Bar after scrolling past first screen */}
      <div
        className={`fixed bottom-0 inset-x-0 z-40 border-t border-neutral-200 bg-white/95 backdrop-blur-md transition-all duration-300 ${
          showStickyBar
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="mx-auto flex w-full md:max-w-[480px] items-center justify-between gap-3 px-5 py-3">
          <div>
            <p className="text-base font-bold text-neutral-950 leading-tight">From ₹14,999</p>
            <p className="text-sm text-neutral-500 leading-tight">Simulated · No payment</p>
          </div>
          <button
            type="button"
            onClick={onOpenBuyNow}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-neutral-950 px-6 text-base font-semibold text-white hover:bg-neutral-800 active:scale-[0.98] transition-all"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  )
}

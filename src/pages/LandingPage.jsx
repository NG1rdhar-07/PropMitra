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
  Users,
} from 'lucide-react'
import { HeroCarousel } from '../components/HeroCarousel'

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
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-500 ease-out ${
        visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-5 scale-[0.98]'
      } ${className}`}
    >
      {children}
    </div>
  )
}

function WordByWordReveal({ text }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const words = text.split(' ')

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
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <p ref={ref} className="text-[28px] font-bold tracking-tight text-neutral-950 leading-tight">
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          style={{ transitionDelay: `${idx * 75}ms` }}
          className={`inline-block mr-[0.28em] transition-all duration-400 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          {word}
        </span>
      ))}
    </p>
  )
}

export function LandingPage({ onOpenBuyNow }) {
  const heroRef = useRef(null)
  const [showStickyBar, setShowStickyBar] = useState(false)

  useEffect(() => {
    function onScroll() {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      setShowStickyBar(rect.bottom < 80)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen bg-white md:bg-[#F5F5F7] text-[#0A0A0A] overflow-x-hidden">
      <div className="mx-auto w-full md:max-w-[480px] min-h-screen bg-white md:shadow-sm overflow-x-hidden">
        {/* Minimal Sticky Header — Live demo button on top right */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-neutral-100 bg-white/95 px-5 backdrop-blur-md">
          <span className="text-base font-bold tracking-tight text-neutral-950">PropMitra</span>
          <Link
            to="/demo"
            className="inline-flex min-h-10 items-center rounded-full border border-neutral-300 px-4 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
          >
            Live demo
          </Link>
        </header>

        <main className="px-5 pb-28">
          {/* 1. First Screen (Carousel + Thumbnails + Brand + Title + Price + Buy Now) */}
          <section ref={heroRef} className="pt-3 pb-8">
            <HeroCarousel />

            <div className="mt-4 space-y-2.5">
              <p className="text-sm font-medium text-neutral-500">PropMitra × Dash Echo</p>

              <h1 className="text-[34px] font-bold tracking-tight text-neutral-950 leading-none">
                PropMitra
              </h1>

              <p className="text-xl font-bold text-neutral-950">From ₹14,999</p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenBuyNow}
                  className="flex min-h-12 w-full items-center justify-center rounded-full bg-neutral-950 px-6 text-base font-semibold text-white hover:bg-neutral-800 active:scale-[0.99] transition-all"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </section>

          {/* 2. Word-by-Word Scroll Reveal */}
          <section className="py-10 border-t border-neutral-100">
            <WordByWordReveal text="Capture every property. Find the right home for every buyer." />
          </section>

          {/* 3. Problem (Clear, scroll-animated cards) */}
          <section className="py-8 border-t border-neutral-100">
            <ScrollReveal>
              <h2 className="text-[26px] font-bold tracking-tight text-neutral-950 leading-tight">
                Brokers visit 5 homes a day—and forget key details.
              </h2>
            </ScrollReveal>

            <div className="mt-4 flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar">
              {[
                { icon: Layers, text: 'Price, maintenance & parking get mixed up' },
                { icon: MessageSquare, text: 'Photos & notes stay buried in WhatsApp' },
                { icon: Smartphone, text: 'Checking your phone breaks buyer trust' },
              ].map(({ icon: Icon, text }, idx) => (
                <ScrollReveal key={text} delay={idx * 90} className="shrink-0 snap-start">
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
                <ScrollReveal key={step} delay={idx * 90}>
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

            <ScrollReveal delay={120}>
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
                <ScrollReveal key={text} delay={idx * 75}>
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
                className="mt-3 flex min-h-12 w-full items-center justify-center rounded-full bg-neutral-950 px-6 text-base font-semibold text-white hover:bg-neutral-800 transition-colors"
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
      {showStickyBar && (
        <div className="fixed bottom-0 inset-x-0 z-40 border-t border-neutral-200 bg-white/95 backdrop-blur-md">
          <div className="mx-auto flex w-full md:max-w-[480px] items-center justify-between gap-3 px-5 py-3">
            <div>
              <p className="text-base font-bold text-neutral-950 leading-tight">From ₹14,999</p>
              <p className="text-sm text-neutral-500 leading-tight">Simulated · No payment</p>
            </div>
            <button
              type="button"
              onClick={onOpenBuyNow}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-neutral-950 px-6 text-base font-semibold text-white hover:bg-neutral-800"
            >
              Buy Now
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

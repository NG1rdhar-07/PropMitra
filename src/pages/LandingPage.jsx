import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Camera,
  CheckCircle2,
  ChevronDown,
  Columns3,
  ExternalLink,
  Layers,
  MessageSquare,
  Mic,
  Search,
  Smartphone,
  Users,
  Volume2,
} from 'lucide-react'
import { HeroCarousel } from '../components/HeroCarousel'

export function LandingPage({ onOpenBuyNow }) {
  const heroRef = useRef(null)
  const [showStickyBar, setShowStickyBar] = useState(false)
  const [goodToKnowOpen, setGoodToKnowOpen] = useState(false)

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
    <div className="min-h-screen bg-white md:bg-[#F5F5F7] text-[#0A0A0A]">
      <div className="mx-auto w-full md:max-w-[480px] min-h-screen bg-white md:shadow-sm">
        {/* Minimal Sticky Header */}
        <header className="sticky top-0 z-30 flex h-13 items-center justify-between border-b border-neutral-100 bg-white/95 px-5 backdrop-blur-md">
          <span className="text-base font-bold tracking-tight text-neutral-950">PropMitra</span>
          <Link
            to="/demo"
            className="inline-flex min-h-10 items-center rounded-full border border-neutral-300 px-4 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
          >
            Live demo
          </Link>
        </header>

        <main className="px-5 pb-28">
          {/* 1. First Screen (Dash Echo PDP structure, fits 390x844) */}
          <section ref={heroRef} className="pt-3 pb-8">
            <HeroCarousel />

            <div className="mt-3 space-y-2">
              <p className="text-sm font-medium text-neutral-500">PropMitra × Dash Echo</p>

              <h1 className="text-[32px] font-bold tracking-tight text-neutral-950 leading-none">
                PropMitra
              </h1>

              <div>
                <p className="text-xl font-bold text-neutral-950">From ₹14,999</p>
                <p className="text-sm text-neutral-500">
                  Placeholder price for this concept, not validated
                </p>
              </div>

              <p className="text-base text-neutral-800 leading-snug pt-0.5">
                Capture every property. Find the right home for every buyer.
              </p>

              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenBuyNow}
                  className="flex min-h-12 w-full items-center justify-center rounded-full bg-neutral-950 px-6 text-base font-semibold text-white hover:bg-neutral-800 active:scale-[0.99] transition-all"
                >
                  Buy Now
                </button>
                <Link
                  to="/demo"
                  className="flex min-h-12 w-full items-center justify-center rounded-full border-2 border-neutral-950 bg-white px-6 text-base font-semibold text-neutral-950 hover:bg-neutral-50 transition-colors"
                >
                  Try live demo
                </Link>
              </div>
            </div>
          </section>

          {/* 2. Problem (Horizontally scrolling cards, <= 6 words each) */}
          <section className="py-8 border-t border-neutral-100">
            <h2 className="text-[26px] font-bold tracking-tight text-neutral-950 leading-tight">
              Too many visits. Lost details.
            </h2>

            <div className="mt-4 -mx-5 px-5 flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar">
              {[
                { icon: Layers, text: '4–5 site visits daily' },
                { icon: MessageSquare, text: 'Details buried in WhatsApp' },
                { icon: Smartphone, text: 'Phone checks break buyer trust' },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="w-[210px] shrink-0 snap-start rounded-[24px] bg-[#F5F5F7] p-5"
                >
                  <Icon className="h-6 w-6 text-neutral-950 mb-3" />
                  <p className="text-base font-semibold text-neutral-950 leading-snug">{text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. How It Works (3 steps, icon + <= 5 words) + Why Glasses */}
          <section className="py-8 border-t border-neutral-100">
            <h2 className="text-[26px] font-bold tracking-tight text-neutral-950 leading-tight">
              How it works
            </h2>

            <div className="mt-4 space-y-3">
              {[
                { icon: Camera, step: 'Capture', text: 'Snap photo and speak details' },
                { icon: Mic, step: 'Recall', text: 'Ask Echo mid-conversation' },
                { icon: Users, step: 'Match', text: 'Compare and draft WhatsApp' },
              ].map(({ icon: Icon, step, text }) => (
                <div
                  key={step}
                  className="flex items-center gap-4 rounded-[24px] bg-[#F5F5F7] p-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-neutral-950">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-base font-bold text-neutral-950">{step}</p>
                    <p className="text-sm text-neutral-600">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-[22px] font-bold tracking-tight text-neutral-950 leading-snug">
              Hands stay busy. Eyes stay on the buyer.
            </p>
          </section>

          {/* 4. Try the Demo (Large preview card, no phone frame) */}
          <section className="py-8 border-t border-neutral-100">
            <h2 className="text-[26px] font-bold tracking-tight text-neutral-950 leading-tight">
              Try the demo
            </h2>

            <div className="mt-4 rounded-[24px] bg-[#F5F5F7] p-5 space-y-4">
              <div className="rounded-2xl bg-neutral-950 p-4 text-white space-y-2.5">
                <div className="flex items-center gap-2 text-sm text-neutral-300">
                  <Mic className="h-4 w-4 text-amber-400 shrink-0" />
                  <span>&ldquo;What was maintenance at Palm Residency?&rdquo;</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold text-teal-300">
                  <Volume2 className="h-4 w-4 shrink-0" />
                  <span>&ldquo;₹3,200/month, first visit.&rdquo;</span>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl bg-white p-4">
                <div>
                  <p className="text-base font-bold text-neutral-950">Palm Residency, Tower B</p>
                  <p className="text-sm text-neutral-600">₹92 lakh · 3 BHK · Covered</p>
                </div>
                <span className="rounded-full bg-teal-700 px-3 py-1 text-sm font-semibold text-white shrink-0">
                  Strong match
                </span>
              </div>

              <Link
                to="/demo"
                className="flex min-h-12 w-full items-center justify-center rounded-full bg-neutral-950 px-6 text-base font-semibold text-white hover:bg-neutral-800 transition-colors"
              >
                Try live demo
              </Link>
            </div>
          </section>

          {/* 5. Benefits (2x2 grid, icon + 4-6 words) */}
          <section className="py-8 border-t border-neutral-100">
            <h2 className="text-[26px] font-bold tracking-tight text-neutral-950 leading-tight">
              Why brokers use it
            </h2>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { icon: Mic, text: 'Instant hands-free recall' },
                { icon: Search, text: 'Missing info marked clearly' },
                { icon: Columns3, text: 'Side-by-side buyer match' },
                { icon: CheckCircle2, text: 'Works with your CRM' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="rounded-[24px] bg-[#F5F5F7] p-4">
                  <Icon className="h-5 w-5 text-neutral-950 mb-2.5" />
                  <p className="text-sm font-semibold text-neutral-950 leading-snug">{text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 6. Research (3 compact cards + small hypotheses tag + 1-line competitors) */}
          <section className="py-8 border-t border-neutral-100">
            <h2 className="text-[26px] font-bold tracking-tight text-neutral-950 leading-tight">
              Market context
            </h2>

            <div className="mt-4 space-y-3">
              <div className="rounded-[24px] bg-[#F5F5F7] p-5">
                <p className="text-[28px] font-bold text-neutral-950 leading-none">16,000+</p>
                <p className="mt-2 text-sm text-neutral-700">
                  Site visits across 350+ projects; buyers visit up to 5 homes a day.
                </p>
                <a
                  href="https://economictimes.indiatimes.com/industry/services/property-/-cstruction/magicbricks-launches-site-visit-product/articleshow/115227087.cms"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-950 underline underline-offset-4"
                >
                  ET / Magicbricks · 12 Nov 2024
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="rounded-[24px] bg-[#F5F5F7] p-5">
                <p className="text-[28px] font-bold text-neutral-950 leading-none">71%</p>
                <p className="mt-2 text-sm text-neutral-700">
                  Say converting a serious lead takes 4+ follow-ups (44% say 8+).
                </p>
                <a
                  href="https://www.privyr.com/blog/privyr-2026-india-real-estate-survey/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-950 underline underline-offset-4"
                >
                  Privyr 2026 Survey · 29 Oct 2026
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="rounded-[24px] bg-[#F5F5F7] p-5">
                <p className="text-[28px] font-bold text-neutral-950 leading-none">CRM Fit</p>
                <p className="mt-2 text-sm text-neutral-700">
                  Adds hands-free recall alongside existing phone &amp; WhatsApp tools.
                </p>
                <p className="mt-2 text-sm text-neutral-600">
                  Competitors:{' '}
                  <a href="https://estavik.com/" target="_blank" rel="noreferrer" className="underline">
                    Estavik
                  </a>{' '}
                  ·{' '}
                  <a
                    href="https://akrealestatesolutions.co.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    AKRES
                  </a>{' '}
                  ·{' '}
                  <a href="https://realatic.com/" target="_blank" rel="noreferrer" className="underline">
                    Realatic
                  </a>
                </p>
              </div>
            </div>

            <div className="mt-3 rounded-2xl border border-neutral-200 px-4 py-3 text-sm text-neutral-700">
              Hypotheses to validate: hands-free adoption, willingness to pay
            </div>
          </section>

          {/* 7. Limitations (Collapsed accordion titled "Good to know") */}
          <section className="py-6 border-t border-neutral-100">
            <button
              type="button"
              onClick={() => setGoodToKnowOpen((v) => !v)}
              aria-expanded={goodToKnowOpen}
              className="flex min-h-12 w-full items-center justify-between rounded-[24px] bg-[#F5F5F7] px-5 py-4 text-left"
            >
              <span className="text-base font-bold text-neutral-950">Good to know</span>
              <ChevronDown
                className={`h-5 w-5 text-neutral-700 transition-transform ${
                  goodToKnowOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {goodToKnowOpen && (
              <ul className="mt-3 space-y-2.5 rounded-[24px] bg-[#F5F5F7] p-5 text-sm text-neutral-700">
                <li>• Indoor photos always require the owner&rsquo;s or seller&rsquo;s permission.</li>
                <li>• Does not verify legal ownership, valuation, exact dimensions, or defects.</li>
                <li>• Open-ear audio is not silent; detailed numbers appear on your phone.</li>
                <li>• No AR display, no on-glasses screen, and no live video streaming.</li>
              </ul>
            )}
          </section>

          {/* 8. Final CTA */}
          <section className="py-8 border-t border-neutral-100 text-center space-y-3">
            <h2 className="text-[26px] font-bold tracking-tight text-neutral-950">
              Reserve early access
            </h2>
            <button
              type="button"
              onClick={onOpenBuyNow}
              className="flex min-h-12 w-full items-center justify-center rounded-full bg-neutral-950 px-6 text-base font-semibold text-white hover:bg-neutral-800 transition-colors"
            >
              Buy Now
            </button>
            <p className="text-sm text-neutral-500">
              Simulated early-access flow, no payment collected.
            </p>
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
              <p className="text-sm text-neutral-500 leading-tight">Placeholder · No payment</p>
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

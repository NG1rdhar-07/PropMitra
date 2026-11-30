import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Eye,
  Mic,
  ShieldAlert,
  Sparkles,
  Users,
  Volume2,
} from 'lucide-react'
import { HeroCarousel } from '../components/HeroCarousel'
import { PhonePrototype } from '../components/PhonePrototype'
import { HONEST_LIMITATIONS } from '../data/sampleData'

const ECHO_SPECS = [
  { icon: Mic, label: 'Noise-canceling mics' },
  { icon: Camera, label: 'Single-shot camera' },
  { icon: Volume2, label: 'Open-ear audio' },
  { icon: Sparkles, label: '“Hey Echo” wake word' },
]

export function LandingPage({ onOpenBuyNow }) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900">
      {/* Clean Top Bar (No Buy Now button in top-right) */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#FAF9F6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-700 text-xs font-extrabold text-white">
              P
            </span>
            <span className="font-bold tracking-tight text-slate-900">PropMitra</span>
            <span className="hidden sm:inline-block rounded-full bg-amber-100 border border-amber-300 px-2 py-0.5 text-[10px] font-semibold text-amber-900">
              Concept prototype · simulated data
            </span>
          </div>

          <Link
            to="/demo"
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
          >
            Open /demo
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4">
        {/* 1. First Screen: Auto-Sliding Product Carousel + Heading + One-line Desc + Buy Now */}
        <section className="pt-5 pb-10 sm:pt-9 sm:pb-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <HeroCarousel />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                  PropMitra × Dash Echo
                </p>
                <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                  PropMitra
                </h1>
                <p className="mt-2 text-base text-slate-700 leading-snug">
                  Capture every property. Find the right home for every buyer.
                </p>
              </div>

              {/* Compact Icon Spec Strip */}
              <div className="grid grid-cols-2 gap-2">
                {ECHO_SPECS.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-medium text-slate-700"
                  >
                    <Icon className="h-3.5 w-3.5 text-teal-700 shrink-0" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              {/* Primary CTA right below product */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onOpenBuyNow}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-teal-700 px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-teal-800 active:scale-[0.99] transition-all"
                >
                  Buy Now
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#live-prototype"
                  className="inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  Try Live Prototype
                </a>
              </div>

              <p className="text-[11px] text-slate-500">
                Concept prototype · Simulated early access (no real payment).
              </p>
            </div>
          </div>
        </section>

        {/* 2. The Problem (Short, scannable points) */}
        <section className="py-8 border-t border-slate-200/80">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
            The Problem
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
            Too many visits. Scattered details.
          </h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-3 text-xs sm:text-sm text-slate-700">
            <li className="rounded-2xl border border-slate-200 bg-white p-4">
              <span className="font-bold text-slate-900 block mb-1">4–5 visits a day</span>
              Price, BHK, maintenance &amp; parking pile up fast.
            </li>
            <li className="rounded-2xl border border-slate-200 bg-white p-4">
              <span className="font-bold text-slate-900 block mb-1">Lost in chats &amp; photos</span>
              Details end up split across WhatsApp, notes &amp; memory.
            </li>
            <li className="rounded-2xl border border-slate-200 bg-white p-4">
              <span className="font-bold text-slate-900 block mb-1">Awkward phone checks</span>
              Scrolling mid-conversation breaks eye contact with buyers.
            </li>
          </ul>
        </section>

        {/* 3. How It Works + Why Glasses */}
        <section className="py-8 border-t border-slate-200/80">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
            How It Works
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
            Hands-free capture. Instant recall.
          </h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <Camera className="h-5 w-5 text-teal-700 mb-2" />
              <h3 className="text-sm font-bold text-slate-900">1. Capture</h3>
              <p className="mt-1 text-xs text-slate-600">
                Single snapshot + voice note saves a structured record.
              </p>
            </div>

            <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-4">
              <Mic className="h-5 w-5 text-teal-700 mb-2" />
              <h3 className="text-sm font-bold text-slate-900">2. Voice Recall</h3>
              <p className="mt-1 text-xs text-slate-700">
                Ask Echo for maintenance or price—hear it via open-ear audio.
              </p>
            </div>

            <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-4">
              <Users className="h-5 w-5 text-teal-700 mb-2" />
              <h3 className="text-sm font-bold text-slate-900">3. Buyer Match</h3>
              <p className="mt-1 text-xs text-slate-700">
                Compare matches on your phone &amp; send a WhatsApp draft.
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3 rounded-2xl bg-slate-900 p-4 text-white">
            <Eye className="h-5 w-5 text-amber-400 shrink-0" />
            <p className="text-xs sm:text-sm text-slate-200">
              <span className="font-bold text-white">Why glasses, not a phone?</span>{' '}
              Your hands are busy and your eyes stay on the buyer. Complements your existing CRM.
            </p>
          </div>
        </section>

        {/* 4. Live Interactive Prototype */}
        <section id="live-prototype" className="py-8 border-t border-slate-200/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Interactive Prototype
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
                Try PropMitra live
              </h2>
            </div>
            <Link
              to="/demo"
              className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              Open full-screen (/demo)
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <PhonePrototype />
        </section>

        {/* 5. Benefits (Concise) */}
        <section className="py-8 border-t border-slate-200/80">
          <h2 className="text-xl font-extrabold text-slate-900">Key Benefits</h2>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {[
              'Answer buyer questions without pulling out your phone',
              'Missing details stay marked “Not recorded”—never guessed',
              'Side-by-side property comparisons ready in seconds',
              'Editable WhatsApp follow-up after every site visit',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-medium text-slate-800"
              >
                <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Honest Limitations */}
        <section className="py-8 border-t border-slate-200/80">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
            <ShieldAlert className="h-4 w-4" />
            <span>Honest Limitations</span>
          </div>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {HONEST_LIMITATIONS.map((lim) => (
              <li
                key={lim}
                className="rounded-2xl border border-slate-200 bg-white p-3.5 text-xs text-slate-600 leading-relaxed"
              >
                {lim}
              </li>
            ))}
          </ul>
        </section>

        {/* 7. Final CTA */}
        <section className="py-10 border-t border-slate-200/80">
          <div className="rounded-3xl bg-teal-800 px-6 py-7 text-center text-white">
            <h2 className="text-2xl font-extrabold">Ready to try PropMitra?</h2>
            <p className="mt-1.5 text-xs text-teal-100">
              Simulated early access · No real payment · Nothing stored
            </p>
            <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={onOpenBuyNow}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-teal-900 hover:bg-teal-50 transition-colors"
              >
                Buy Now
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to="/demo"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl border border-teal-400/50 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
              >
                Open /demo
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 px-4 text-center text-[11px] text-slate-500">
        PropMitra · Concept prototype, simulated data · Official Dash Echo image from Dash Glasses
      </footer>
    </div>
  )
}

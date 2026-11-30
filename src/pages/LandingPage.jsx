import { Link } from 'react-router-dom'
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Camera,
  CheckCircle2,
  ExternalLink,
  Eye,
  HelpCircle,
  Layers,
  Mic,
  ShieldAlert,
  Sparkles,
  Users,
} from 'lucide-react'
import { HeroCarousel } from '../components/HeroCarousel'
import { PhonePrototype } from '../components/PhonePrototype'
import {
  HONEST_LIMITATIONS,
  HYPOTHESES_TO_VALIDATE,
  RESEARCH_SOURCES,
} from '../data/sampleData'

export function LandingPage({ onOpenBuyNow }) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900">
      {/* Sticky Top Bar */}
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

          <div className="flex items-center gap-2">
            <Link
              to="/demo"
              className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
            >
              Try Demo
            </Link>
            <button
              type="button"
              onClick={onOpenBuyNow}
              className="rounded-xl bg-teal-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 transition-colors"
            >
              Buy Now
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4">
        {/* 1. First Screen: Carousel + Heading + One-line Description + Buy Now */}
        <section className="pt-6 pb-10 sm:pt-10 sm:pb-14">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <HeroCarousel />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-[11px] font-semibold text-teal-800">
                <Sparkles className="h-3.5 w-3.5" />
                Built for Dash Echo Smart Glasses
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                PropMitra
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Capture every property. Find the right home for every buyer.
              </p>

              <p className="text-xs text-slate-500">
                A proposed hands-free property portfolio &amp; buyer-matching assistant for independent residential brokers in India.
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onOpenBuyNow}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-teal-700 px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-teal-800 transition-colors"
                >
                  Buy Now
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#live-prototype"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  Try Live Prototype
                </a>
              </div>

              <p className="text-[11px] text-slate-500">
                Concept prototype · Simulated early-access checkout (no real payment).
              </p>
            </div>
          </div>
        </section>

        {/* 2. Problem */}
        <section className="py-10 border-t border-slate-200/80">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
              The Problem
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
              Four site visits in a day. Details scattered everywhere.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Independent residential brokers visit multiple apartments a day—collecting price, BHK, monthly maintenance, parking type, buyer reactions, and photos. Later, when a buyer asks a quick question mid-conversation, those details are buried across phone galleries, WhatsApp chats, rough notes, and memory.
            </p>
          </div>
        </section>

        {/* 3. How It Works + Why Glasses, Not a Phone */}
        <section className="py-10 border-t border-slate-200/80">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
            How It Works
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
            Three connected capabilities, built around Dash Echo
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 mb-3">
                <Camera className="h-5 w-5" />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                1 · Setup
              </p>
              <h3 className="mt-1 text-base font-bold text-slate-900">Property Portfolio</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                Say &ldquo;Hey Echo, add this property to my portfolio.&rdquo; Captures single snapshots and spoken details into a structured record—marking unasked fields as &ldquo;Not recorded&rdquo;.
              </p>
            </div>

            <div className="rounded-2xl border border-teal-200 bg-teal-50/40 p-5 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white mb-3">
                <Mic className="h-5 w-5" />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
                2 · Hero Moment
              </p>
              <h3 className="mt-1 text-base font-bold text-slate-900">Voice-First Recall</h3>
              <p className="mt-1.5 text-xs text-slate-700 leading-relaxed">
                Ask &ldquo;What was the maintenance at Palm Residency?&rdquo; and hear &ldquo;₹3,200 per month, recorded during your first visit&rdquo; via open-ear audio.
              </p>
            </div>

            <div className="rounded-2xl border border-teal-200 bg-teal-50/40 p-5 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white mb-3">
                <Users className="h-5 w-5" />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
                3 · Hero Moment
              </p>
              <h3 className="mt-1 text-base font-bold text-slate-900">Buyer Matching</h3>
              <p className="mt-1.5 text-xs text-slate-700 leading-relaxed">
                Match saved properties against a buyer&rsquo;s requirements, inspect reasons and mismatches side-by-side on your phone, and edit a WhatsApp follow-up draft.
              </p>
            </div>
          </div>

          {/* Why Glasses, Not a Phone */}
          <div className="mt-6 rounded-3xl bg-slate-900 p-6 text-white">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-400">
                <Eye className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold">
                  Why smart glasses instead of just a phone app?
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  During a site visit, your hands are busy and your eyes should be on the buyer—not scrolling through a phone screen. Recalling a detail mid-conversation without pulling out your phone is the differentiator. PropMitra is designed to complement existing broker CRMs, not replace them.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Live Interactive Prototype */}
        <section id="live-prototype" className="py-10 border-t border-slate-200/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Interactive Prototype
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">
                Try the simulated Echo + Phone workflow
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Concept prototype, simulated data. Tap through Portfolio, Capture, Voice, and Match.
              </p>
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

        {/* 5. Benefits */}
        <section className="py-10 border-t border-slate-200/80">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
            Benefits for Independent Brokers
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900">
            Built for how residential site visits actually happen
          </h2>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              {
                title: 'Stay present with the buyer',
                desc: 'Answer maintenance or parking questions hands-free without breaking eye contact to dig through chats.',
              },
              {
                title: 'Honest records, never guessed',
                desc: 'Unasked details are flagged as “Not recorded” instead of filled in from memory.',
              },
              {
                title: 'Clear side-by-side comparisons',
                desc: 'See exact match reasons, mismatches, and missing data on your phone before sending a follow-up.',
              },
              {
                title: 'Complements your existing CRM',
                desc: 'Works alongside tools like Estavik, AKRES, or Realatic rather than forcing you to abandon them.',
              },
            ].map((b) => (
              <div
                key={b.title}
                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4"
              >
                <CheckCircle2 className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{b.title}</h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Research with Citations + Hypotheses */}
        <section className="py-10 border-t border-slate-200/80">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700">
            <BookOpen className="h-4 w-4" />
            <span>Research &amp; Market Context</span>
          </div>
          <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900">
            What industry data supports—and what remains to be tested
          </h2>

          <div className="mt-5 space-y-3">
            {RESEARCH_SOURCES.map((src) => (
              <div
                key={src.title}
                className="rounded-2xl border border-slate-200 bg-white p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">{src.title}</h3>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                    {src.date}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{src.summary}</p>
                {src.url && (
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 hover:underline"
                  >
                    View source
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                {src.links && (
                  <div className="mt-2 flex flex-wrap gap-3">
                    {src.links.map((l) => (
                      <a
                        key={l.label}
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 hover:underline"
                      >
                        {l.label}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Hypotheses to validate */}
          <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-950">
              <HelpCircle className="h-4 w-4 text-amber-700" />
              <span>Hypotheses to validate with broker interviews</span>
            </div>
            <p className="mt-1 text-[11px] text-amber-900">
              Industry data confirms multiple site visits and repeated follow-ups, but does not yet prove:
            </p>
            <ul className="mt-2 space-y-1">
              {HYPOTHESES_TO_VALIDATE.map((h) => (
                <li key={h} className="flex items-start gap-2 text-xs text-amber-950">
                  <AlertCircle className="h-3.5 w-3.5 text-amber-700 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7. Honest Limitations */}
        <section className="py-10 border-t border-slate-200/80">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
            <ShieldAlert className="h-4 w-4" />
            <span>Honest Limitations &amp; Hardware Scope</span>
          </div>
          <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900">
            What PropMitra &amp; Dash Echo do not do
          </h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {HONEST_LIMITATIONS.map((lim) => (
              <div
                key={lim}
                className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-700 leading-relaxed"
              >
                <Layers className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
                <span>{lim}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Final CTA */}
        <section className="py-12 border-t border-slate-200/80">
          <div className="rounded-3xl bg-teal-800 px-6 py-8 text-center text-white shadow-sm">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold">
              Concept prototype · Simulated early access
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold">
              Ready to test PropMitra on Dash Echo?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs sm:text-sm text-teal-100">
              Reserve a simulated early-access spot (no real payment, nothing stored) or explore the full phone-frame prototype.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={onOpenBuyNow}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-teal-900 hover:bg-teal-50 transition-colors"
              >
                Buy Now (Simulated)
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

      <footer className="border-t border-slate-200 bg-white py-6 px-4 text-center text-[11px] text-slate-500 space-y-1">
        <p className="font-medium text-slate-700">
          PropMitra · Concept prototype with simulated data · Built for the Dash Glasses AI GTM Engineer assignment
        </p>
        <p>
          Asset credits: Official Dash Echo product image from Dash Glasses; property visuals are bespoke SVG sample illustrations.
        </p>
      </footer>
    </div>
  )
}

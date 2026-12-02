import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
} from 'framer-motion'
import {
  Camera,
  CheckCircle2,
  Columns3,
  ExternalLink,
  Mic,
  Play,
  Search,
  Sparkles,
  Users,
  Volume2,
} from 'lucide-react'
import { HeroCarousel } from '../components/HeroCarousel'
import { ProblemStorySection } from '../components/ProblemStorySection'
import { InsightsMarquee } from '../components/InsightsMarquee'
import {
  DURATION,
  EASE_OUT,
  SPRING_INTERACTIVE,
  STAGGER,
  VIEWPORT_ONCE,
  fadeUpVariant,
  staggerContainerVariant,
  staggerItemVariant,
} from '../motion/tokens'

const ECHO_FEATURES = [
  { id: 'mics', icon: Mic, label: 'Noise-canceling mics' },
  { id: 'camera', icon: Camera, label: 'Single-shot camera' },
  { id: 'audio', icon: Volume2, label: 'Open-ear audio' },
  { id: 'wake', icon: Sparkles, label: '“Hey Echo” wake word' },
]

const ARUN_VIDEO_DRIVE_URL =
  'https://drive.google.com/file/d/1vdVhi_iwJcut3DFenY3jSMFh-aUq43vJ/view?usp=sharing'
const ARUN_VIDEO_EMBED_URL =
  'https://drive.google.com/file/d/1vdVhi_iwJcut3DFenY3jSMFh-aUq43vJ/preview'

function TypewriterText({ text }) {
  const ref = useRef(null)
  const prefersReduced = useReducedMotion()
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const [charCount, setCharCount] = useState(prefersReduced ? text.length : 0)

  useEffect(() => {
    if (prefersReduced) {
      setCharCount(text.length)
      return
    }
    if (!inView || charCount >= text.length) return
    const timer = setTimeout(() => {
      setCharCount((c) => c + 1)
    }, 45)
    return () => clearTimeout(timer)
  }, [inView, charCount, text, prefersReduced])

  const shownCount = prefersReduced ? text.length : charCount

  return (
    <p
      ref={ref}
      className="min-h-[76px] text-[28px] font-bold tracking-tight text-neutral-950 leading-tight"
    >
      <span>{text.slice(0, shownCount)}</span>
      <span
        aria-hidden="true"
        className="typewriter-cursor inline-block ml-1 w-[3px] h-[0.9em] align-middle rounded-full bg-neutral-950"
      />
    </p>
  )
}

function HowItWorksSection() {
  const containerRef = useRef(null)
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 65%'],
  })

  return (
    <section ref={containerRef} className="py-10 border-t border-neutral-100">
      <motion.h2
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="text-[26px] font-bold tracking-tight text-neutral-950 leading-tight"
      >
        How it works
      </motion.h2>

      <div className="relative mt-5 space-y-3">
        {/* Connecting line drawing down as user scrolls */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[39px] top-10 bottom-10 w-[2px] bg-neutral-200 overflow-hidden"
        >
          <motion.div
            style={{
              scaleY: prefersReduced ? 1 : scrollYProgress,
              transformOrigin: 'top',
            }}
            className="h-full w-full bg-neutral-950"
          />
        </div>

        {[
          { icon: Camera, step: 'Capture', text: 'Snap photo and speak details' },
          { icon: Mic, step: 'Recall', text: 'Ask Echo mid-conversation' },
          { icon: Users, step: 'Match', text: 'Compare and draft WhatsApp' },
        ].map(({ icon: Icon, step, text }, idx) => (
          <motion.div
            key={step}
            variants={fadeUpVariant}
            custom={idx * STAGGER}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="relative flex items-center gap-4 rounded-[24px] bg-[#F5F5F7] p-4"
          >
            <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-neutral-950 shadow-xs">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold text-neutral-950">{step}</p>
              <p className="text-sm text-neutral-600">{text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export function LandingPage({ onOpenBuyNow }) {
  const heroRef = useRef(null)
  const [showStickyBar, setShowStickyBar] = useState(false)
  const [playingArunVideo, setPlayingArunVideo] = useState(false)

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
            className="btn-sheen inline-flex min-h-10 items-center rounded-full border border-neutral-300 px-4 text-sm font-semibold text-neutral-900 hover:bg-neutral-50 active:scale-[0.98] transition-all"
          >
            Live demo
          </Link>
        </header>

        <main className="px-5 pb-28">
          {/* 1. First Screen — Staggered Entrance */}
          <section ref={heroRef} className="pt-3 pb-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.base, ease: EASE_OUT }}
            >
              <HeroCarousel />
            </motion.div>

            <motion.div
              variants={staggerContainerVariant}
              initial="hidden"
              animate="visible"
              className="mt-4 space-y-3"
            >
              <motion.div
                variants={staggerItemVariant}
                className="flex items-baseline justify-between gap-3"
              >
                <h1 className="text-[28px] font-bold tracking-tight text-neutral-950 leading-tight">
                  Echo Glasses
                </h1>
                <p className="text-base font-semibold text-neutral-600 shrink-0">
                  From ₹14,999
                </p>
              </motion.div>

              <motion.p
                variants={staggerItemVariant}
                className="text-base text-neutral-600 leading-snug"
              >
                Hands-free property recall and buyer matching built for brokers.
              </motion.p>

              {/* Four Clean Non-Clickable Feature Indicators */}
              <motion.ul
                variants={staggerItemVariant}
                className="grid grid-cols-2 gap-x-4 gap-y-2 pt-0.5"
                aria-label="Dash Echo hardware features"
              >
                {ECHO_FEATURES.map((feat) => {
                  const Icon = feat.icon
                  return (
                    <li
                      key={feat.id}
                      className="flex items-center gap-2 text-sm text-neutral-700"
                    >
                      <Icon className="h-4 w-4 text-neutral-950 shrink-0" />
                      <span>{feat.label}</span>
                    </li>
                  )
                })}
              </motion.ul>

              <motion.div variants={staggerItemVariant} className="pt-1">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING_INTERACTIVE}
                  onClick={onOpenBuyNow}
                  className="btn-sheen flex min-h-12 w-full items-center justify-center rounded-full bg-neutral-950 px-6 text-base font-semibold text-white hover:bg-neutral-800 transition-colors"
                >
                  Buy Now
                </motion.button>
              </motion.div>
            </motion.div>
          </section>

          {/* 2. Typewriter Animation on Scroll */}
          <section className="py-10 border-t border-neutral-100">
            <TypewriterText text="Capture every property. Find the right home for every buyer." />
          </section>

          {/* 3. Problem Scroll-Driven Story (Chapters 01 -> 04) */}
          <ProblemStorySection />

          {/* 4. How It Works (with Scroll-Drawn Line) */}
          <HowItWorksSection />

          {/* 4b. Constantly Moving Reddit / Survey User-Pain Marquee */}
          <InsightsMarquee />

          {/* 5. Benefits (2x2 grid with soft stagger & press feedback) */}
          <section className="py-8 border-t border-neutral-100">
            {/* Meet Arun — Clickable Reel Card (inline Drive preview + direct Drive link) */}
            <motion.figure
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="mb-6 overflow-hidden rounded-[24px] border border-neutral-200 bg-[#F5F5F7]"
            >
              {playingArunVideo ? (
                <div className="relative aspect-[4/3] w-full bg-neutral-950">
                  <iframe
                    src={ARUN_VIDEO_EMBED_URL}
                    title="Meet Arun — Property dealer reel"
                    allow="autoplay; encrypted-media; fullscreen"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayingArunVideo(true)}
                  aria-label="Play Meet Arun video"
                  className="group relative block w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                >
                  <img
                    src="/assets/arun-reference.jpg"
                    alt="Meet Arun — Property dealer reel"
                    className="block aspect-[4/3] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent"
                  />
                  <span className="pointer-events-none absolute bottom-3 left-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 text-sm font-semibold text-neutral-950 shadow-md backdrop-blur-xs transition-transform group-hover:scale-[1.03]">
                    <Play className="h-4 w-4 fill-neutral-950 text-neutral-950" />
                    Play reel
                  </span>
                </button>
              )}

              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-sm">
                <a
                  href={ARUN_VIDEO_DRIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-neutral-950 underline decoration-neutral-300 underline-offset-4 hover:text-neutral-700"
                >
                  Meet Arun
                  <ExternalLink className="h-4 w-4 text-neutral-600" />
                </a>
                {playingArunVideo ? (
                  <button
                    type="button"
                    onClick={() => setPlayingArunVideo(false)}
                    className="min-h-10 rounded-full px-3 text-sm font-medium text-neutral-600 hover:bg-neutral-200/70 hover:text-neutral-950"
                  >
                    Show cover
                  </button>
                ) : (
                  <a
                    href={ARUN_VIDEO_DRIVE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center text-sm font-medium text-neutral-600 hover:text-neutral-950"
                  >
                    Watch on Google Drive
                  </a>
                )}
              </figcaption>
            </motion.figure>

            <motion.h2
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="text-[26px] font-bold tracking-tight text-neutral-950 leading-tight"
            >
              Why brokers use it
            </motion.h2>

            <motion.div
              variants={staggerContainerVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="mt-4 grid grid-cols-2 gap-3"
            >
              {[
                { icon: Mic, text: 'Instant hands-free recall' },
                { icon: Search, text: 'Missing info marked clearly' },
                { icon: Columns3, text: 'Side-by-side buyer match' },
                { icon: CheckCircle2, text: 'Works with your CRM' },
              ].map(({ icon: Icon, text }) => (
                <motion.div
                  key={text}
                  variants={staggerItemVariant}
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING_INTERACTIVE}
                  className="h-full rounded-[24px] bg-[#F5F5F7] p-4"
                >
                  <Icon className="h-5 w-5 text-neutral-950 mb-2.5" />
                  <p className="text-sm font-semibold text-neutral-950 leading-snug">{text}</p>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* 6. Final CTA */}
          <section className="py-8 border-t border-neutral-100 text-center space-y-3">
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                transition={SPRING_INTERACTIVE}
                onClick={onOpenBuyNow}
                className="btn-sheen flex min-h-12 w-full items-center justify-center rounded-full bg-neutral-950 px-6 text-base font-semibold text-white hover:bg-neutral-800 transition-colors"
              >
                Buy Now
              </motion.button>
              <p className="mt-2.5 text-sm text-neutral-500">
                Simulated early-access flow, no payment collected.
              </p>
            </motion.div>
          </section>
        </main>
      </div>

      {/* Thin Sticky Bottom Bar — Springs Up After Scrolling Past First Screen */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={SPRING_INTERACTIVE}
            className="fixed bottom-0 inset-x-0 z-40 border-t border-neutral-200 bg-white/95 backdrop-blur-md"
          >
            <div className="mx-auto flex w-full md:max-w-[480px] items-center justify-between gap-3 px-5 py-3">
              <div>
                <p className="text-base font-bold text-neutral-950 leading-tight">From ₹14,999</p>
                <p className="text-sm text-neutral-500 leading-tight">Simulated · No payment</p>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                transition={SPRING_INTERACTIVE}
                onClick={onOpenBuyNow}
                className="btn-sheen inline-flex min-h-12 items-center justify-center rounded-full bg-neutral-950 px-6 text-base font-semibold text-white hover:bg-neutral-800 transition-colors"
              >
                Buy Now
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

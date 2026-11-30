import { useRef } from 'react'
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { Building2, Camera, ChevronDown, MessageSquare } from 'lucide-react'
import { DURATION, EASE_OUT, STAGGER, VIEWPORT_ONCE, useCountUp } from '../motion/tokens'

const SCATTERED_FRAGMENTS = [
  { id: 'price', text: '₹92L', top: '12%', left: '6%', rotate: -7, speed: -26 },
  { id: 'bhk', text: '3 BHK', top: '18%', right: '8%', rotate: 6, speed: 24 },
  { id: 'maint', text: '₹3,200/mo', top: '54%', left: '5%', rotate: 5, speed: -18 },
  { id: 'parking', text: 'Covered', bottom: '16%', right: '7%', rotate: -5, speed: 22 },
  { id: 'photo', icon: Camera, top: '70%', left: '16%', rotate: -8, speed: 18 },
  { id: 'chat', icon: MessageSquare, top: '34%', right: '14%', rotate: 8, speed: -22 },
]

function FragmentItem({ frag, scrollYProgress, prefersReduced }) {
  const y = useTransform(scrollYProgress, [0, 0.55, 0.9], [frag.speed, 0, -frag.speed * 0.4])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.65, 0.9], [0.06, 0.24, 0.22, 0.05])
  const rotate = useTransform(scrollYProgress, [0, 0.7], [frag.rotate, 0])

  const Icon = frag.icon

  return (
    <motion.div
      aria-hidden="true"
      style={{
        top: frag.top,
        bottom: frag.bottom,
        left: frag.left,
        right: frag.right,
        y: prefersReduced ? 0 : y,
        rotate: prefersReduced ? frag.rotate : rotate,
        opacity: prefersReduced ? 0.16 : opacity,
      }}
      className="pointer-events-none absolute select-none rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-xs"
    >
      {Icon ? <Icon className="h-4 w-4 text-white/80" /> : <span>{frag.text}</span>}
    </motion.div>
  )
}

export function ProblemStorySection() {
  const prefersReduced = useReducedMotion()

  // Chapter 01 refs & count-up
  const ch1Ref = useRef(null)
  const ch1InView = useInView(ch1Ref, VIEWPORT_ONCE)
  const visitMin = useCountUp(4, ch1InView, 650, 1)
  const visitMax = useCountUp(5, ch1InView, 750, 1)

  // Chapter 02 refs & count-up
  const ch2Ref = useRef(null)
  const ch2InView = useInView(ch2Ref, VIEWPORT_ONCE)
  const pct = useCountUp(71, ch2InView, 800, 1)

  // Chapters 03 -> 04 scroll-driven transition
  const pivotRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: pivotRef,
    offset: ['start 85%', 'end 65%'],
  })

  const darkBackdropOpacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.56, 0.82],
    [0.15, 1, 1, 0.08]
  )

  const ch4Ref = useRef(null)
  const ch4InView = useInView(ch4Ref, { once: true, amount: 0.3 })

  return (
    <section className="py-12 border-t border-neutral-100 space-y-16">
      {/* 01 · THE REALITY */}
      <div ref={ch1Ref} className="space-y-4">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={ch1InView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: DURATION.base, ease: EASE_OUT }}
          className="text-sm font-semibold tracking-widest uppercase text-neutral-500"
        >
          01 · THE REALITY
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={ch1InView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: DURATION.base, delay: STAGGER, ease: EASE_OUT }}
          className="text-[30px] font-extrabold tracking-tight text-neutral-950 leading-[1.12]"
        >
          <span className="tabular-nums">
            {visitMin}–{visitMax}
          </span>{' '}
          properties.{' '}
          <span className="text-neutral-500 font-bold">In a single day.</span>
        </motion.h2>

        {/* Row of 5 property tiles filling in sequentially */}
        <div className="flex items-center gap-2 pt-1" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((idx) => (
            <motion.div
              key={idx}
              initial={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85, y: 8 }}
              animate={ch1InView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{
                duration: DURATION.base,
                delay: 0.16 + idx * 0.08,
                ease: EASE_OUT,
              }}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-[#F5F5F7] text-neutral-900"
            >
              <Building2 className="h-5 w-5" />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={ch1InView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: DURATION.base, delay: STAGGER * 2, ease: EASE_OUT }}
          className="text-base text-neutral-700 leading-relaxed"
        >
          Some buyers visit 4–5 properties in one day.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={ch1InView ? { opacity: 1 } : {}}
          transition={{ duration: DURATION.base, delay: STAGGER * 3, ease: EASE_OUT }}
          className="space-y-1 pt-1"
        >
          <a
            href="https://economictimes.indiatimes.com/industry/services/property-/-cstruction/magicbricks-launches-site-visit-product/articleshow/115227087.cms"
            target="_blank"
            rel="noreferrer"
            className="inline-block text-sm font-semibold text-neutral-900 underline underline-offset-4 hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          >
            The Economic Times (2024)
          </a>
          <p className="text-[13px] text-neutral-500">
            Magicbricks site-visit programme, reported 12 Nov 2024
          </p>
        </motion.div>
      </div>

      {/* 02 · THE FOLLOW-UP CHALLENGE (Borderless & Typographic) */}
      <div ref={ch2Ref} className="space-y-4 pt-4 border-t border-neutral-100">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={ch2InView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: DURATION.base, ease: EASE_OUT }}
          className="text-sm font-semibold tracking-widest uppercase text-neutral-500"
        >
          02 · THE FOLLOW-UP CHALLENGE
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ch2InView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: DURATION.base, delay: STAGGER, ease: EASE_OUT }}
          className="space-y-3"
        >
          <h2 className="text-[30px] font-extrabold tracking-tight text-neutral-950 leading-[1.12]">
            <span className="text-[40px] tabular-nums">{pct}%</span>{' '}
            <span className="text-neutral-500 font-bold">need 4+ follow-ups.</span>
          </h2>

          {/* Thin horizontal progress bar filling to 71% (transform: scaleX only) */}
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200" aria-hidden="true">
            <motion.div
              initial={{ scaleX: prefersReduced ? 0.71 : 0 }}
              animate={ch2InView ? { scaleX: 0.71 } : {}}
              transition={{ duration: DURATION.slow, delay: 0.15, ease: EASE_OUT }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full rounded-full bg-neutral-950"
            />
          </div>

          {/* Four small dots lighting up in sequence */}
          <div className="flex items-center gap-2.5 pt-1" aria-hidden="true">
            {[0, 1, 2, 3].map((dot) => (
              <motion.span
                key={dot}
                initial={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0.2, scale: 0.75 }}
                animate={ch2InView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  duration: DURATION.base,
                  delay: 0.25 + dot * 0.12,
                  ease: EASE_OUT,
                }}
                className="h-2.5 w-2.5 rounded-full bg-teal-700"
              />
            ))}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={ch2InView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: DURATION.base, delay: STAGGER * 2, ease: EASE_OUT }}
          className="text-base text-neutral-700 leading-relaxed"
        >
          Serious property leads require repeated follow-ups.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={ch2InView ? { opacity: 1 } : {}}
          transition={{ duration: DURATION.base, delay: STAGGER * 3, ease: EASE_OUT }}
          className="space-y-1 pt-1"
        >
          <a
            href="https://www.privyr.com/blog/privyr-2026-india-real-estate-survey/"
            target="_blank"
            rel="noreferrer"
            className="inline-block text-sm font-semibold text-neutral-900 underline underline-offset-4 hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          >
            Privyr India Real Estate Survey (2026)
          </a>
          <p className="text-[13px] text-neutral-500">
            Of 63 surveyed organisations (about 300 consultants). Organisation-reported.
          </p>
        </motion.div>
      </div>

      {/* 03 -> 04 Scroll-Driven Mood Shift & Convergence */}
      <div ref={pivotRef} className="space-y-6 pt-2">
        {/* 03 · BUT THE REAL CHALLENGE… (Dark chaotic scattered-details chapter) */}
        <div className="relative overflow-hidden rounded-[28px] bg-[#0A0A0A] px-6 py-16 text-white">
          <motion.div
            aria-hidden="true"
            style={{ opacity: prefersReduced ? 1 : darkBackdropOpacity }}
            className="pointer-events-none absolute inset-0 bg-[#0A0A0A]"
          />

          {/* Scattered low-opacity parallax fragments */}
          {SCATTERED_FRAGMENTS.map((frag) => (
            <FragmentItem
              key={frag.id}
              frag={frag}
              scrollYProgress={scrollYProgress}
              prefersReduced={prefersReduced}
            />
          ))}

          <div className="relative z-10 space-y-5">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: DURATION.base, ease: EASE_OUT }}
              className="text-sm font-semibold tracking-widest uppercase text-neutral-400"
            >
              03 · BUT THE REAL CHALLENGE…
            </motion.p>

            {/* Split-line arrival */}
            <h2 className="text-[28px] font-bold tracking-tight leading-[1.2]">
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: DURATION.base, delay: 0.08, ease: EASE_OUT }}
                className="block text-white"
              >
                Every property has details.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: DURATION.base, delay: 0.2, ease: EASE_OUT }}
                className="block mt-1 text-neutral-400"
              >
                Every buyer has preferences.
              </motion.span>
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: DURATION.base, delay: 0.3, ease: EASE_OUT }}
              className="text-base text-neutral-300 leading-relaxed"
            >
              Keeping the right information connected to the right buyer is difficult.
            </motion.p>
          </div>
        </div>

        {/* 04 · THE SOLUTION (Signature Highlight: Alignment + Wordmark Reveal + Dash Echo Glide) */}
        <div
          ref={ch4Ref}
          className="relative overflow-hidden rounded-[28px] border border-neutral-200 bg-[#F5F5F7] px-6 py-10 space-y-5"
        >
          {/* Aligned miniature grid dots settling & fading */}
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0.6, scale: 1.08 }}
            animate={ch4InView ? { opacity: 0, scale: 1 } : {}}
            transition={{ duration: DURATION.slow, ease: EASE_OUT }}
            className="pointer-events-none absolute inset-4 grid grid-cols-3 gap-3"
          >
            {[0, 1, 2, 3, 4, 5].map((cell) => (
              <div key={cell} className="rounded-xl border border-neutral-300/60 bg-white/40" />
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={ch4InView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: DURATION.base, ease: EASE_OUT }}
            className="text-sm font-semibold tracking-widest uppercase text-teal-700"
          >
            04 · THE SOLUTION
          </motion.p>

          {/* Dash Echo glasses gliding in cleanly */}
          <motion.div
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
            animate={ch4InView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: DURATION.slow, delay: 0.08, ease: EASE_OUT }}
            className="flex justify-center py-2"
          >
            <img
              src="/assets/dash-echo-angle.png"
              alt="Dash Echo Smart Glasses"
              className="h-28 w-auto object-contain"
              loading="lazy"
            />
          </motion.div>

          {/* Mask Reveal + Light Sweep across Meet PropMitra */}
          <div className="relative overflow-hidden">
            <motion.h3
              initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: '100%' }}
              animate={ch4InView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT }}
              className="relative inline-block text-[34px] font-extrabold tracking-tight text-neutral-950 leading-none"
            >
              Meet PropMitra.
              {ch4InView && !prefersReduced && (
                <span
                  aria-hidden="true"
                  className="wordmark-sweep pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                />
              )}
            </motion.h3>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={ch4InView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: DURATION.base, delay: 0.34, ease: EASE_OUT }}
            className="text-base text-neutral-800 leading-relaxed"
          >
            Capture every property. Recall every detail. Match the right home to every buyer.
          </motion.p>

          {/* Quiet scroll cue into the next section */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={ch4InView ? { opacity: 0.65 } : {}}
            transition={{ duration: DURATION.base, delay: 0.5, ease: EASE_OUT }}
            className="flex items-center justify-center pt-2 text-neutral-500"
          >
            <ChevronDown className="h-5 w-5" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

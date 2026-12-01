import { motion } from 'framer-motion'
import { VIEWPORT_ONCE, fadeUpVariant } from '../motion/tokens'

const INSIGHT_CARDS = [
  {
    id: 'privacy',
    source: 'r/RaybanMeta',
    pain: 'Continuous eye-level video feels invasive indoors.',
    solution: 'Single snapshots only, with owner permission.',
  },
  {
    id: 'battery',
    source: 'r/RaybanMeta',
    pain: 'Heavy video drains smart glasses in 3–4 hrs.',
    solution: 'Short snaps + phone offloading last all day.',
  },
  {
    id: 'india-support',
    source: 'r/IndiaTech',
    pain: '₹39,900 imports lack local India repair.',
    solution: 'Built on Dash Echo with local India support.',
  },
  {
    id: 'street-audio',
    source: 'r/RaybanMeta',
    pain: 'Open-ear speakers struggle on loud roads.',
    solution: 'Quiet indoor recall; full details on phone.',
  },
  {
    id: 'followups',
    source: 'Privyr · 2026',
    pain: '71% of property leads need 4+ follow-ups.',
    solution: 'Instant WhatsApp match drafts after visits.',
  },
]

function InsightCard({ item }) {
  return (
    <div className="mr-3 w-[248px] shrink-0 rounded-[22px] border border-neutral-200/80 bg-[#F5F5F7] p-4 select-none">
      <p className="text-sm font-medium text-neutral-500">{item.source}</p>
      <p className="mt-1.5 text-sm text-neutral-600 leading-snug">{item.pain}</p>
      <p className="mt-2.5 text-sm font-semibold text-neutral-950 leading-snug">
        → {item.solution}
      </p>
    </div>
  )
}

export function InsightsMarquee() {
  return (
    <section className="py-8 border-t border-neutral-100" aria-label="Smart glasses user insights">
      <motion.h2
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="text-[26px] font-bold tracking-tight text-neutral-950 leading-tight"
      >
        Built around real user limits
      </motion.h2>

      <div className="marquee-wrap relative mt-4 w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 bg-gradient-to-l from-white to-transparent"
        />

        <div className="marquee-track">
          {INSIGHT_CARDS.map((item) => (
            <InsightCard key={`a-${item.id}`} item={item} />
          ))}
          {INSIGHT_CARDS.map((item) => (
            <InsightCard key={`b-${item.id}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

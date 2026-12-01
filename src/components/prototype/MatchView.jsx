import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Columns3,
  MessageSquare,
  Send,
  XCircle,
} from 'lucide-react'
import {
  DURATION,
  EASE_OUT,
  SPRING_INTERACTIVE,
  staggerContainerVariant,
  staggerItemVariant,
} from '../../motion/tokens'

function evaluatePropertyForBuyer(property, buyer) {
  const reasons = []
  const mismatches = []
  const missing = []

  if (property.bhk === buyer.bhk) {
    reasons.push(`${property.bhk} BHK matches requested configuration`)
  } else {
    mismatches.push(`${property.bhk} BHK does not match requested ${buyer.bhk} BHK`)
  }

  if (property.priceLakhs >= buyer.budgetMinLakhs && property.priceLakhs <= buyer.budgetMaxLakhs) {
    const budgetText =
      buyer.budgetMinLakhs === 0
        ? `within ₹${buyer.budgetMaxLakhs}L budget`
        : `within ₹${buyer.budgetMinLakhs}L–₹${buyer.budgetMaxLakhs}L`
    reasons.push(`${property.priceLabel} is ${budgetText}`)
  } else if (property.priceLakhs < buyer.budgetMinLakhs) {
    mismatches.push(`${property.priceLabel} is below ₹${buyer.budgetMinLakhs}L minimum`)
  } else {
    mismatches.push(`${property.priceLabel} exceeds ₹${buyer.budgetMaxLakhs}L budget`)
  }

  if (buyer.parking === 'Any' || property.parking === buyer.parking) {
    reasons.push(`${property.parking} parking matches requirement`)
  } else {
    mismatches.push(`${property.parking} parking (requested ${buyer.parking})`)
  }

  if (
    property.notes &&
    property.notes.toLowerCase().includes('natural light') &&
    buyer.lightPreference.toLowerCase().includes('light')
  ) {
    reasons.push('Buyer noted good natural light and balcony')
  }

  if (property.notes && property.notes.toLowerCase().includes('road noise')) {
    mismatches.push('Buyer concern recorded: road noise')
  }

  if (property.maintenanceLabel === 'Not recorded') {
    missing.push('Monthly maintenance: Not recorded')
  }

  const extras = buyer.extraRequirements || []
  for (const req of extras) {
    if (property.notes && property.notes.toLowerCase().includes(req.toLowerCase())) {
      reasons.push(`Matches added need: ${req}`)
    } else {
      missing.push(`${req}: Not recorded`)
    }
  }

  let status = 'strong'
  let label = 'Strong match'
  let score = 95
  if (mismatches.length >= 2 || property.bhk !== buyer.bhk) {
    status = 'none'
    label = 'Not a match'
    score = 30
  } else if (mismatches.length > 0 || missing.length > 0) {
    status = 'partial'
    label = 'Partial match'
    score = 65
  }

  return { status, label, score, reasons, mismatches, missing }
}

function MatchScoreRing({ score, status }) {
  const prefersReduced = useReducedMotion()
  const radius = 15
  const circumference = 2 * Math.PI * radius
  const strokeColor =
    status === 'strong' ? '#0F766E' : status === 'partial' ? '#525252' : '#A3A3A3'

  return (
    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center" aria-label={`Match score ${score}%`}>
      <svg viewBox="0 0 38 38" className="h-10 w-10 -rotate-90">
        <circle
          cx="19"
          cy="19"
          r={radius}
          fill="none"
          stroke="#E5E5E5"
          strokeWidth="3.5"
        />
        <motion.circle
          cx="19"
          cy="19"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: prefersReduced ? circumference * (1 - score / 100) : circumference }}
          animate={{ strokeDashoffset: circumference * (1 - score / 100) }}
          transition={{ duration: DURATION.slow, ease: EASE_OUT }}
        />
      </svg>
      <span className="absolute text-sm font-bold text-neutral-900">{score}</span>
    </div>
  )
}

const STATUS_ORDER = { strong: 0, partial: 1, none: 2 }

export function MatchView({
  properties,
  buyers,
  buyer,
  onSelectBuyer,
  subView,
  setSubView,
  onOpenProperty,
  autoSentTrigger,
}) {
  const prefersReduced = useReducedMotion()
  const [whatsappSent, setWhatsappSent] = useState(false)

  const ranked = useMemo(() => {
    return properties
      .map((property) => ({
        property,
        evalResult: evaluatePropertyForBuyer(property, buyer),
      }))
      .sort((a, b) => STATUS_ORDER[a.evalResult.status] - STATUS_ORDER[b.evalResult.status])
  }, [properties, buyer])

  const comparableProperties = useMemo(
    () => ranked.filter((r) => r.evalResult.status !== 'none').slice(0, 3),
    [ranked]
  )

  const defaultDraft = useMemo(() => {
    const lines = ranked
      .slice(0, 3)
      .map(
        ({ property, evalResult }, i) =>
          `${i + 1}. ${property.name} — ${property.priceLabel} (${property.bhk} BHK, ${property.maintenanceLabel} maint., ${property.parking} parking) [${evalResult.label}]`
      )
      .join('\n')
    return `Hi ${buyer.name}, sharing options from our Jaipur visits:\n\n${lines}\n\nLet me know which one you'd like to revisit!`
  }, [buyer.name, ranked])

  const [whatsappDraft, setWhatsappDraft] = useState(defaultDraft)

  // Typing-in reveal when switching to Compare & Draft
  useEffect(() => {
    if (subView !== 'compare' || prefersReduced) {
      setWhatsappDraft(defaultDraft)
      return
    }
    setWhatsappDraft('')
    let idx = 0
    const step = Math.max(4, Math.ceil(defaultDraft.length / 26))
    const timer = setInterval(() => {
      idx += step
      if (idx >= defaultDraft.length) {
        setWhatsappDraft(defaultDraft)
        clearInterval(timer)
      } else {
        setWhatsappDraft(defaultDraft.slice(0, idx))
      }
    }, 28)
    return () => clearInterval(timer)
  }, [defaultDraft, subView, prefersReduced])

  useEffect(() => {
    if (autoSentTrigger) {
      setWhatsappSent(true)
    }
  }, [autoSentTrigger])

  function handleSendSimulated() {
    setWhatsappSent(true)
    setTimeout(() => setWhatsappSent(false), 3500)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: DURATION.base, ease: EASE_OUT }}
      className="space-y-4"
    >
      {/* Buyer Switcher Pills right inside Matches */}
      {buyers && buyers.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          {buyers.map((b) => {
            const selected = b.id === buyer.id
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => onSelectBuyer(b.id)}
                className={`min-h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors ${
                  selected
                    ? 'bg-neutral-950 text-white'
                    : 'bg-[#F5F5F7] text-neutral-800 hover:bg-neutral-200'
                }`}
              >
                {b.name} ({b.bhk} BHK)
              </button>
            )
          })}
        </div>
      )}

      <div className="rounded-2xl bg-[#F5F5F7] px-4 py-3">
        <p className="text-base font-bold text-neutral-950">Matches for {buyer.name}</p>
        <p className="text-sm text-neutral-600">
          {buyer.bhk} BHK ·{' '}
          {buyer.budgetMinLakhs === 0
            ? `Up to ₹${buyer.budgetMaxLakhs}L`
            : `₹${buyer.budgetMinLakhs}L–₹${buyer.budgetMaxLakhs}L`}{' '}
          · {buyer.parking}
          {buyer.extraRequirements?.length ? ` · ${buyer.extraRequirements.join(', ')}` : ''}
        </p>
      </div>

      {/* Sub-view Switcher */}
      <div className="grid grid-cols-2 gap-2 rounded-full bg-[#F5F5F7] p-1.5">
        <button
          type="button"
          onClick={() => setSubView('ranked')}
          className={`min-h-11 rounded-full text-sm font-semibold transition-colors ${
            subView === 'ranked' ? 'bg-neutral-950 text-white' : 'text-neutral-700'
          }`}
        >
          Ranked ({ranked.length})
        </button>
        <button
          type="button"
          onClick={() => setSubView('compare')}
          className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full text-sm font-semibold transition-colors ${
            subView === 'compare' ? 'bg-neutral-950 text-white' : 'text-neutral-700'
          }`}
        >
          <Columns3 className="h-4 w-4" />
          Compare &amp; Draft
        </button>
      </div>

      {/* Ranked Results */}
      {subView === 'ranked' && (
        <motion.div
          variants={staggerContainerVariant}
          initial="hidden"
          animate="visible"
          className="space-y-3"
        >
          {ranked.map(({ property, evalResult }) => {
            const badgeStyle =
              evalResult.status === 'strong'
                ? 'bg-teal-700 text-white'
                : evalResult.status === 'partial'
                ? 'bg-neutral-200 text-neutral-900'
                : 'bg-neutral-100 text-neutral-500'

            return (
              <motion.div
                key={property.id}
                variants={staggerItemVariant}
                className="rounded-[24px] border border-neutral-200 bg-white p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <MatchScoreRing score={evalResult.score} status={evalResult.status} />
                    <button
                      type="button"
                      onClick={() => onOpenProperty(property)}
                      className="text-left text-base font-bold text-neutral-950 hover:underline truncate"
                    >
                      {property.name}
                    </button>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${badgeStyle}`}
                  >
                    {evalResult.label}
                  </span>
                </div>

                <p className="text-sm text-neutral-600">
                  {property.priceLabel} · {property.bhk} BHK · Maint: {property.maintenanceLabel} ·{' '}
                  {property.parking}
                </p>

                {evalResult.reasons.length > 0 && (
                  <motion.ul
                    variants={staggerContainerVariant}
                    initial="hidden"
                    animate="visible"
                    className="space-y-1"
                  >
                    {evalResult.reasons.map((reason, i) => (
                      <motion.li
                        key={i}
                        variants={staggerItemVariant}
                        className="flex items-start gap-2 text-sm text-neutral-800"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-teal-700" />
                        <span>{reason}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                )}

                {evalResult.mismatches.length > 0 && (
                  <motion.ul
                    initial={prefersReduced ? {} : { scale: 1 }}
                    animate={prefersReduced ? {} : { scale: [1, 1.015, 1] }}
                    transition={{ duration: 0.5, delay: 0.25, ease: EASE_OUT }}
                    className="space-y-1"
                  >
                    {evalResult.mismatches.map((mismatch, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-rose-700">
                        <XCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" />
                        <span>{mismatch}</span>
                      </li>
                    ))}
                  </motion.ul>
                )}

                {evalResult.missing.length > 0 && (
                  <motion.ul
                    initial={prefersReduced ? {} : { scale: 1 }}
                    animate={prefersReduced ? {} : { scale: [1, 1.015, 1] }}
                    transition={{ duration: 0.5, delay: 0.3, ease: EASE_OUT }}
                    className="space-y-1"
                  >
                    {evalResult.missing.map((miss, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-amber-800">
                        <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                        <span>{miss}</span>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </motion.div>
            )
          })}
        </motion.div>
      )}

      {/* Side-by-side Comparison + Editable WhatsApp Draft */}
      {subView === 'compare' && (
        <motion.div
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: DURATION.base, ease: EASE_OUT }}
          className="space-y-4"
        >
          <div className="rounded-[24px] bg-[#F5F5F7] p-4 overflow-x-auto">
            <p className="text-base font-bold text-neutral-950 mb-3">Side-by-side comparison</p>
            {comparableProperties.length === 0 ? (
              <p className="text-sm text-neutral-600">No matching properties.</p>
            ) : (
              <table className="w-full min-w-[300px] text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-neutral-300 text-neutral-600">
                    <th className="py-2 pr-2 font-medium">Field</th>
                    {comparableProperties.map(({ property }) => (
                      <th key={property.id} className="py-2 px-2 font-bold text-neutral-950">
                        {property.shortName}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-neutral-800">
                  <tr>
                    <td className="py-2 pr-2 text-neutral-500">Price</td>
                    {comparableProperties.map(({ property }) => (
                      <td key={property.id} className="py-2 px-2 font-semibold">
                        {property.priceLabel}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2 pr-2 text-neutral-500">BHK</td>
                    {comparableProperties.map(({ property }) => (
                      <td key={property.id} className="py-2 px-2">
                        {property.bhk} BHK
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2 pr-2 text-neutral-500">Maint.</td>
                    {comparableProperties.map(({ property }) => (
                      <td
                        key={property.id}
                        className={`py-2 px-2 ${
                          property.maintenanceLabel === 'Not recorded'
                            ? 'text-amber-800 font-semibold'
                            : ''
                        }`}
                      >
                        {property.maintenanceLabel}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2 pr-2 text-neutral-500">Parking</td>
                    {comparableProperties.map(({ property }) => (
                      <td key={property.id} className="py-2 px-2">
                        {property.parking}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            )}
          </div>

          <div className="rounded-[24px] border border-neutral-200 bg-white p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-base font-bold text-neutral-950">
                <MessageSquare className="h-4 w-4 text-teal-700" />
                <span>WhatsApp follow-up draft</span>
              </div>
              <span className="text-sm text-neutral-500">Editable</span>
            </div>

            <textarea
              rows={6}
              value={whatsappDraft}
              onChange={(e) => setWhatsappDraft(e.target.value)}
              aria-label="Editable WhatsApp follow-up draft"
              className="w-full rounded-2xl border border-neutral-200 bg-[#F5F5F7] p-3.5 text-sm text-neutral-900 leading-relaxed focus:border-neutral-950 focus:bg-white focus:outline-none"
            />

            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              transition={SPRING_INTERACTIVE}
              onClick={handleSendSimulated}
              className="btn-sheen flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 text-base font-semibold text-white hover:bg-neutral-800 transition-colors"
            >
              {whatsappSent ? <Check className="h-4 w-4 text-teal-400" /> : <Send className="h-4 w-4" />}
              {whatsappSent ? 'Sent (simulated)' : 'Send WhatsApp (simulated)'}
            </motion.button>

            {whatsappSent && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl bg-teal-50 border border-teal-200 px-4 py-3 text-sm font-semibold text-teal-900 text-center"
              >
                Simulated send complete — nothing leaves this page.
              </motion.p>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

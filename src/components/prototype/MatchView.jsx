import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  Columns3,
  MessageSquare,
  Send,
  Sparkles,
  XCircle,
} from 'lucide-react'
import { BUYER_PROFILE } from '../../data/sampleData'

function evaluatePropertyForBuyer(property, buyer) {
  const isDefaultPriya =
    buyer.bhk === BUYER_PROFILE.bhk &&
    buyer.budgetMinLakhs === BUYER_PROFILE.budgetMinLakhs &&
    buyer.budgetMaxLakhs === BUYER_PROFILE.budgetMaxLakhs &&
    buyer.parking === BUYER_PROFILE.parking

  if (isDefaultPriya && property.matchStatus) {
    return {
      status: property.matchStatus,
      label: property.matchLabel,
      reasons: property.matchReasons,
      mismatches: property.mismatches,
      missing: property.missingForMatch,
    }
  }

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

  if (property.maintenanceLabel === 'Not recorded') {
    missing.push('Monthly maintenance: Not recorded')
  }

  let status = 'strong'
  let label = 'Strong match'
  if (mismatches.length >= 2 || property.bhk !== buyer.bhk) {
    status = 'none'
    label = 'Not a match'
  } else if (mismatches.length > 0 || missing.length > 0) {
    status = 'partial'
    label = 'Partial match'
  }

  return { status, label, reasons, mismatches, missing }
}

const STATUS_ORDER = { strong: 0, partial: 1, none: 2 }

export function MatchView({
  properties,
  buyer,
  subView,
  setSubView,
  onRunMatchVoice,
  onOpenProperty,
}) {
  const [whatsappSent, setWhatsappSent] = useState(false)
  const [whatsappDraft, setWhatsappDraft] = useState(
    `Hi Priya, sharing the top 3 BHK options in Jaipur from our visits:\n\n1. Palm Residency, Tower B — ₹92 lakh (₹3,200/mo maint., Covered parking, good natural light & balcony)\n2. Cedar Grove — ₹96 lakh (Covered parking, maintenance Not recorded yet)\n3. Lakeview Heights — ₹88 lakh (₹2,600/mo maint., Open parking, note: road noise)\n\nLet me know which one you'd like to revisit!`
  )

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

  function handleRunEchoMatch() {
    const topMatch = ranked[0]
    onRunMatchVoice(
      `Hey Echo, find properties in my portfolio that match ${buyer.name}'s requirements.`,
      topMatch && topMatch.evalResult.status === 'strong'
        ? `${topMatch.property.shortName} is the strongest match for ${buyer.name}. Full comparison is on your phone.`
        : `Found ${comparableProperties.length} matching options for ${buyer.name}.`
    )
  }

  function handleSendSimulated() {
    setWhatsappSent(true)
    setTimeout(() => setWhatsappSent(false), 3500)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#F5F5F7] p-3.5">
        <div>
          <p className="text-base font-bold text-neutral-950">Matches for {buyer.name}</p>
          <p className="text-sm text-neutral-600">
            {buyer.bhk} BHK ·{' '}
            {buyer.budgetMinLakhs === 0
              ? `Up to ₹${buyer.budgetMaxLakhs}L`
              : `₹${buyer.budgetMinLakhs}L–₹${buyer.budgetMaxLakhs}L`}{' '}
            · {buyer.parking}
          </p>
        </div>
        <button
          type="button"
          onClick={handleRunEchoMatch}
          className="inline-flex min-h-12 items-center gap-1.5 rounded-full bg-neutral-950 px-4 text-sm font-semibold text-white hover:bg-neutral-800 shrink-0"
        >
          <Sparkles className="h-4 w-4 text-amber-400" />
          Ask Echo
        </button>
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
        <div className="space-y-3">
          {ranked.map(({ property, evalResult }) => {
            const badgeStyle =
              evalResult.status === 'strong'
                ? 'bg-teal-700 text-white'
                : evalResult.status === 'partial'
                ? 'bg-neutral-200 text-neutral-900'
                : 'bg-neutral-100 text-neutral-500'

            return (
              <div
                key={property.id}
                className="rounded-[24px] border border-neutral-200 bg-white p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenProperty(property)}
                    className="text-left text-base font-bold text-neutral-950 hover:underline"
                  >
                    {property.name}
                  </button>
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
                  <ul className="space-y-1">
                    {evalResult.reasons.map((reason, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-neutral-800">
                        <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-teal-700" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {evalResult.mismatches.length > 0 && (
                  <ul className="space-y-1">
                    {evalResult.mismatches.map((mismatch, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-rose-700">
                        <XCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" />
                        <span>{mismatch}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {evalResult.missing.length > 0 && (
                  <ul className="space-y-1">
                    {evalResult.missing.map((miss, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-amber-800">
                        <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                        <span>{miss}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* Side-by-side Comparison + Editable WhatsApp Draft */}
      {subView === 'compare' && (
        <div className="space-y-4">
          <div className="rounded-[24px] bg-[#F5F5F7] p-4 overflow-x-auto">
            <p className="text-base font-bold text-neutral-950 mb-3">Side-by-side comparison</p>
            {comparableProperties.length === 0 ? (
              <p className="text-sm text-neutral-600">No matching properties.</p>
            ) : (
              <table className="w-full min-w-[320px] text-left text-sm border-collapse">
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

            <button
              type="button"
              onClick={handleSendSimulated}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 text-base font-semibold text-white hover:bg-neutral-800 transition-colors"
            >
              <Send className="h-4 w-4" />
              Send WhatsApp (simulated)
            </button>

            {whatsappSent && (
              <p className="rounded-2xl bg-teal-50 border border-teal-200 px-4 py-3 text-sm font-semibold text-teal-900 text-center">
                Simulated send complete — nothing leaves this page.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

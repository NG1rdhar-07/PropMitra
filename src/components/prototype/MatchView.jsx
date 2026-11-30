import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  Columns3,
  MessageSquare,
  Send,
  SlidersHorizontal,
  Sparkles,
  User,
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
    reasons.push(`${property.priceLabel} is within ₹${buyer.budgetMinLakhs}L–₹${buyer.budgetMaxLakhs}L budget`)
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

export function MatchView({ properties, onRunMatchVoice, onOpenProperty }) {
  const [buyer, setBuyer] = useState(BUYER_PROFILE)
  const [editingProfile, setEditingProfile] = useState(false)
  const [subView, setSubView] = useState('ranked') // 'ranked' | 'compare'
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
        : `Found ${comparableProperties.length} matching or partial options for ${buyer.name} on your phone.`
    )
  }

  function handleSendSimulated() {
    setWhatsappSent(true)
    setTimeout(() => setWhatsappSent(false), 3500)
  }

  return (
    <div className="space-y-3">
      {/* Buyer Profile Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-100 text-teal-800">
              <User className="h-3.5 w-3.5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">Buyer: {buyer.name}</p>
              <p className="text-[10px] text-slate-500">
                {buyer.bhk} BHK · {buyer.city} · ₹{buyer.budgetMinLakhs}L–₹{buyer.budgetMaxLakhs}L · {buyer.parking} parking
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setEditingProfile((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-50"
          >
            <SlidersHorizontal className="h-3 w-3" />
            {editingProfile ? 'Done' : 'Edit'}
          </button>
        </div>

        {editingProfile && (
          <div className="mt-2.5 pt-2.5 border-t border-slate-100 grid grid-cols-3 gap-2 text-[11px]">
            <label className="block">
              <span className="text-[10px] text-slate-500">BHK</span>
              <select
                value={buyer.bhk}
                onChange={(e) => setBuyer((b) => ({ ...b, bhk: Number(e.target.value) }))}
                className="mt-0.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs"
              >
                <option value={2}>2 BHK</option>
                <option value={3}>3 BHK</option>
              </select>
            </label>
            <label className="block">
              <span className="text-[10px] text-slate-500">Max ₹ Lakh</span>
              <select
                value={buyer.budgetMaxLakhs}
                onChange={(e) =>
                  setBuyer((b) => ({ ...b, budgetMaxLakhs: Number(e.target.value) }))
                }
                className="mt-0.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs"
              >
                <option value={85}>₹85 lakh</option>
                <option value={95}>₹95 lakh</option>
                <option value={100}>₹1 crore</option>
              </select>
            </label>
            <label className="block">
              <span className="text-[10px] text-slate-500">Parking</span>
              <select
                value={buyer.parking}
                onChange={(e) => setBuyer((b) => ({ ...b, parking: e.target.value }))}
                className="mt-0.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs"
              >
                <option value="Covered">Covered</option>
                <option value="Any">Any</option>
              </select>
            </label>
          </div>
        )}

        <button
          type="button"
          onClick={handleRunEchoMatch}
          className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-3 py-2 text-[11px] font-semibold text-white hover:bg-teal-800 transition-colors"
        >
          <Sparkles className="h-3.5 w-3.5" />
          &ldquo;Hey Echo, find properties that match {buyer.name}&rdquo;
        </button>
      </div>

      {/* Sub-view Switcher */}
      <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-200/70 p-1">
        <button
          type="button"
          onClick={() => setSubView('ranked')}
          className={`rounded-lg py-1.5 text-[11px] font-semibold transition-colors ${
            subView === 'ranked' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
          }`}
        >
          Ranked Matches ({ranked.length})
        </button>
        <button
          type="button"
          onClick={() => setSubView('compare')}
          className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-semibold transition-colors ${
            subView === 'compare' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
          }`}
        >
          <Columns3 className="h-3.5 w-3.5" />
          Compare &amp; Follow-up
        </button>
      </div>

      {/* Ranked Results */}
      {subView === 'ranked' && (
        <div className="space-y-2.5">
          {ranked.map(({ property, evalResult }) => {
            const badgeStyle =
              evalResult.status === 'strong'
                ? 'bg-emerald-100 text-emerald-900 border-emerald-200'
                : evalResult.status === 'partial'
                ? 'bg-amber-100 text-amber-900 border-amber-200'
                : 'bg-rose-100 text-rose-900 border-rose-200'

            return (
              <div
                key={property.id}
                className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenProperty(property)}
                    className="text-left text-xs font-bold text-slate-900 hover:text-teal-700"
                  >
                    {property.name}
                  </button>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${badgeStyle}`}
                  >
                    {evalResult.label}
                  </span>
                </div>

                <p className="text-[11px] text-slate-500">
                  {property.priceLabel} · {property.bhk} BHK · Maint: {property.maintenanceLabel} · {property.parking}
                </p>

                {evalResult.reasons.length > 0 && (
                  <ul className="space-y-1">
                    {evalResult.reasons.map((reason, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-[11px] text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5 text-emerald-600" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {evalResult.mismatches.length > 0 && (
                  <ul className="space-y-1">
                    {evalResult.mismatches.map((mismatch, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-[11px] text-rose-800">
                        <XCircle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-rose-600" />
                        <span>{mismatch}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {evalResult.missing.length > 0 && (
                  <ul className="space-y-1">
                    {evalResult.missing.map((miss, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-[11px] text-amber-800">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-600" />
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
        <div className="space-y-3">
          {/* Side-by-side Comparison Table */}
          <div className="rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto">
            <p className="text-xs font-bold text-slate-900 mb-2">
              Side-by-side comparison ({comparableProperties.length} options)
            </p>
            {comparableProperties.length === 0 ? (
              <p className="text-[11px] text-slate-500">
                No matching properties for the selected filters.
              </p>
            ) : (
              <table className="w-full text-left text-[11px] border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-1.5 pr-2 font-medium">Field</th>
                    {comparableProperties.map(({ property }) => (
                      <th key={property.id} className="py-1.5 px-1.5 font-bold text-slate-900">
                        {property.shortName}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-1.5 pr-2 text-slate-500">Price</td>
                    {comparableProperties.map(({ property }) => (
                      <td key={property.id} className="py-1.5 px-1.5 font-semibold">
                        {property.priceLabel}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-1.5 pr-2 text-slate-500">BHK</td>
                    {comparableProperties.map(({ property }) => (
                      <td key={property.id} className="py-1.5 px-1.5">
                        {property.bhk} BHK
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-1.5 pr-2 text-slate-500">Maint.</td>
                    {comparableProperties.map(({ property }) => (
                      <td
                        key={property.id}
                        className={`py-1.5 px-1.5 ${
                          property.maintenanceLabel === 'Not recorded' ? 'text-amber-700 font-medium' : ''
                        }`}
                      >
                        {property.maintenanceLabel}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-1.5 pr-2 text-slate-500">Parking</td>
                    {comparableProperties.map(({ property }) => (
                      <td key={property.id} className="py-1.5 px-1.5">
                        {property.parking}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            )}
          </div>

          {/* Editable WhatsApp Draft */}
          <div className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                <MessageSquare className="h-3.5 w-3.5 text-emerald-700" />
                <span>WhatsApp follow-up draft</span>
              </div>
              <span className="text-[10px] text-slate-400">Editable</span>
            </div>

            <textarea
              rows={6}
              value={whatsappDraft}
              onChange={(e) => setWhatsappDraft(e.target.value)}
              aria-label="Editable WhatsApp follow-up draft"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-[11px] text-slate-800 leading-relaxed focus:border-teal-600 focus:bg-white focus:outline-none"
            />

            <button
              type="button"
              onClick={handleSendSimulated}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
            >
              <Send className="h-3.5 w-3.5" />
              Send WhatsApp follow-up (simulated)
            </button>

            {whatsappSent && (
              <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-[11px] font-medium text-emerald-900 text-center">
                Simulated send complete — nothing leaves this page.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

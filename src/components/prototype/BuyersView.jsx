import { SlidersHorizontal, Sparkles, User } from 'lucide-react'
import { BUYER_PROFILE } from '../../data/sampleData'

export function BuyersView({ buyer, setBuyer, onFindMatches }) {
  return (
    <div className="space-y-4">
      <div className="rounded-[24px] bg-[#F5F5F7] p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-950 text-white">
              <User className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-neutral-950">Buyer: {buyer.name}</h2>
              <p className="text-sm text-neutral-600">{buyer.city} · Residential</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setBuyer(BUYER_PROFILE)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-3.5 text-sm font-semibold text-neutral-800 hover:bg-neutral-50"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Reset
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <label className="block rounded-2xl bg-white p-3">
            <span className="block text-sm text-neutral-500">Configuration</span>
            <select
              value={buyer.bhk}
              onChange={(e) => setBuyer((b) => ({ ...b, bhk: Number(e.target.value) }))}
              className="mt-1 min-h-10 w-full bg-transparent text-base font-bold text-neutral-950 focus:outline-none"
            >
              <option value={2}>2 BHK</option>
              <option value={3}>3 BHK</option>
            </select>
          </label>

          <label className="block rounded-2xl bg-white p-3">
            <span className="block text-sm text-neutral-500">Max budget</span>
            <select
              value={buyer.budgetMaxLakhs}
              onChange={(e) =>
                setBuyer((b) => ({ ...b, budgetMaxLakhs: Number(e.target.value) }))
              }
              className="mt-1 min-h-10 w-full bg-transparent text-base font-bold text-neutral-950 focus:outline-none"
            >
              <option value={85}>₹85 lakh</option>
              <option value={95}>₹95 lakh</option>
              <option value={100}>₹1 crore</option>
            </select>
          </label>

          <label className="block rounded-2xl bg-white p-3">
            <span className="block text-sm text-neutral-500">Parking</span>
            <select
              value={buyer.parking}
              onChange={(e) => setBuyer((b) => ({ ...b, parking: e.target.value }))}
              className="mt-1 min-h-10 w-full bg-transparent text-base font-bold text-neutral-950 focus:outline-none"
            >
              <option value="Covered">Covered</option>
              <option value="Any">Any</option>
            </select>
          </label>

          <div className="rounded-2xl bg-white p-3">
            <span className="block text-sm text-neutral-500">Priority</span>
            <span className="mt-1 block text-sm font-bold text-neutral-950">
              {buyer.lightPreference}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onFindMatches}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 text-base font-semibold text-white hover:bg-neutral-800 transition-colors"
        >
          <Sparkles className="h-4 w-4 text-amber-400" />
          Find matches for {buyer.name}
        </button>
      </div>
    </div>
  )
}

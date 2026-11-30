import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ShieldCheck, X } from 'lucide-react'

export function BuyNowModal({ isOpen, onClose }) {
  const [plan, setPlan] = useState('software')
  const [name, setName] = useState('')
  const [city, setCity] = useState('Jaipur')
  const [confirmed, setConfirmed] = useState(false)

  if (!isOpen) return null

  function handleSubmit(e) {
    e.preventDefault()
    setConfirmed(true)
  }

  function handleResetAndClose() {
    setConfirmed(false)
    setName('')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/65 p-0 sm:p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="buy-now-title"
    >
      <div className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-white p-5 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-block rounded-full bg-amber-100 border border-amber-300 px-2.5 py-0.5 text-[10px] font-semibold text-amber-900">
              Simulated early access
            </span>
            <h2 id="buy-now-title" className="mt-1.5 text-lg font-extrabold text-slate-900">
              {confirmed ? 'Simulated Request Confirmed' : 'Get PropMitra'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close modal"
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!confirmed ? (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#FAF9F6] p-2.5">
              <img
                src="/assets/dash-echo-angle.png"
                alt="Dash Echo Smart Glasses"
                className="h-12 w-16 object-contain shrink-0"
              />
              <div>
                <p className="text-xs font-bold text-slate-900">PropMitra for Dash Echo</p>
                <p className="text-[11px] text-slate-500">Hands-free property recall + buyer matching</p>
              </div>
            </div>

            <div className="space-y-2">
              <label
                className={`flex items-center justify-between gap-2 rounded-2xl border p-3 cursor-pointer ${
                  plan === 'software' ? 'border-teal-700 bg-teal-50/60' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="plan"
                    value="software"
                    checked={plan === 'software'}
                    onChange={() => setPlan('software')}
                    className="accent-teal-700"
                  />
                  <span className="text-xs font-bold text-slate-900">PropMitra App</span>
                </div>
                <span className="text-xs font-extrabold text-slate-900">₹999/mo*</span>
              </label>

              <label
                className={`flex items-center justify-between gap-2 rounded-2xl border p-3 cursor-pointer ${
                  plan === 'bundle' ? 'border-teal-700 bg-teal-50/60' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="plan"
                    value="bundle"
                    checked={plan === 'bundle'}
                    onChange={() => setPlan('bundle')}
                    className="accent-teal-700"
                  />
                  <span className="text-xs font-bold text-slate-900">Dash Echo + App Bundle</span>
                </div>
                <span className="text-xs font-extrabold text-slate-900">₹14,999*</span>
              </label>

              <p className="text-[10px] text-slate-500">
                *Unvalidated placeholder pricing. No payment collected.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name (optional)"
                aria-label="Your name"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-teal-600 focus:outline-none"
              />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City"
                aria-label="Your city"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-teal-600 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 text-[11px] text-slate-500">
              <ShieldCheck className="h-4 w-4 text-teal-700 shrink-0" />
              <span>No card/UPI fields · Nothing stored</span>
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-teal-700 py-3 text-xs font-bold text-white hover:bg-teal-800 transition-colors"
            >
              Confirm Simulated Early Access
            </button>
          </form>
        ) : (
          <div className="mt-4 space-y-3.5">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-700" />
              <p className="mt-2 text-sm font-bold text-emerald-950">
                Saved in demo{name.trim() ? ` for ${name.trim()}` : ''}!
              </p>
              <p className="mt-1 text-xs text-emerald-900">
                {plan === 'software' ? 'PropMitra App (₹999/mo*)' : 'Echo + App Bundle (₹14,999*)'} · {city || 'Jaipur'}. No payment was taken.
              </p>
            </div>

            <div className="flex gap-2">
              <Link
                to="/demo"
                onClick={handleResetAndClose}
                className="flex-1 inline-flex items-center justify-center rounded-xl bg-slate-900 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
              >
                Try /demo
              </Link>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="flex-1 rounded-xl border border-slate-300 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

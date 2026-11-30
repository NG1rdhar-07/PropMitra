import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Info, ShieldCheck, X } from 'lucide-react'

export function BuyNowModal({ isOpen, onClose }) {
  const [plan, setPlan] = useState('software') // 'software' | 'bundle'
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
      <div className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-white p-5 sm:p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-block rounded-full bg-amber-100 border border-amber-300 px-2.5 py-0.5 text-[10px] font-semibold text-amber-900">
              Concept prototype · Simulated early access
            </span>
            <h2 id="buy-now-title" className="mt-2 text-lg font-extrabold text-slate-900">
              {confirmed ? 'Simulated Request Recorded (Local Only)' : 'PropMitra Early Access'}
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
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            {/* Hardware + Software Card */}
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#FAF9F6] p-3">
              <img
                src="/assets/dash-echo.png"
                alt="Dash Echo Smart Glasses"
                className="h-14 w-20 object-contain shrink-0"
              />
              <div className="text-xs">
                <p className="font-bold text-slate-900">PropMitra for Dash Echo</p>
                <p className="text-[11px] text-slate-600">
                  Hands-free property recall + phone portfolio &amp; buyer matching
                </p>
              </div>
            </div>

            {/* Placeholder Plan Selection (Unvalidated) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">Select placeholder option</span>
                <span className="text-[10px] font-medium text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                  Unvalidated placeholder price
                </span>
              </div>

              <label
                className={`flex items-start justify-between gap-2 rounded-2xl border p-3 cursor-pointer transition-colors ${
                  plan === 'software'
                    ? 'border-teal-700 bg-teal-50/60'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <input
                    type="radio"
                    name="plan"
                    value="software"
                    checked={plan === 'software'}
                    onChange={() => setPlan('software')}
                    className="mt-0.5 accent-teal-700"
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-900">PropMitra App (Software only)</p>
                    <p className="text-[11px] text-slate-500">For brokers who already own Dash Echo</p>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-slate-900 shrink-0">
                  ₹999/mo*
                </span>
              </label>

              <label
                className={`flex items-start justify-between gap-2 rounded-2xl border p-3 cursor-pointer transition-colors ${
                  plan === 'bundle'
                    ? 'border-teal-700 bg-teal-50/60'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <input
                    type="radio"
                    name="plan"
                    value="bundle"
                    checked={plan === 'bundle'}
                    onChange={() => setPlan('bundle')}
                    className="mt-0.5 accent-teal-700"
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-900">Dash Echo + PropMitra Early Access</p>
                    <p className="text-[11px] text-slate-500">Simulated hardware + app interest list</p>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-slate-900 shrink-0">
                  ₹14,999*
                </span>
              </label>

              <p className="flex items-start gap-1.5 text-[10px] text-slate-500">
                <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-slate-400" />
                <span>
                  *Placeholder pricing is unvalidated and will be tested through broker interviews. No payment is collected here.
                </span>
              </p>
            </div>

            {/* Client-side Only Fields */}
            <div className="grid grid-cols-2 gap-2.5">
              <label className="block text-[11px]">
                <span className="font-medium text-slate-700">Your name (optional)</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aarav"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-teal-600 focus:outline-none"
                />
              </label>
              <label className="block text-[11px]">
                <span className="font-medium text-slate-700">City</span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Jaipur"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-teal-600 focus:outline-none"
                />
              </label>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 flex items-start gap-2 text-[11px] text-slate-600">
              <ShieldCheck className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
              <span>
                No payment fields, no card/UPI input, and no backend submission. Everything resets on refresh.
              </span>
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-teal-700 py-3 text-xs font-bold text-white hover:bg-teal-800 transition-colors"
            >
              Confirm Simulated Early Access
            </button>
          </form>
        ) : (
          <div className="mt-4 space-y-4">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center">
              <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-700" />
              <p className="mt-2 text-sm font-bold text-emerald-950">
                Thank you{name.trim() ? `, ${name.trim()}` : ''}!
              </p>
              <p className="mt-1 text-xs text-emerald-900 leading-relaxed">
                This is a simulated confirmation for the{' '}
                <span className="font-semibold">
                  {plan === 'software' ? 'PropMitra App (₹999/mo*)' : 'Dash Echo + PropMitra Bundle (₹14,999*)'}
                </span>{' '}
                in {city || 'Jaipur'}. No payment was taken and no data was stored or sent.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <Link
                to="/demo"
                onClick={handleResetAndClose}
                className="flex-1 inline-flex items-center justify-center rounded-xl bg-slate-900 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
              >
                Explore /demo Prototype
              </Link>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="flex-1 rounded-xl border border-slate-300 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Back to Page
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

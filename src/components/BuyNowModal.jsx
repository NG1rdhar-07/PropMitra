import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ShieldCheck, X } from 'lucide-react'

export function BuyNowModal({ isOpen, onClose }) {
  const [plan, setPlan] = useState('bundle')
  const [name, setName] = useState('')
  const [city, setCity] = useState('Jaipur')
  const [confirmed, setConfirmed] = useState(false)
  const [mounted, setMounted] = useState(isOpen)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setMounted(true)
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true))
      })
      return () => cancelAnimationFrame(raf)
    } else {
      setVisible(false)
      const timer = setTimeout(() => {
        setMounted(false)
        setConfirmed(false)
      }, 340)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  if (!mounted) return null

  function handleSubmit(e) {
    e.preventDefault()
    setConfirmed(true)
  }

  function handleClose() {
    setName('')
    onClose()
  }

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose()
      }}
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 backdrop-blur-xs transition-all duration-300 ease-out ${
        visible ? 'bg-neutral-950/60 opacity-100' : 'bg-neutral-950/0 opacity-0'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="buy-now-title"
    >
      <div
        className={`w-full max-w-[480px] rounded-t-[24px] sm:rounded-[24px] bg-white p-6 pb-8 shadow-2xl max-h-[90vh] overflow-y-auto transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          visible
            ? 'translate-y-0 scale-100 opacity-100'
            : 'translate-y-12 sm:translate-y-6 sm:scale-95 opacity-0'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-neutral-500">
              Concept prototype · simulated early access
            </p>
            <h2 id="buy-now-title" className="mt-1 text-2xl font-bold text-neutral-950">
              {confirmed ? 'Request noted' : 'Early Access'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="flex h-12 w-12 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-neutral-950 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!confirmed ? (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="flex items-center gap-3 rounded-2xl bg-[#F5F5F7] p-3.5">
              <img
                src="/assets/dash-echo-angle.png"
                alt="Dash Echo Smart Glasses"
                className="h-14 w-20 object-contain shrink-0"
              />
              <div>
                <p className="text-base font-bold text-neutral-950">PropMitra × Dash Echo</p>
                <p className="text-sm text-neutral-600">Hands-free recall &amp; buyer matching</p>
              </div>
            </div>

            <div className="space-y-2.5">
              <label
                className={`flex min-h-14 items-center justify-between gap-3 rounded-2xl border p-4 cursor-pointer transition-colors ${
                  plan === 'bundle'
                    ? 'border-neutral-950 bg-[#F5F5F7]'
                    : 'border-neutral-200 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="plan"
                    value="bundle"
                    checked={plan === 'bundle'}
                    onChange={() => setPlan('bundle')}
                    className="h-4 w-4 accent-neutral-950"
                  />
                  <span className="text-base font-semibold text-neutral-950">
                    Dash Echo + PropMitra
                  </span>
                </div>
                <span className="text-base font-bold text-neutral-950 shrink-0">₹14,999</span>
              </label>

              <label
                className={`flex min-h-14 items-center justify-between gap-3 rounded-2xl border p-4 cursor-pointer transition-colors ${
                  plan === 'software'
                    ? 'border-neutral-950 bg-[#F5F5F7]'
                    : 'border-neutral-200 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="plan"
                    value="software"
                    checked={plan === 'software'}
                    onChange={() => setPlan('software')}
                    className="h-4 w-4 accent-neutral-950"
                  />
                  <span className="text-base font-semibold text-neutral-950">
                    PropMitra App only
                  </span>
                </div>
                <span className="text-base font-bold text-neutral-950 shrink-0">₹999/mo</span>
              </label>

              <p className="text-sm text-neutral-500">
                Placeholder price for this concept, not validated. No payment collected.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name (optional)"
                aria-label="Your name"
                className="min-h-12 w-full rounded-2xl border border-neutral-200 px-3.5 text-base focus:border-neutral-950 focus:outline-none"
              />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City"
                aria-label="Your city"
                className="min-h-12 w-full rounded-2xl border border-neutral-200 px-3.5 text-base focus:border-neutral-950 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 text-sm text-neutral-600">
              <ShieldCheck className="h-4 w-4 text-teal-700 shrink-0" />
              <span>No card or UPI fields · Nothing stored</span>
            </div>

            <button
              type="submit"
              className="flex min-h-12 w-full items-center justify-center rounded-full bg-neutral-950 text-base font-semibold text-white hover:bg-neutral-800 active:scale-[0.98] transition-all"
            >
              Confirm simulated early access
            </button>
          </form>
        ) : (
          <div className="mt-4 space-y-4">
            <div className="rounded-2xl bg-[#F5F5F7] p-5 text-center">
              <CheckCircle2 className="mx-auto h-9 w-9 text-teal-700" />
              <p className="mt-2 text-base font-bold text-neutral-950">
                Simulated confirmation{name.trim() ? `, ${name.trim()}` : ''}
              </p>
              <p className="mt-1 text-sm text-neutral-600">
                {plan === 'bundle' ? 'Dash Echo + PropMitra (₹14,999)' : 'PropMitra App (₹999/mo)'} ·{' '}
                {city || 'Jaipur'}. Nothing was charged or stored.
              </p>
            </div>

            <div className="space-y-2.5">
              <Link
                to="/demo"
                onClick={handleClose}
                className="flex min-h-12 w-full items-center justify-center rounded-full bg-neutral-950 text-base font-semibold text-white hover:bg-neutral-800"
              >
                Try live demo
              </Link>
              <button
                type="button"
                onClick={handleClose}
                className="flex min-h-12 w-full items-center justify-center rounded-full border-2 border-neutral-950 text-base font-semibold text-neutral-950 hover:bg-neutral-50"
              >
                Back to page
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

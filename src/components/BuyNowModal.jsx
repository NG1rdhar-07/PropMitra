import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ShieldCheck, X } from 'lucide-react'
import {
  DURATION,
  EASE_OUT,
  SPRING_INTERACTIVE,
  staggerContainerVariant,
  staggerItemVariant,
} from '../motion/tokens'

function AnimatedSuccessCheck() {
  const prefersReduced = useReducedMotion()
  return (
    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-700/10 text-teal-700">
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-none stroke-current" strokeWidth="2.5">
        <motion.path
          d="M5 13l4 4L19 7"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT }}
        />
      </svg>
    </div>
  )
}

export function BuyNowModal({ isOpen, onClose }) {
  const [plan, setPlan] = useState('bundle')
  const [name, setName] = useState('')
  const [city, setCity] = useState('Jaipur')
  const [confirmed, setConfirmed] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setConfirmed(true)
  }

  function handleClose() {
    setName('')
    onClose()
  }

  return (
    <AnimatePresence
      onExitComplete={() => {
        setConfirmed(false)
      }}
    >
      {isOpen && (
        <motion.div
          key="buy-now-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DURATION.fast + 0.1, ease: EASE_OUT }}
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose()
          }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-neutral-950/60 p-0 sm:p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="buy-now-title"
        >
          <motion.div
            key="buy-now-sheet"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.97 }}
            transition={SPRING_INTERACTIVE}
            className="w-full max-w-[480px] rounded-t-[24px] sm:rounded-[24px] bg-white p-6 pb-8 shadow-2xl max-h-[90vh] overflow-y-auto"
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

            <AnimatePresence mode="wait">
              {!confirmed ? (
                <motion.form
                  key="early-access-form"
                  variants={staggerContainerVariant}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, x: -12, transition: { duration: DURATION.fast } }}
                  onSubmit={handleSubmit}
                  className="mt-4 space-y-4"
                >
                  <motion.div
                    variants={staggerItemVariant}
                    className="flex items-center gap-3 rounded-2xl bg-[#F5F5F7] p-3.5"
                  >
                    <img
                      src="/assets/dash-echo-angle.png"
                      alt="Dash Echo Smart Glasses"
                      className="h-14 w-20 object-contain shrink-0"
                    />
                    <div>
                      <p className="text-base font-bold text-neutral-950">PropMitra × Dash Echo</p>
                      <p className="text-sm text-neutral-600">Hands-free recall &amp; buyer matching</p>
                    </div>
                  </motion.div>

                  <motion.div variants={staggerItemVariant} className="space-y-2.5">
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
                  </motion.div>

                  <motion.div variants={staggerItemVariant} className="grid grid-cols-2 gap-2.5">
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
                  </motion.div>

                  <motion.div
                    variants={staggerItemVariant}
                    className="flex items-center gap-2 text-sm text-neutral-600"
                  >
                    <ShieldCheck className="h-4 w-4 text-teal-700 shrink-0" />
                    <span>No card or UPI fields · Nothing stored</span>
                  </motion.div>

                  <motion.button
                    variants={staggerItemVariant}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING_INTERACTIVE}
                    type="submit"
                    className="btn-sheen flex min-h-12 w-full items-center justify-center rounded-full bg-neutral-950 text-base font-semibold text-white hover:bg-neutral-800 transition-colors"
                  >
                    Confirm simulated early access
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="early-access-confirm"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: DURATION.base, ease: EASE_OUT }}
                  className="mt-4 space-y-4"
                >
                  <div className="rounded-2xl bg-[#F5F5F7] p-5 text-center space-y-2">
                    <AnimatedSuccessCheck />
                    <p className="text-base font-bold text-neutral-950">
                      Simulated confirmation{name.trim() ? `, ${name.trim()}` : ''}
                    </p>
                    <p className="text-sm text-neutral-600">
                      {plan === 'bundle' ? 'Dash Echo + PropMitra (₹14,999)' : 'PropMitra App (₹999/mo)'} ·{' '}
                      {city || 'Jaipur'}. Nothing was charged or stored.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <Link
                      to="/demo"
                      onClick={handleClose}
                      className="btn-sheen flex min-h-12 w-full items-center justify-center rounded-full bg-neutral-950 text-base font-semibold text-white hover:bg-neutral-800"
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
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

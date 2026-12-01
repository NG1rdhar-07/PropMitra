import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Building2, Mic, Send, Volume2 } from 'lucide-react'
import { VOICE_QA_PRESETS } from '../../data/sampleData'
import { useSpeechRecognition } from '../../utils/useSpeechRecognition'
import { DURATION, EASE_OUT, SPRING_INTERACTIVE } from '../../motion/tokens'

export function VoiceRecallView({
  properties,
  activePropertyId,
  onSelectTargetProperty,
  onVoiceInput,
  activeEcho,
  isListening,
  hasSpokenOnce,
  onOpenPropertyById,
  onOpenMatchesTab,
}) {
  const prefersReduced = useReducedMotion()
  const [customInput, setCustomInput] = useState('')
  const [typedWordsCount, setTypedWordsCount] = useState(0)

  const triggerSimulatedFallback = useCallback(() => {
    const idx = activeEcho
      ? VOICE_QA_PRESETS.findIndex((p) => p.prompt === activeEcho.prompt)
      : -1
    const next = VOICE_QA_PRESETS[(idx + 1) % VOICE_QA_PRESETS.length]
    onVoiceInput(next.prompt)
  }, [activeEcho, onVoiceInput])

  const { listening: micRecording, speechStatus, startListening } = useSpeechRecognition({
    onResult: (transcript) => onVoiceInput(transcript),
    onUnsupportedOrDenied: triggerSimulatedFallback,
  })

  const activeListening = micRecording || isListening
  const promptWords = activeEcho?.prompt ? activeEcho.prompt.split(' ') : []

  useEffect(() => {
    if (!hasSpokenOnce || !activeEcho?.prompt) return
    if (prefersReduced) {
      setTypedWordsCount(promptWords.length)
      return
    }
    setTypedWordsCount(1)
    const interval = setInterval(() => {
      setTypedWordsCount((c) => {
        if (c >= promptWords.length) {
          clearInterval(interval)
          return c
        }
        return c + 1
      })
    }, 65)
    return () => clearInterval(interval)
  }, [hasSpokenOnce, activeEcho?.prompt, promptWords.length, prefersReduced])

  function handleCustomSubmit(e) {
    e.preventDefault()
    if (!customInput.trim()) return
    onVoiceInput(customInput)
    setCustomInput('')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: DURATION.base, ease: EASE_OUT }}
      className="space-y-4"
    >
      {/* Only Tap Mic Card with Live Waveform */}
      <div className="rounded-[24px] border border-purple-200/80 bg-gradient-to-br from-[#F5F3FF] to-[#EDE9FE] p-6 text-center">
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          transition={SPRING_INTERACTIVE}
          onClick={startListening}
          aria-label="Tap mic to speak to Echo"
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full transition-colors ${
            activeListening
              ? 'bg-purple-900 text-white ring-4 ring-purple-300'
              : 'bg-purple-700 text-white hover:bg-purple-800'
          }`}
        >
          {activeListening ? (
            <div className="flex items-center gap-1 h-5">
              {[0, 1, 2, 3].map((bar) => (
                <span
                  key={bar}
                  className="echo-bar w-1 h-4 rounded-full bg-white"
                  style={{ animationDelay: `${bar * 90}ms` }}
                />
              ))}
            </div>
          ) : (
            <Mic className="h-7 w-7" />
          )}
        </motion.button>

        <p className="mt-3 text-base font-bold text-neutral-950">
          {micRecording ? 'Listening...' : isListening ? 'Thinking...' : 'Tap Mic'}
        </p>

        {speechStatus && (
          <p className="mt-1 text-sm text-purple-900">{speechStatus}</p>
        )}
      </div>

      {/* Only Say or Type Input */}
      <form onSubmit={handleCustomSubmit} className="flex items-center gap-2 min-w-0">
        <input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          placeholder="Say or type..."
          aria-label="Say or type a command or question"
          className="min-h-12 min-w-0 flex-1 rounded-full border border-neutral-300 bg-white px-4 text-base text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
        />
        <motion.button
          type="submit"
          whileTap={{ scale: 0.95 }}
          transition={SPRING_INTERACTIVE}
          aria-label="Send voice input"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-white hover:bg-neutral-800"
        >
          <Send className="h-4 w-4" />
        </motion.button>
      </form>

      {/* Active Target Property Selector for Voice Notes */}
      <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#F5F5F7] px-3.5 py-2.5">
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 shrink-0">
          <Building2 className="h-4 w-4 text-neutral-700" />
          Log note to:
        </span>
        <select
          value={activePropertyId}
          onChange={(e) => onSelectTargetProperty(e.target.value)}
          aria-label="Target property for voice notes"
          className="min-h-10 min-w-0 flex-1 rounded-xl bg-white px-3 text-sm font-semibold text-neutral-950 border border-neutral-200 focus:outline-none"
        >
          {properties.map((p) => (
            <option key={p.id} value={p.id}>
              {p.shortName} ({p.bhk} BHK)
            </option>
          ))}
        </select>
      </div>

      {/* Thinking pulse -> Word-by-word transcript + Soft Speaking Indicator */}
      <AnimatePresence mode="wait">
        {isListening && (
          <motion.div
            key="thinking-pulse"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.fast, ease: EASE_OUT }}
            className="rounded-[24px] bg-[#F5F5F7] p-4 text-center text-sm font-semibold text-neutral-700"
          >
            <motion.span
              animate={prefersReduced ? {} : { opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
            >
              Thinking...
            </motion.span>
          </motion.div>
        )}

        {!isListening && hasSpokenOnce && activeEcho && (
          <motion.div
            key={activeEcho.prompt}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.base, ease: EASE_OUT }}
            className="rounded-[24px] bg-[#F5F5F7] p-4 space-y-2.5"
          >
            <p className="text-sm font-medium text-neutral-700">
              &ldquo;{promptWords.slice(0, typedWordsCount).join(' ')}&rdquo;
            </p>

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.base, delay: 0.15, ease: EASE_OUT }}
              className="flex items-start gap-2.5 rounded-2xl bg-white p-3.5"
            >
              <motion.span
                animate={prefersReduced ? {} : { scale: [1, 1.18, 1] }}
                transition={{ duration: 1.4, repeat: 2, ease: 'easeInOut' }}
                className="mt-1 shrink-0 text-purple-700"
              >
                <Volume2 className="h-4 w-4" />
              </motion.span>
              <p className="text-base font-semibold text-neutral-950 leading-snug">
                &ldquo;{activeEcho.spokenReply}&rdquo;
              </p>
            </motion.div>

            {activeEcho.propertyId && (
              <button
                type="button"
                onClick={() => onOpenPropertyById(activeEcho.propertyId)}
                className="btn-sheen inline-flex min-h-11 items-center gap-1.5 rounded-full bg-neutral-950 px-4 text-sm font-semibold text-white hover:bg-neutral-800"
              >
                Open report
                <ArrowRight className="h-4 w-4" />
              </button>
            )}

            {activeEcho.opensTab === 'matches' && (
              <button
                type="button"
                onClick={onOpenMatchesTab}
                className="btn-sheen inline-flex min-h-11 items-center gap-1.5 rounded-full bg-neutral-950 px-4 text-sm font-semibold text-white hover:bg-neutral-800"
              >
                View matches
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

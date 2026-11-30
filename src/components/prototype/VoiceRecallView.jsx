import { useCallback, useState } from 'react'
import { ArrowRight, Mic, Send, Volume2 } from 'lucide-react'
import { VOICE_QA_PRESETS } from '../../data/sampleData'
import { useSpeechRecognition } from '../../utils/useSpeechRecognition'

export function VoiceRecallView({
  onVoiceInput,
  activeEcho,
  isListening,
  hasSpokenOnce,
  onOpenPropertyById,
  onOpenMatchesTab,
}) {
  const [customInput, setCustomInput] = useState('')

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

  function handleCustomSubmit(e) {
    e.preventDefault()
    if (!customInput.trim()) return
    onVoiceInput(customInput)
    setCustomInput('')
  }

  return (
    <div className="view-enter space-y-4">
      {/* Only Tap Mic Card */}
      <div className="rounded-[24px] border border-purple-200/80 bg-gradient-to-br from-[#F5F3FF] to-[#EDE9FE] p-6 text-center">
        <button
          type="button"
          onClick={startListening}
          aria-label="Tap mic to speak to Echo"
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full transition-all ${
            activeListening
              ? 'bg-purple-900 text-white scale-105 ring-4 ring-purple-300'
              : 'bg-purple-700 text-white hover:bg-purple-800 active:scale-95'
          }`}
        >
          {activeListening ? (
            <div className="flex items-center gap-1 h-5">
              {[0, 1, 2].map((bar) => (
                <span
                  key={bar}
                  className="echo-bar w-1 h-4 rounded-full bg-white"
                  style={{ animationDelay: `${bar * 100}ms` }}
                />
              ))}
            </div>
          ) : (
            <Mic className="h-7 w-7" />
          )}
        </button>

        <p className="mt-3 text-base font-bold text-neutral-950">
          {micRecording ? 'Listening...' : isListening ? 'Processing...' : 'Tap Mic'}
        </p>

        {speechStatus && (
          <p className="mt-1 text-sm text-purple-900">{speechStatus}</p>
        )}
      </div>

      {/* Only Say or Type Input */}
      <form onSubmit={handleCustomSubmit} className="flex items-center gap-2">
        <input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          placeholder="Say or type..."
          aria-label="Say or type a command or question"
          className="min-h-12 flex-1 rounded-full border border-neutral-300 bg-white px-4 text-base text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send voice input"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-white hover:bg-neutral-800 active:scale-95 transition-all"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>

      {/* Compact Reply Card (shown once a command or question is run) */}
      {hasSpokenOnce && activeEcho && (
        <div className="view-enter rounded-[24px] bg-[#F5F5F7] p-4 space-y-2.5">
          <p className="text-sm font-medium text-neutral-700">&ldquo;{activeEcho.prompt}&rdquo;</p>

          <div className="flex items-start gap-2 rounded-2xl bg-white p-3.5">
            <Volume2 className="h-4 w-4 text-purple-700 shrink-0 mt-1" />
            <p className="text-base font-semibold text-neutral-950 leading-snug">
              &ldquo;{activeEcho.spokenReply}&rdquo;
            </p>
          </div>

          {activeEcho.propertyId && (
            <button
              type="button"
              onClick={() => onOpenPropertyById(activeEcho.propertyId)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-neutral-950 px-4 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              Open report
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {activeEcho.opensTab === 'matches' && (
            <button
              type="button"
              onClick={onOpenMatchesTab}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-neutral-950 px-4 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              View matches
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </div>
  )
}

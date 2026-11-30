import { useCallback, useState } from 'react'
import { ArrowRight, Mic, MicOff, Send, Volume2 } from 'lucide-react'
import { VOICE_QA_PRESETS } from '../../data/sampleData'
import { useSpeechRecognition } from '../../utils/useSpeechRecognition'

export function VoiceRecallView({
  onVoiceInput,
  activeEcho,
  isListening,
  onOpenPropertyById,
  onOpenMatchesTab,
}) {
  const [customInput, setCustomInput] = useState('')
  const current = activeEcho || {
    prompt: VOICE_QA_PRESETS[0].prompt,
    spokenReply: VOICE_QA_PRESETS[0].spokenReply,
    phoneTitle: VOICE_QA_PRESETS[0].phoneTitle,
    phoneDetail: VOICE_QA_PRESETS[0].phoneDetail,
    propertyId: VOICE_QA_PRESETS[0].propertyId,
  }

  const triggerSimulatedFallback = useCallback(() => {
    const idx = VOICE_QA_PRESETS.findIndex((p) => p.prompt === current.prompt)
    const next = VOICE_QA_PRESETS[(idx + 1) % VOICE_QA_PRESETS.length]
    onVoiceInput(next.prompt)
  }, [current.prompt, onVoiceInput])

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
    <div className="space-y-4">
      {/* Single Clean Tap-Mic Card (Real SpeechRecognition + Simulated Fallback) */}
      <div className="rounded-[24px] border border-purple-200/80 bg-gradient-to-br from-[#F5F3FF] to-[#EDE9FE] p-5 text-center">
        <button
          type="button"
          onClick={startListening}
          aria-label="Tap mic to speak to Echo"
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full transition-all ${
            activeListening
              ? 'bg-purple-900 text-white scale-105 ring-4 ring-purple-300'
              : 'bg-purple-700 text-white hover:bg-purple-800'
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

        <p className="mt-2.5 text-base font-bold text-neutral-950">
          {micRecording
            ? 'Listening... tap to stop'
            : isListening
            ? 'Processing...'
            : 'Tap mic to speak or ask'}
        </p>

        {speechStatus && (
          <p className="mt-1 text-sm text-purple-900 flex items-center justify-center gap-1.5">
            {micRecording ? null : <MicOff className="h-3.5 w-3.5 shrink-0 hidden" />}
            <span>{speechStatus}</span>
          </p>
        )}
      </div>

      {/* Compact Reply Card */}
      <div className="rounded-[24px] bg-[#F5F5F7] p-4 space-y-2.5">
        <p className="text-sm font-medium text-neutral-700">&ldquo;{current.prompt}&rdquo;</p>

        <div className="flex items-start gap-2 rounded-2xl bg-white p-3.5">
          <Volume2 className="h-4 w-4 text-purple-700 shrink-0 mt-1" />
          <p className="text-base font-semibold text-neutral-950 leading-snug">
            &ldquo;{current.spokenReply}&rdquo;
          </p>
        </div>

        {current.phoneTitle && (
          <div className="px-1 pt-1">
            <p className="text-sm font-bold text-neutral-950">{current.phoneTitle}</p>
            {current.phoneDetail && (
              <p className="text-sm text-neutral-600">{current.phoneDetail}</p>
            )}
          </div>
        )}

        {current.propertyId && (
          <button
            type="button"
            onClick={() => onOpenPropertyById(current.propertyId)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-neutral-950 px-4 text-sm font-semibold text-white hover:bg-neutral-800"
          >
            Open report
            <ArrowRight className="h-4 w-4" />
          </button>
        )}

        {current.opensTab === 'matches' && (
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

      {/* Type Command or Question */}
      <form onSubmit={handleCustomSubmit} className="flex items-center gap-2">
        <input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          placeholder="Say or type: Visiting Silver Oak, or ask..."
          aria-label="Voice command or question"
          className="min-h-12 flex-1 rounded-full border border-neutral-300 bg-white px-4 text-base text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send voice input"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-white hover:bg-neutral-800"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>

      {/* Pick a Question or Command */}
      <div className="space-y-2">
        <p className="text-sm font-bold text-neutral-700">Pick a question or command</p>
        {VOICE_QA_PRESETS.map((preset) => {
          const active = current.prompt === preset.prompt
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onVoiceInput(preset.prompt)}
              className={`min-h-12 w-full rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                active
                  ? 'border-neutral-950 bg-[#F5F5F7] text-neutral-950 font-semibold'
                  : 'border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50'
              }`}
            >
              &ldquo;{preset.prompt}&rdquo;
            </button>
          )
        })}
        <button
          type="button"
          onClick={() => onVoiceInput("Hey Echo, I'm visiting a new place: Silver Oak, Block 2")}
          className="min-h-12 w-full rounded-2xl border border-purple-200 bg-[#F5F3FF] px-4 py-3 text-left text-sm font-medium text-purple-950 hover:bg-purple-100/70 transition-colors"
        >
          &ldquo;Hey Echo, I&rsquo;m visiting a new place: Silver Oak, Block 2&rdquo;
        </button>
      </div>
    </div>
  )
}

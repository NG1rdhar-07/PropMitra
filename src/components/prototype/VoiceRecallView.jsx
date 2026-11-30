import { useState } from 'react'
import { ArrowRight, Mic, Send, Volume2 } from 'lucide-react'
import { VOICE_QA_PRESETS } from '../../data/sampleData'

function matchCustomQuery(rawText) {
  const q = rawText.trim().toLowerCase()
  if (!q) return null

  if (q.includes('maintenance') && q.includes('palm')) return VOICE_QA_PRESETS[0]
  if (q.includes('covered') || q.includes('parking')) return VOICE_QA_PRESETS[1]
  if (q.includes('90') || q.includes('under')) return VOICE_QA_PRESETS[2]
  if (q.includes('second') || q.includes('lakeview')) return VOICE_QA_PRESETS[3]
  if (q.includes('summary') || q.includes('palm')) return VOICE_QA_PRESETS[4]
  if (q.includes('priya') || q.includes('match')) return VOICE_QA_PRESETS[5]

  return {
    id: 'custom-fallback',
    prompt: rawText.trim(),
    spokenReply:
      'Not in simulated sample data. Try Palm Residency maintenance, covered parking, under ₹90 lakh, or Priya.',
    phoneTitle: 'Not in sample data',
    phoneDetail: 'Try tapping one of the suggested broker questions above.',
    propertyId: null,
  }
}

export function VoiceRecallView({
  onVoiceTrigger,
  activeResult,
  isListening,
  onOpenPropertyById,
  onOpenMatchesTab,
}) {
  const [customInput, setCustomInput] = useState('')
  const current = activeResult || VOICE_QA_PRESETS[0]

  function handleMicTap() {
    const idx = VOICE_QA_PRESETS.findIndex((p) => p.id === current.id)
    const next = VOICE_QA_PRESETS[(idx + 1) % VOICE_QA_PRESETS.length]
    onVoiceTrigger(next)
  }

  function handleCustomSubmit(e) {
    e.preventDefault()
    const matched = matchCustomQuery(customInput)
    if (!matched) return
    setCustomInput('')
    onVoiceTrigger(matched)
  }

  return (
    <div className="space-y-4">
      {/* Tap-to-ask Voice Hero */}
      <div className="rounded-[24px] border border-purple-200/80 bg-gradient-to-br from-[#F5F3FF] to-[#EDE9FE] p-5 text-center text-neutral-950">
        <button
          type="button"
          onClick={handleMicTap}
          aria-label="Tap to simulate Hey Echo voice recall"
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full transition-all ${
            isListening
              ? 'bg-purple-900 text-white scale-105 ring-4 ring-purple-300'
              : 'bg-purple-700 text-white hover:bg-purple-800'
          }`}
        >
          <Mic className="h-7 w-7" />
        </button>

        <p className="mt-3 text-base font-bold text-neutral-950">
          {isListening ? 'Listening (simulated)...' : 'Tap mic or pick a question'}
        </p>
        <p className="mt-1 text-sm text-neutral-600">
          Prewritten Echo answers · No microphone permission needed
        </p>
      </div>

      {/* Active Result Card */}
      <div className="rounded-[24px] bg-[#F5F5F7] p-4 space-y-3">
        <div className="rounded-2xl bg-white p-3.5">
          <p className="text-sm font-medium text-neutral-500">You asked</p>
          <p className="mt-0.5 text-base font-semibold text-neutral-950">
            &ldquo;{current.prompt}&rdquo;
          </p>
        </div>

        <div className="rounded-2xl bg-teal-900 p-3.5 text-white">
          <p className="flex items-center gap-2 text-sm font-medium text-teal-200">
            <Volume2 className="h-4 w-4" />
            Echo (spoken aloud)
          </p>
          <p className="mt-0.5 text-base font-semibold">&ldquo;{current.spokenReply}&rdquo;</p>
        </div>

        <div className="rounded-2xl bg-white p-3.5">
          <p className="text-base font-bold text-neutral-950">{current.phoneTitle}</p>
          <p className="mt-1 text-sm text-neutral-600">{current.phoneDetail}</p>

          {current.propertyId && (
            <button
              type="button"
              onClick={() => onOpenPropertyById(current.propertyId)}
              className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-full bg-neutral-950 px-5 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              Open property report
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {current.opensTab === 'matches' && (
            <button
              type="button"
              onClick={onOpenMatchesTab}
              className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-full bg-neutral-950 px-5 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              View Priya&rsquo;s matches
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Tappable Suggested Questions */}
      <div className="space-y-2">
        <p className="text-base font-bold text-neutral-950">Suggested questions</p>
        {VOICE_QA_PRESETS.map((preset) => {
          const active = current.id === preset.id
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onVoiceTrigger(preset)}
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
      </div>

      {/* Type Simulated Question */}
      <form onSubmit={handleCustomSubmit} className="flex items-center gap-2">
        <input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          placeholder="Or type a question..."
          aria-label="Type a simulated voice question"
          className="min-h-12 flex-1 rounded-full border border-neutral-300 bg-white px-4 text-base text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send simulated question"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-white hover:bg-neutral-800"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  )
}

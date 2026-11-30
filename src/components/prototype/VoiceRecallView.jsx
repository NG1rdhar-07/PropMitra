import { useState } from 'react'
import { ArrowRight, Mic, Send, Sparkles, Volume2 } from 'lucide-react'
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
      'That detail is not in the simulated sample data. Try asking about Palm Residency maintenance, covered parking, properties under ₹90 lakh, or Priya’s match.',
    phoneTitle: 'Not in simulated sample data',
    phoneDetail:
      'Available topics: Palm Residency, Lakeview Heights, Cedar Grove, Green Valley, covered parking, under ₹90 lakh, or Priya.',
    propertyId: null,
  }
}

export function VoiceRecallView({
  onVoiceResult,
  onOpenPropertyById,
  onOpenMatchTab,
}) {
  const [selectedPreset, setSelectedPreset] = useState(VOICE_QA_PRESETS[0])
  const [isListening, setIsListening] = useState(false)
  const [customInput, setCustomInput] = useState('')

  function triggerPreset(preset) {
    setIsListening(true)
    setTimeout(() => {
      setIsListening(false)
      setSelectedPreset(preset)
      onVoiceResult(preset.prompt, preset.spokenReply)
    }, 450)
  }

  function handleMicTap() {
    // Cycles to the next preset when tapping the mic button
    const currentIdx = VOICE_QA_PRESETS.findIndex((p) => p.id === selectedPreset?.id)
    const nextPreset = VOICE_QA_PRESETS[(currentIdx + 1) % VOICE_QA_PRESETS.length]
    triggerPreset(nextPreset)
  }

  function handleCustomSubmit(e) {
    e.preventDefault()
    const matched = matchCustomQuery(customInput)
    if (!matched) return
    setCustomInput('')
    triggerPreset(matched)
  }

  return (
    <div className="space-y-3">
      {/* Mic Hero Card */}
      <div className="rounded-2xl bg-slate-900 text-white p-4 text-center">
        <button
          type="button"
          onClick={handleMicTap}
          aria-label="Simulate Echo voice recall"
          className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full transition-all ${
            isListening
              ? 'bg-amber-500 text-slate-950 scale-105 ring-4 ring-amber-400/30'
              : 'bg-teal-600 text-white hover:bg-teal-500'
          }`}
        >
          <Mic className="h-6 w-6" />
        </button>
        <p className="mt-2.5 text-xs font-semibold text-white">
          {isListening ? 'Listening (simulated)...' : 'Tap mic or pick a question below'}
        </p>
        <p className="mt-0.5 text-[11px] text-slate-400">
          No microphone permission needed · Prewritten deterministic replies
        </p>
      </div>

      {/* Transcript & Reply Card */}
      {selectedPreset && (
        <div className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2.5 shadow-xs">
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Transcript
            </span>
            <p className="mt-0.5 text-xs font-medium text-slate-900">
              &ldquo;{selectedPreset.prompt}&rdquo;
            </p>
          </div>

          <div className="rounded-xl bg-teal-50/80 border border-teal-200 p-2.5">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-teal-800">
              <Volume2 className="h-3.5 w-3.5" />
              <span>Echo spoken reply</span>
            </div>
            <p className="mt-0.5 text-xs font-semibold text-teal-950">
              &ldquo;{selectedPreset.spokenReply}&rdquo;
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 p-2.5">
            <p className="text-[11px] font-bold text-slate-900">
              {selectedPreset.phoneTitle}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-600 leading-relaxed">
              {selectedPreset.phoneDetail}
            </p>

            {selectedPreset.propertyId && (
              <button
                type="button"
                onClick={() => onOpenPropertyById(selectedPreset.propertyId)}
                className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 hover:text-teal-800"
              >
                Open full property report
                <ArrowRight className="h-3 w-3" />
              </button>
            )}

            {selectedPreset.opensTab === 'match' && (
              <button
                type="button"
                onClick={onOpenMatchTab}
                className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 hover:text-teal-800"
              >
                View Priya&rsquo;s ranked matches
                <ArrowRight className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Suggested Questions */}
      <div>
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 mb-1.5 px-0.5">
          <Sparkles className="h-3.5 w-3.5 text-teal-700" />
          <span>Suggested broker questions</span>
        </div>
        <div className="space-y-1.5">
          {VOICE_QA_PRESETS.map((preset) => {
            const active = selectedPreset?.id === preset.id
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => triggerPreset(preset)}
                className={`w-full text-left rounded-xl border px-3 py-2 text-[11px] font-medium transition-colors ${
                  active
                    ? 'border-teal-600 bg-teal-50/70 text-teal-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                &ldquo;{preset.prompt}&rdquo;
              </button>
            )
          })}
        </div>
      </div>

      {/* Type a simulated question */}
      <form onSubmit={handleCustomSubmit} className="flex items-center gap-1.5 pt-1">
        <input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          placeholder="Or type a question (e.g. covered parking)..."
          aria-label="Type a simulated voice question"
          className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[11px] text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send simulated question"
          className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 text-white hover:bg-slate-800"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  )
}

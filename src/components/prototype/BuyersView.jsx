import { useCallback, useState } from 'react'
import { Mic, Send, SlidersHorizontal, Sparkles, User } from 'lucide-react'
import { BUYER_PROFILE } from '../../data/sampleData'
import { useSpeechRecognition } from '../../utils/useSpeechRecognition'

export function BuyersView({ buyer, setBuyer, onVoicePreference, onFindMatches }) {
  const [voiceCommand, setVoiceCommand] = useState('')
  const [feedback, setFeedback] = useState('')

  const handleCommandSubmit = useCallback(
    (raw) => {
      const text = raw.trim()
      if (!text) return
      const resultMsg = onVoicePreference(text)
      setFeedback(resultMsg)
      setVoiceCommand('')
    },
    [onVoicePreference]
  )

  const { listening, speechStatus, startListening } = useSpeechRecognition({
    onResult: (transcript) => handleCommandSubmit(transcript),
    onUnsupportedOrDenied: () =>
      handleCommandSubmit('Priya wants 2 BHK under 80 lakh, any parking.'),
  })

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
            onClick={() => {
              setBuyer(BUYER_PROFILE)
              setFeedback('Reset to Priya’s default requirements.')
            }}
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
                setBuyer((b) => ({
                  ...b,
                  budgetMaxLakhs: Number(e.target.value),
                  budgetMinLakhs: Number(e.target.value) <= 85 ? 0 : 75,
                }))
              }
              className="mt-1 min-h-10 w-full bg-transparent text-base font-bold text-neutral-950 focus:outline-none"
            >
              <option value={80}>Up to ₹80 lakh</option>
              <option value={85}>Up to ₹85 lakh</option>
              <option value={95}>₹75L – ₹95L</option>
              <option value={100}>₹75L – ₹1 crore</option>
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

        {/* Update buyer preferences via real mic or command */}
        <div className="rounded-2xl bg-white p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-neutral-900">
              Update preferences by voice
            </p>
            <button
              type="button"
              onClick={startListening}
              aria-label="Speak buyer preferences"
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition-colors ${
                listening
                  ? 'bg-purple-900 text-white ring-2 ring-purple-300'
                  : 'bg-purple-700 text-white hover:bg-purple-800'
              }`}
            >
              <Mic className="h-4 w-4" />
              {listening ? 'Listening...' : 'Speak'}
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleCommandSubmit(voiceCommand)
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={voiceCommand}
              onChange={(e) => setVoiceCommand(e.target.value)}
              placeholder="e.g. Priya wants 2 BHK under 80 lakh"
              aria-label="Update buyer preferences by voice command"
              className="min-h-11 flex-1 rounded-full border border-neutral-300 px-4 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Apply buyer preference command"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-white hover:bg-neutral-800"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                handleCommandSubmit('Priya wants 2 BHK under 80 lakh, any parking.')
              }
              className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-sm font-medium text-neutral-800 hover:bg-neutral-200"
            >
              &ldquo;2 BHK under 80L, any parking&rdquo;
            </button>
            <button
              type="button"
              onClick={() =>
                handleCommandSubmit('Priya wants 3 BHK under 1 crore, covered parking.')
              }
              className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-sm font-medium text-neutral-800 hover:bg-neutral-200"
            >
              &ldquo;3 BHK, ₹1Cr, covered&rdquo;
            </button>
          </div>

          {(feedback || speechStatus) && (
            <p className="text-sm font-semibold text-teal-700">{feedback || speechStatus}</p>
          )}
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

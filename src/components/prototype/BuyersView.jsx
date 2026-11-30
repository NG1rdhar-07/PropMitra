import { useCallback, useMemo, useState } from 'react'
import { Mic, Plus, Search, Send, SlidersHorizontal, Sparkles, User, X } from 'lucide-react'
import { INITIAL_BUYERS } from '../../data/sampleData'
import { useSpeechRecognition } from '../../utils/useSpeechRecognition'

export function BuyersView({
  buyers,
  activeBuyer,
  onSelectBuyer,
  onUpdateBuyer,
  onAddBuyer,
  onResetBuyers,
  onVoicePreference,
  onFindMatches,
}) {
  const [buyerSearch, setBuyerSearch] = useState('')
  const [showNewBuyerForm, setShowNewBuyerForm] = useState(false)
  const [voiceCommand, setVoiceCommand] = useState('')
  const [extraInput, setExtraInput] = useState('')
  const [feedback, setFeedback] = useState('')

  const [newName, setNewName] = useState('')
  const [newCity, setNewCity] = useState('Jaipur')
  const [newBhk, setNewBhk] = useState(2)
  const [newBudget, setNewBudget] = useState(90)
  const [newParking, setNewParking] = useState('Covered')
  const [newPriority, setNewPriority] = useState('Good natural light')
  const [newExtra, setNewExtra] = useState('')

  const filteredBuyers = useMemo(() => {
    const q = buyerSearch.trim().toLowerCase()
    if (!q) return buyers
    return buyers.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q) ||
        `${b.bhk} bhk`.includes(q) ||
        (b.extraRequirements || []).some((e) => e.toLowerCase().includes(q))
    )
  }, [buyers, buyerSearch])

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
      handleCommandSubmit(`${activeBuyer.name} needs a small park in that house`),
  })

  function handleAddExtraBox(e) {
    e.preventDefault()
    const val = extraInput.trim()
    if (!val) return
    const existing = activeBuyer.extraRequirements || []
    if (!existing.some((x) => x.toLowerCase() === val.toLowerCase())) {
      onUpdateBuyer(activeBuyer.id, { extraRequirements: [...existing, val] })
    }
    setExtraInput('')
  }

  function handleRemoveExtra(label) {
    onUpdateBuyer(activeBuyer.id, {
      extraRequirements: (activeBuyer.extraRequirements || []).filter((x) => x !== label),
    })
  }

  function handleCreateBuyer(e) {
    e.preventDefault()
    if (!newName.trim()) return
    const created = {
      id: `buyer-${Date.now()}`,
      name: newName.trim(),
      city: newCity.trim() || 'Jaipur',
      bhk: newBhk,
      budgetMinLakhs: newBudget <= 85 ? 0 : 75,
      budgetMaxLakhs: newBudget,
      budgetLabel: newBudget <= 85 ? `Up to ₹${newBudget} lakh` : `₹75L – ₹${newBudget}L`,
      parking: newParking,
      lightPreference: newPriority.trim() || 'Good natural light',
      extraRequirements: newExtra.trim() ? [newExtra.trim()] : [],
    }
    onAddBuyer(created)
    setNewName('')
    setNewExtra('')
    setShowNewBuyerForm(false)
    setFeedback(`Added buyer ${created.name}.`)
  }

  const extras = activeBuyer.extraRequirements || []

  return (
    <div className="view-enter space-y-4">
      {/* Search Buyers + Add New Buyer */}
      <div className="flex items-center gap-2 min-w-0">
        <div className="relative min-w-0 flex-1">
          <Search className="h-4 w-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={buyerSearch}
            onChange={(e) => setBuyerSearch(e.target.value)}
            placeholder="Search buyers..."
            aria-label="Search buyers"
            className="min-h-12 w-full rounded-full border border-neutral-300 bg-white pl-10 pr-4 text-base text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={() => setShowNewBuyerForm((v) => !v)}
          className="inline-flex min-h-12 shrink-0 items-center gap-1.5 rounded-full bg-neutral-950 px-4 text-sm font-semibold text-white hover:bg-neutral-800 active:scale-95 transition-all"
        >
          <Plus className="h-4 w-4" />
          Add Buyer
        </button>
      </div>

      {/* Buyer Selector Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
        {filteredBuyers.length === 0 ? (
          <span className="text-sm text-neutral-500 px-1">No matching buyers found.</span>
        ) : (
          filteredBuyers.map((b) => {
            const selected = b.id === activeBuyer.id
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => onSelectBuyer(b.id)}
                className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors ${
                  selected
                    ? 'bg-neutral-950 text-white'
                    : 'bg-[#F5F5F7] text-neutral-800 hover:bg-neutral-200'
                }`}
              >
                {b.name} ({b.bhk} BHK)
              </button>
            )
          })
        )}
      </div>

      {/* Add New Buyer Form */}
      {showNewBuyerForm && (
        <form
          onSubmit={handleCreateBuyer}
          className="view-enter rounded-[24px] border border-purple-200 bg-[#F5F3FF] p-4 space-y-3"
        >
          <div className="flex items-center justify-between">
            <p className="text-base font-bold text-neutral-950">New buyer profile</p>
            <button
              type="button"
              onClick={() => setShowNewBuyerForm(false)}
              aria-label="Close new buyer form"
              className="p-1 text-neutral-500 hover:text-neutral-950"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Buyer name *"
              className="min-h-11 w-full min-w-0 rounded-2xl border border-neutral-300 bg-white px-3.5 text-base"
            />
            <input
              type="text"
              value={newCity}
              onChange={(e) => setNewCity(e.target.value)}
              placeholder="City"
              className="min-h-11 w-full min-w-0 rounded-2xl border border-neutral-300 bg-white px-3.5 text-base"
            />
            <select
              value={newBhk}
              onChange={(e) => setNewBhk(Number(e.target.value))}
              className="min-h-11 w-full min-w-0 rounded-2xl border border-neutral-300 bg-white px-3 text-base"
            >
              <option value={2}>2 BHK</option>
              <option value={3}>3 BHK</option>
            </select>
            <select
              value={newBudget}
              onChange={(e) => setNewBudget(Number(e.target.value))}
              className="min-h-11 w-full min-w-0 rounded-2xl border border-neutral-300 bg-white px-3 text-base"
            >
              <option value={80}>Up to ₹80L</option>
              <option value={90}>Up to ₹90L</option>
              <option value={100}>Up to ₹1Cr</option>
            </select>
            <select
              value={newParking}
              onChange={(e) => setNewParking(e.target.value)}
              className="min-h-11 w-full min-w-0 rounded-2xl border border-neutral-300 bg-white px-3 text-base"
            >
              <option value="Covered">Covered parking</option>
              <option value="Any">Any parking</option>
            </select>
            <input
              type="text"
              value={newPriority}
              onChange={(e) => setNewPriority(e.target.value)}
              placeholder="Priority"
              className="min-h-11 w-full min-w-0 rounded-2xl border border-neutral-300 bg-white px-3.5 text-base"
            />
          </div>

          <input
            type="text"
            value={newExtra}
            onChange={(e) => setNewExtra(e.target.value)}
            placeholder="Extra need (e.g. Small park, Near metro)"
            className="min-h-11 w-full rounded-2xl border border-neutral-300 bg-white px-3.5 text-base"
          />

          <button
            type="submit"
            className="flex min-h-12 w-full items-center justify-center rounded-full bg-neutral-950 text-base font-semibold text-white hover:bg-neutral-800"
          >
            Save buyer
          </button>
        </form>
      )}

      {/* Active Buyer Card */}
      <div className="rounded-[24px] bg-[#F5F5F7] p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-950 text-white">
              <User className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-neutral-950">Buyer: {activeBuyer.name}</h2>
              <p className="text-sm text-neutral-600">{activeBuyer.city} · Residential</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onResetBuyers(INITIAL_BUYERS)
              setFeedback('Reset buyers to defaults.')
            }}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-3.5 text-sm font-semibold text-neutral-800 hover:bg-neutral-50"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Reset
          </button>
        </div>

        {/* Requirement Boxes (Configuration, Budget, Parking, Priority + Extra Smart Boxes) */}
        <div className="grid grid-cols-2 gap-2.5">
          <label className="block rounded-2xl bg-white p-3">
            <span className="block text-sm text-neutral-500">Configuration</span>
            <select
              value={activeBuyer.bhk}
              onChange={(e) => onUpdateBuyer(activeBuyer.id, { bhk: Number(e.target.value) })}
              className="mt-1 min-h-10 w-full bg-transparent text-base font-bold text-neutral-950 focus:outline-none"
            >
              <option value={2}>2 BHK</option>
              <option value={3}>3 BHK</option>
            </select>
          </label>

          <label className="block rounded-2xl bg-white p-3">
            <span className="block text-sm text-neutral-500">Max budget</span>
            <select
              value={activeBuyer.budgetMaxLakhs}
              onChange={(e) =>
                onUpdateBuyer(activeBuyer.id, {
                  budgetMaxLakhs: Number(e.target.value),
                  budgetMinLakhs: Number(e.target.value) <= 85 ? 0 : 75,
                })
              }
              className="mt-1 min-h-10 w-full bg-transparent text-base font-bold text-neutral-950 focus:outline-none"
            >
              <option value={80}>Up to ₹80 lakh</option>
              <option value={85}>Up to ₹85 lakh</option>
              <option value={90}>Up to ₹90 lakh</option>
              <option value={95}>₹75L – ₹95L</option>
              <option value={100}>₹75L – ₹1 crore</option>
            </select>
          </label>

          <label className="block rounded-2xl bg-white p-3">
            <span className="block text-sm text-neutral-500">Parking</span>
            <select
              value={activeBuyer.parking}
              onChange={(e) => onUpdateBuyer(activeBuyer.id, { parking: e.target.value })}
              className="mt-1 min-h-10 w-full bg-transparent text-base font-bold text-neutral-950 focus:outline-none"
            >
              <option value="Covered">Covered</option>
              <option value="Any">Any</option>
            </select>
          </label>

          <div className="rounded-2xl bg-white p-3">
            <span className="block text-sm text-neutral-500">Priority</span>
            <span className="mt-1 block text-sm font-bold text-neutral-950">
              {activeBuyer.lightPreference}
            </span>
          </div>

          {extras.map((req) => (
            <div
              key={req}
              className="rounded-2xl bg-white p-3 flex items-start justify-between gap-1.5 border border-purple-200/80"
            >
              <div>
                <span className="block text-sm text-purple-700 font-medium">Added need</span>
                <span className="mt-0.5 block text-sm font-bold text-neutral-950">{req}</span>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveExtra(req)}
                aria-label={`Remove ${req}`}
                className="p-1 text-neutral-400 hover:text-neutral-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Add Custom Requirement Box */}
        <form onSubmit={handleAddExtraBox} className="flex items-center gap-2 min-w-0">
          <input
            type="text"
            value={extraInput}
            onChange={(e) => setExtraInput(e.target.value)}
            placeholder="Add need (e.g. Small park)"
            aria-label="Add buyer requirement box"
            className="min-h-11 min-w-0 flex-1 rounded-full border border-neutral-300 bg-white px-3.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
          />
          <button
            type="submit"
            className="min-h-11 shrink-0 rounded-full border border-neutral-300 bg-white px-3.5 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
          >
            + Add box
          </button>
        </form>

        {/* Update buyer preferences via real mic or command */}
        <div className="rounded-2xl bg-white p-3.5 space-y-2.5 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-neutral-900">Update by voice or text</p>
            <button
              type="button"
              onClick={startListening}
              aria-label="Speak buyer preferences"
              className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition-colors ${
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
            className="flex items-center gap-2 min-w-0"
          >
            <input
              type="text"
              value={voiceCommand}
              onChange={(e) => setVoiceCommand(e.target.value)}
              placeholder={`e.g. ${activeBuyer.name} needs a small park`}
              aria-label="Update buyer preferences by voice command"
              className="min-h-11 min-w-0 flex-1 rounded-full border border-neutral-300 px-3.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Apply buyer preference command"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-white hover:bg-neutral-800"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          {(feedback || speechStatus) && (
            <p className="text-sm font-semibold text-teal-700">{feedback || speechStatus}</p>
          )}
        </div>

        <button
          type="button"
          onClick={onFindMatches}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 text-base font-semibold text-white hover:bg-neutral-800 active:scale-[0.98] transition-all"
        >
          <Sparkles className="h-4 w-4 text-amber-400" />
          Find matches for {activeBuyer.name}
        </button>
      </div>
    </div>
  )
}

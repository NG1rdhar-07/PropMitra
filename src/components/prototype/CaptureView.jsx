import { useState } from 'react'
import {
  ArrowLeft,
  Bath,
  Building2,
  Camera,
  Car,
  Check,
  CheckCircle2,
  FileText,
  Mic,
  Plus,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

const VISIT_SPOT_PRESETS = [
  {
    id: 'balcony-wall',
    label: 'Wall & Balcony Check',
    photoType: 'wall',
    icon: Building2,
    accent: '#B45309',
    isIssue: true,
    brokerLine:
      "Hey Echo, capture image of this balcony. This wall doesn't look good—material looks poor and there is water drainage.",
    echoLine: 'Wall & balcony snapshot saved. Flagged material & water drainage alert.',
    title: 'Sample · Wall & Balcony',
    note: 'Wall material looks poor; water drainage / seepage observed.',
    aiObservation:
      'Sample photo note: surface crack and moisture mark visible in sample frame; verify physically.',
    specUpdate: null,
  },
  {
    id: 'parking',
    label: 'Parking Lot',
    photoType: 'parking',
    icon: Car,
    accent: '#0369A1',
    isIssue: false,
    brokerLine:
      'There is a covered parking lot. Click an image and add it to specifications.',
    echoLine: 'Parking lot snapshot attached. Covered parking added to specs.',
    title: 'Sample · Covered Parking',
    note: 'Covered parking lot available at building.',
    aiObservation: 'Sample photo note: covered parking bay visible in sample frame.',
    specUpdate: { parking: 'Covered' },
  },
  {
    id: 'bathroom',
    label: 'Bathroom Check',
    photoType: 'bathroom',
    icon: Bath,
    accent: '#0284C7',
    isIssue: false,
    brokerLine: 'The bathroom looks nice and well furnished. Take the image.',
    echoLine: 'Bathroom snapshot saved with well-furnished note.',
    title: 'Sample · Bathroom',
    note: 'Bathroom looks nice and well furnished.',
    aiObservation: 'Sample photo note: tiled fixtures and mirror visible in sample frame.',
    specUpdate: null,
  },
]

function nowLabel() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export function CaptureView({ onGenerateReport, onEchoSpeak, onCancel }) {
  const [visitStarted, setVisitStarted] = useState(false)
  const [venueName, setVenueName] = useState('Sunview Enclave, Building 4')
  const [priceLabel, setPriceLabel] = useState('₹84 lakh')
  const [bhk, setBhk] = useState(3)
  const [parking, setParking] = useState('Not recorded')
  const [captures, setCaptures] = useState([])
  const [timeline, setTimeline] = useState([])
  const [snappingId, setSnappingId] = useState(null)
  const [customNote, setCustomNote] = useState('')

  function handleStartVisit() {
    const startLine = `Hey Echo, today I'm visiting ${venueName}.`
    setVisitStarted(true)
    setTimeline([{ time: nowLabel(), text: startLine }])
    onEchoSpeak(
      startLine,
      `Visit started for ${venueName}. Tap any spot below to snap a photo and record notes.`
    )
  }

  function handleSnapPreset(preset) {
    if (snappingId) return
    setSnappingId(preset.id)
    onEchoSpeak(preset.brokerLine, 'Capturing single snapshot...')

    setTimeout(() => {
      const time = nowLabel()
      setSnappingId(null)
      if (preset.specUpdate?.parking) {
        setParking(preset.specUpdate.parking)
      }
      setTimeline((prev) => [...prev, { time, text: preset.brokerLine }])
      setCaptures((prev) => {
        if (prev.some((c) => c.id === preset.id)) return prev
        return [
          ...prev,
          {
            id: preset.id,
            photoType: preset.photoType,
            title: preset.title,
            label: preset.title,
            note: preset.note,
            accent: preset.accent,
            aiObservation: preset.aiObservation,
            isIssue: preset.isIssue,
            time,
          },
        ]
      })
      onEchoSpeak(preset.brokerLine, preset.echoLine)
    }, 600)
  }

  function handleAddCustom(e) {
    e.preventDefault()
    const trimmed = customNote.trim()
    if (!trimmed || snappingId) return
    const customId = `custom-${Date.now()}`
    setSnappingId(customId)
    const brokerLine = `Hey Echo, take an image and note: ${trimmed}`
    onEchoSpeak(brokerLine, 'Capturing single snapshot...')

    setTimeout(() => {
      const time = nowLabel()
      const isIssue = /\b(broken|water|drainage|seepage|leak|poor|bad|crack|damage|noise)\b/i.test(
        trimmed
      )
      setSnappingId(null)
      setTimeline((prev) => [...prev, { time, text: brokerLine }])
      setCaptures((prev) => [
        ...prev,
        {
          id: customId,
          photoType: isIssue ? 'wall' : 'interior',
          title: 'Sample · Visit Snapshot',
          label: 'Sample · Visit Snapshot',
          note: trimmed,
          accent: isIssue ? '#B45309' : '#0F766E',
          aiObservation:
            'Sample photo note: spot captured in sample frame; inspect physically to confirm.',
          isIssue,
          time,
        },
      ])
      setCustomNote('')
      onEchoSpeak(brokerLine, 'Snapshot and note added to this visit report.')
    }, 550)
  }

  function handleFinishVisit() {
    const time = nowLabel()
    const alerts = captures.filter((c) => c.isIssue).map((c) => c.note)
    const numericPrice = Number((priceLabel.match(/\d+/) || [84])[0])

    const newProperty = {
      id: `visit-${Date.now()}`,
      name: venueName.trim() || 'New Site Visit (Sample)',
      shortName: (venueName.trim() || 'New Visit').split(',')[0],
      priceLakhs: numericPrice,
      priceLabel: priceLabel.trim() || 'Not recorded',
      maintenanceMonthly: null,
      maintenanceLabel: 'Not recorded',
      bhk,
      parking,
      notes:
        captures.length > 0
          ? captures.map((c) => c.note).join(' · ')
          : 'Site visit recorded without spot notes',
      visitOrder: 'Just visited',
      reportTimestamp: time,
      photoType: captures[0]?.photoType || 'balcony',
      photoLabel: captures[0]?.title || 'Sample visit snapshot',
      photoAccent: '#0F766E',
      photoObservations:
        captures.length > 0
          ? captures.map((c) => `${c.title}: ${c.note}`)
          : ['No spot photos captured during this simulated visit.'],
      capturedPhotos: captures,
      voiceTimeline: [...timeline, { time, text: 'Please generate the visit report.' }],
      alerts,
      missingOrUnverified: [
        'Monthly maintenance: Not recorded',
        'Carpet / super built-up area: Not recorded',
        'Legal title, RERA & structural condition: Not verified',
      ],
      matchStatus: 'partial',
      matchLabel: 'Partial match',
      matchReasons: [
        `${bhk} BHK matches requested configuration`,
        `${priceLabel} recorded`,
        ...(parking === 'Covered' ? ['Covered parking recorded'] : []),
      ],
      mismatches: [],
      missingForMatch: ['Monthly maintenance: Not recorded'],
    }

    onGenerateReport(newProperty)
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onCancel}
        className="inline-flex min-h-12 items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </button>

      {!visitStarted ? (
        <div className="rounded-[24px] bg-[#F5F5F7] p-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-100 text-purple-800">
              <Mic className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-neutral-950">Start a site visit</h2>
              <p className="text-sm text-neutral-600">Simulated voice + sample photo log</p>
            </div>
          </div>

          <div className="space-y-3">
            <label className="block">
              <span className="text-sm font-semibold text-neutral-700">Venue / Building</span>
              <input
                type="text"
                value={venueName}
                onChange={(e) => setVenueName(e.target.value)}
                className="mt-1 min-h-12 w-full rounded-2xl border border-neutral-300 bg-white px-4 text-base text-neutral-950 focus:border-neutral-950 focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="block">
                <span className="text-sm font-semibold text-neutral-700">Price</span>
                <input
                  type="text"
                  value={priceLabel}
                  onChange={(e) => setPriceLabel(e.target.value)}
                  className="mt-1 min-h-12 w-full rounded-2xl border border-neutral-300 bg-white px-4 text-base text-neutral-950 focus:border-neutral-950 focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-neutral-700">Config</span>
                <select
                  value={bhk}
                  onChange={(e) => setBhk(Number(e.target.value))}
                  className="mt-1 min-h-12 w-full rounded-2xl border border-neutral-300 bg-white px-3 text-base text-neutral-950 focus:border-neutral-950 focus:outline-none"
                >
                  <option value={2}>2 BHK</option>
                  <option value={3}>3 BHK</option>
                </select>
              </label>
            </div>
          </div>

          <button
            type="button"
            onClick={handleStartVisit}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 text-base font-semibold text-white hover:bg-neutral-800"
          >
            <Sparkles className="h-4 w-4 text-purple-300" />
            Start visit with Echo
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-[24px] bg-[#F5F5F7] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-base font-bold text-neutral-950">{venueName}</p>
                <p className="text-sm text-neutral-600">
                  {bhk} BHK · {priceLabel} · Parking: {parking}
                </p>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-neutral-800 shrink-0">
                {captures.length} photos
              </span>
            </div>

            {snappingId && (
              <div className="rounded-2xl bg-purple-100 border border-purple-200 p-3 text-center text-sm font-bold text-purple-950 animate-pulse">
                Capturing single snapshot...
              </div>
            )}

            <p className="text-sm font-medium text-neutral-700">
              Tap a spot to simulate speaking + taking an image:
            </p>

            <div className="space-y-2">
              {VISIT_SPOT_PRESETS.map((preset) => {
                const Icon = preset.icon
                const done = captures.some((c) => c.id === preset.id)
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSnapPreset(preset)}
                    disabled={Boolean(snappingId)}
                    className={`w-full rounded-2xl border p-3.5 text-left transition-colors ${
                      done
                        ? 'border-teal-600 bg-teal-50/70'
                        : 'border-neutral-200 bg-white hover:bg-neutral-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-base font-semibold text-neutral-950">
                        <Icon className="h-4 w-4 text-neutral-800" />
                        {preset.label}
                      </span>
                      {done ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-teal-700 px-2.5 py-0.5 text-sm font-semibold text-white">
                          <Check className="h-3.5 w-3.5" />
                          Saved
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-neutral-700">
                          <Camera className="h-4 w-4" />
                          Snap
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm text-neutral-600 leading-snug">
                      &ldquo;{preset.brokerLine}&rdquo;
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          <form onSubmit={handleAddCustom} className="flex items-center gap-2">
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="Or add custom note + snap..."
              aria-label="Custom site visit observation"
              className="min-h-12 flex-1 rounded-full border border-neutral-300 bg-white px-4 text-base text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Capture custom observation"
              className="inline-flex min-h-12 shrink-0 items-center gap-1.5 rounded-full bg-neutral-950 px-4 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              <Plus className="h-4 w-4" />
              Snap
            </button>
          </form>

          {captures.length > 0 && (
            <div className="rounded-[24px] bg-[#F5F5F7] p-4 space-y-2.5">
              <p className="text-base font-bold text-neutral-950">
                Captured in this visit ({captures.length})
              </p>
              {captures.map((item) => (
                <div key={item.id} className="flex items-start gap-3 rounded-2xl bg-white p-3">
                  <CheckCircle2 className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-neutral-950">{item.title}</p>
                    <p className="text-sm text-neutral-700">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={handleFinishVisit}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 text-base font-semibold text-white hover:bg-neutral-800 transition-colors"
          >
            <FileText className="h-5 w-5" />
            Finish visit &amp; generate report
          </button>
        </div>
      )}

      <div className="rounded-[24px] bg-[#F5F5F7] p-4 flex items-start gap-3 text-sm text-neutral-700">
        <ShieldCheck className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
        <span>Indoor photos always require the owner&rsquo;s or seller&rsquo;s permission.</span>
      </div>
    </div>
  )
}

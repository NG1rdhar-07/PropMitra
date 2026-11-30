import { useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  ChevronDown,
  Clock,
  Download,
  Eye,
  FileText,
  Mic,
  Plus,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react'
import { SamplePropertyVisual } from '../SamplePropertyVisual'
import { useSpeechRecognition } from '../../utils/useSpeechRecognition'
import { generateVisitReportPdf } from '../../utils/pdfReportGenerator'

const QUICK_DETAIL_SPOTS = [
  {
    id: 'wall',
    label: 'Wall defect',
    photoType: 'wall',
    title: 'Sample · Wall Inspection',
    note: 'Wall looks broken; water drainage observed.',
    accent: '#B45309',
    isIssue: true,
    aiObservation:
      'Sample photo note: surface crack/moisture mark visible in sample frame; verify physically.',
  },
  {
    id: 'parking',
    label: 'Parking lot',
    photoType: 'parking',
    title: 'Sample · Covered Parking',
    note: 'Covered parking lot available at building.',
    accent: '#0369A1',
    isIssue: false,
    parking: 'Covered',
    aiObservation: 'Sample photo note: covered parking bay visible in sample frame.',
  },
  {
    id: 'bathroom',
    label: 'Bathroom',
    photoType: 'bathroom',
    title: 'Sample · Bathroom',
    note: 'Bathroom looks nice and well furnished.',
    accent: '#0284C7',
    isIssue: false,
    aiObservation: 'Sample photo note: tiled fixtures visible in sample frame.',
  },
]

export function PropertyReportView({
  property,
  onBack,
  onAddDetail,
  onReportDownloaded,
  onAskEcho,
}) {
  const [showAddForm, setShowAddForm] = useState(false)
  const [noteInput, setNoteInput] = useState('')
  const [attachPhoto, setAttachPhoto] = useState(true)
  const [showMissing, setShowMissing] = useState(false)
  const [pdfPromptOpen, setPdfPromptOpen] = useState(false)
  const [downloadingPdf, setDownloadingPdf] = useState(false)
  const [downloadedNotice, setDownloadedNotice] = useState(false)

  const { listening, startListening } = useSpeechRecognition({
    onResult: (transcript) => setNoteInput(transcript),
    onUnsupportedOrDenied: () =>
      setNoteInput('Balcony wall shows slight dampness near corner.'),
  })

  if (!property) return null

  const timeline = property.voiceTimeline || []
  const alerts = property.alerts || []
  const photos = property.capturedPhotos || []

  function handleCustomAdd(e) {
    e.preventDefault()
    const trimmed = noteInput.trim()
    if (!trimmed) return
    onAddDetail(property.id, {
      note: trimmed,
      attachPhoto,
      photoType: 'interior',
      title: 'Sample · Broker Snapshot',
      accent: '#0F766E',
      isIssue: /\b(broken|water|drainage|seepage|leak|poor|bad|crack|damage|noise)\b/i.test(
        trimmed
      ),
      aiObservation:
        'Sample photo note: interior view captured; inspect physically to confirm details.',
    })
    setNoteInput('')
    setShowAddForm(false)
  }

  function handleQuickSpot(spot) {
    onAddDetail(property.id, {
      note: spot.note,
      attachPhoto: true,
      photoType: spot.photoType,
      title: spot.title,
      accent: spot.accent,
      isIssue: spot.isIssue,
      parkingUpdate: spot.parking,
      aiObservation: spot.aiObservation,
    })
    setShowAddForm(false)
  }

  async function handleDownloadPdf() {
    setDownloadingPdf(true)
    try {
      await generateVisitReportPdf(property)
      if (onReportDownloaded) onReportDownloaded(property)
      setDownloadedNotice(true)
      setTimeout(() => setDownloadedNotice(false), 3500)
    } finally {
      setDownloadingPdf(false)
      setPdfPromptOpen(false)
    }
  }

  return (
    <div className="view-enter space-y-4">
      {/* Top Bar with Add Details inside the apartment */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-12 items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 text-sm font-semibold text-neutral-900 hover:bg-neutral-50 active:scale-[0.98] transition-all"
        >
          <ArrowLeft className="h-4 w-4" />
          Portfolio
        </button>

        <button
          type="button"
          onClick={() => setShowAddForm((v) => !v)}
          className={`inline-flex min-h-12 items-center gap-1.5 rounded-full px-4 text-sm font-semibold active:scale-[0.98] transition-all ${
            showAddForm
              ? 'bg-neutral-200 text-neutral-950'
              : 'bg-neutral-950 text-white hover:bg-neutral-800'
          }`}
        >
          <Plus className="h-4 w-4" />
          Add Details
        </button>
      </div>

      {/* Inline Add Details Drawer */}
      {showAddForm && (
        <div className="view-enter rounded-[24px] border border-purple-200 bg-[#F5F3FF] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-base font-bold text-neutral-950">Add to {property.shortName}</p>
            <button
              type="button"
              onClick={startListening}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition-colors ${
                listening
                  ? 'bg-purple-900 text-white'
                  : 'bg-purple-700 text-white hover:bg-purple-800'
              }`}
            >
              <Mic className="h-4 w-4" />
              {listening ? 'Listening...' : 'Speak'}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {QUICK_DETAIL_SPOTS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => handleQuickSpot(spot)}
                className="min-h-10 rounded-full border border-purple-300 bg-white px-3.5 text-sm font-semibold text-neutral-900 hover:bg-purple-50"
              >
                + {spot.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleCustomAdd} className="space-y-2.5">
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Write observation (e.g. Wall has dampness)..."
              aria-label="Add apartment detail"
              className="min-h-12 w-full rounded-2xl border border-neutral-300 bg-white px-4 text-base text-neutral-950 focus:border-neutral-950 focus:outline-none"
            />
            <div className="flex items-center justify-between gap-2">
              <label className="inline-flex items-center gap-2 text-sm font-medium text-neutral-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={attachPhoto}
                  onChange={(e) => setAttachPhoto(e.target.checked)}
                  className="h-4 w-4 accent-neutral-950"
                />
                Attach sample photo
              </label>

              <button
                type="submit"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-neutral-950 px-5 text-sm font-semibold text-white hover:bg-neutral-800"
              >
                <Camera className="h-4 w-4" />
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Clean Summary Header */}
      <div className="rounded-[24px] bg-[#F5F5F7] p-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-neutral-950 leading-snug">{property.name}</h2>
            <p className="text-sm text-neutral-600 mt-0.5">
              {property.visitOrder}
              {property.reportTimestamp ? ` · Last PDF ${property.reportTimestamp}` : ''}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-neutral-950 px-3.5 py-1.5 text-sm font-bold text-white">
            {property.priceLabel}
          </span>
        </div>

        <div className="grid grid-cols-[0.85fr_1.35fr_0.95fr] gap-2 text-center">
          <div className="rounded-2xl bg-white py-2.5 px-2">
            <span className="block text-sm text-neutral-500">Config</span>
            <span className="text-base font-bold text-neutral-950">{property.bhk} BHK</span>
          </div>
          <div className="rounded-2xl bg-white py-2.5 px-2">
            <span className="block text-sm text-neutral-500">Maint.</span>
            <span
              className={`text-sm font-bold ${
                property.maintenanceLabel === 'Not recorded' ? 'text-amber-800' : 'text-neutral-950'
              }`}
            >
              {property.maintenanceLabel}
            </span>
          </div>
          <div className="rounded-2xl bg-white py-2.5 px-2">
            <span className="block text-sm text-neutral-500">Parking</span>
            <span className="text-sm font-bold text-neutral-950">{property.parking}</span>
          </div>
        </div>

        <p className="rounded-2xl bg-white px-3.5 py-3 text-sm text-neutral-800">
          <span className="font-semibold text-neutral-950">Summary: </span>
          {property.notes}
        </p>
      </div>

      {/* Alerts / Flagged Issues */}
      {alerts.length > 0 && (
        <div className="rounded-[24px] border border-amber-300 bg-amber-50 p-4 space-y-2">
          <div className="flex items-center gap-2 text-base font-bold text-amber-950">
            <AlertTriangle className="h-4 w-4 text-amber-700" />
            <span>Flagged issues ({alerts.length})</span>
          </div>
          <ul className="space-y-1.5">
            {alerts.map((alert, i) => (
              <li key={i} className="text-sm text-amber-950">
                • {alert}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Captured Photos with Title Underneath + Broker Feedback + Sample AI Note */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-base font-bold text-neutral-950">
          <Eye className="h-4 w-4" />
          <span>
            {photos.length > 0
              ? `Site photos & observations (${photos.length})`
              : 'Sample view & observations'}
          </span>
        </div>

        {photos.length > 0 ? (
          <div className="space-y-3">
            {photos.map((item) => (
              <div
                key={item.id}
                className="rounded-[24px] border border-neutral-200 bg-white p-4 space-y-2.5"
              >
                <SamplePropertyVisual
                  property={{
                    ...property,
                    id: item.id,
                    photoType: item.photoType,
                    photoAccent: item.accent,
                    visitOrder: item.time || 'Captured',
                  }}
                  className="h-32 w-full"
                />
                <p className="text-base font-bold text-neutral-950">{item.title || item.label}</p>
                {item.note && <p className="text-sm text-neutral-800">{item.note}</p>}
                {item.aiObservation && (
                  <p className="flex items-start gap-2 rounded-xl bg-[#F5F5F7] px-3 py-2 text-sm text-neutral-600">
                    <Sparkles className="h-4 w-4 text-purple-700 shrink-0 mt-0.5" />
                    <span>{item.aiObservation}</span>
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-[24px] border border-neutral-200 bg-white p-4 space-y-2.5">
            <SamplePropertyVisual property={property} className="h-32 w-full" />
            <p className="text-base font-bold text-neutral-950">{property.photoLabel}</p>
            <ul className="space-y-1.5">
              {property.photoObservations.map((obs, idx) => (
                <li key={idx} className="text-sm text-neutral-700">
                  • {obs}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Sequential Voice Timeline */}
      {timeline.length > 0 && (
        <div className="rounded-[24px] bg-[#F5F5F7] p-4 space-y-2.5">
          <div className="flex items-center gap-2 text-base font-bold text-neutral-950">
            <Clock className="h-4 w-4" />
            <span>Voice timeline ({timeline.length})</span>
          </div>
          <div className="space-y-2">
            {timeline.map((entry, idx) => (
              <div key={idx} className="flex items-start gap-3 rounded-2xl bg-white px-3.5 py-2.5">
                <span className="shrink-0 text-sm font-semibold text-neutral-500">
                  {entry.time}
                </span>
                <p className="text-sm text-neutral-900">&ldquo;{entry.text}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Collapsible Missing or Unverified */}
      <div>
        <button
          type="button"
          onClick={() => setShowMissing((v) => !v)}
          aria-expanded={showMissing}
          className="flex min-h-12 w-full items-center justify-between rounded-[24px] bg-[#F5F5F7] px-4 text-left"
        >
          <span className="text-sm font-bold text-neutral-950">Missing or unverified</span>
          <ChevronDown
            className={`h-4 w-4 text-neutral-700 transition-transform ${
              showMissing ? 'rotate-180' : ''
            }`}
          />
        </button>

        {showMissing && (
          <div className="mt-2 rounded-[24px] border border-neutral-200 bg-white p-4 space-y-2">
            <ul className="space-y-1">
              {property.missingOrUnverified.map((item, idx) => (
                <li key={idx} className="text-sm text-neutral-700">
                  • {item}
                </li>
              ))}
            </ul>
            <p className="pt-2 border-t border-neutral-100 text-sm text-neutral-500 flex items-start gap-2">
              <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
              <span>Does not verify legal title, valuation, dimensions, or structural defects.</span>
            </p>
          </div>
        )}
      </div>

      {/* Generate Report -> Prompts to Download PDF */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => setPdfPromptOpen(true)}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 text-base font-semibold text-white hover:bg-neutral-800 active:scale-[0.98] transition-all"
        >
          <FileText className="h-4 w-4" />
          Generate visit report
        </button>

        {pdfPromptOpen && (
          <div className="view-enter rounded-[24px] border border-purple-200 bg-[#F5F3FF] p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-base font-bold text-neutral-950">Download PDF Report?</p>
                <p className="mt-0.5 text-sm text-neutral-700">
                  Includes {property.shortName}, download timestamp, {photos.length} sample photo(s) with AI notes, broker feedback, issues, and timeline.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPdfPromptOpen(false)}
                aria-label="Dismiss PDF prompt"
                className="p-1.5 text-neutral-500 hover:text-neutral-950"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloadingPdf}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-purple-700 px-5 text-base font-semibold text-white hover:bg-purple-800 disabled:opacity-60 transition-colors"
            >
              <Download className="h-4 w-4" />
              {downloadingPdf ? 'Generating PDF...' : 'Download PDF Report'}
            </button>
          </div>
        )}

        {downloadedNotice && (
          <p className="rounded-2xl bg-teal-50 border border-teal-200 px-4 py-2.5 text-center text-sm font-semibold text-teal-900">
            PDF downloaded ({property.shortName} visit report).
          </p>
        )}

        <button
          type="button"
          onClick={() => onAskEcho(property)}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-neutral-950 bg-white px-6 text-base font-semibold text-neutral-950 hover:bg-neutral-50 active:scale-[0.98] transition-all"
        >
          <Mic className="h-4 w-4" />
          Ask Echo about {property.shortName}
        </button>
      </div>
    </div>
  )
}

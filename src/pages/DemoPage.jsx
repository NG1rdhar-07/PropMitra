import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Camera,
  Car,
  Columns3,
  Home,
  Mic,
  Play,
  RotateCcw,
  Search,
  Square,
  User,
  Volume2,
} from 'lucide-react'
import {
  BUYER_PROFILE,
  CAPTURED_SAMPLE_PROPERTY,
  INITIAL_PROPERTIES,
  VOICE_QA_PRESETS,
} from '../data/sampleData'
import { SamplePropertyVisual } from '../components/SamplePropertyVisual'
import { PropertyReportView } from '../components/prototype/PropertyReportView'
import { CaptureView } from '../components/prototype/CaptureView'
import { VoiceRecallView } from '../components/prototype/VoiceRecallView'
import { BuyersView } from '../components/prototype/BuyersView'
import { MatchView } from '../components/prototype/MatchView'

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: '3bhk', label: '3 BHK' },
  { id: 'covered', label: 'Covered' },
  { id: 'under90', label: 'Under ₹90L' },
]

export function DemoPage() {
  const [properties, setProperties] = useState(INITIAL_PROPERTIES)
  const [buyer, setBuyer] = useState(BUYER_PROFILE)
  const [activeTab, setActiveTab] = useState('portfolio') // 'portfolio' | 'voice' | 'buyers' | 'matches'
  const [showCapture, setShowCapture] = useState(false)
  const [viewingPropertyId, setViewingPropertyId] = useState(null)
  const [matchSubView, setMatchSubView] = useState('ranked') // 'ranked' | 'compare'

  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')

  const [isListening, setIsListening] = useState(false)
  const [activeVoicePreset, setActiveVoicePreset] = useState(VOICE_QA_PRESETS[0])
  const [echoCard, setEchoCard] = useState({
    brokerLine: 'Hey Echo, what was the maintenance at Palm Residency?',
    echoLine: '₹3,200 per month, recorded during your first visit.',
  })

  const [guidedPlaying, setGuidedPlaying] = useState(false)
  const [guidedStepLabel, setGuidedStepLabel] = useState('')
  const timersRef = useRef([])

  function clearGuidedTimers() {
    timersRef.current.forEach((id) => clearTimeout(id))
    timersRef.current = []
  }

  useEffect(() => {
    return () => clearGuidedTimers()
  }, [])

  const alreadyCaptured = useMemo(
    () => properties.some((p) => p.id === CAPTURED_SAMPLE_PROPERTY.id),
    [properties]
  )

  const viewingProperty = useMemo(
    () => properties.find((p) => p.id === viewingPropertyId) || null,
    [properties, viewingPropertyId]
  )

  const filteredProperties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return properties.filter((item) => {
      if (activeFilter === '3bhk' && item.bhk !== 3) return false
      if (activeFilter === 'covered' && item.parking !== 'Covered') return false
      if (activeFilter === 'under90' && item.priceLakhs >= 90) return false

      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q) ||
        item.priceLabel.toLowerCase().includes(q) ||
        item.parking.toLowerCase().includes(q) ||
        `${item.bhk} bhk`.includes(q)
      )
    })
  }, [properties, searchQuery, activeFilter])

  function stopGuidedDemo() {
    clearGuidedTimers()
    setGuidedPlaying(false)
    setGuidedStepLabel('')
    setIsListening(false)
  }

  function handleReset() {
    stopGuidedDemo()
    setProperties(INITIAL_PROPERTIES)
    setBuyer(BUYER_PROFILE)
    setActiveTab('portfolio')
    setShowCapture(false)
    setViewingPropertyId(null)
    setMatchSubView('ranked')
    setSearchQuery('')
    setActiveFilter('all')
    setActiveVoicePreset(VOICE_QA_PRESETS[0])
    setEchoCard({
      brokerLine: 'Hey Echo, what was the maintenance at Palm Residency?',
      echoLine: '₹3,200 per month, recorded during your first visit.',
    })
  }

  function triggerEchoSpeech(brokerLine, echoLine, onComplete) {
    setIsListening(true)
    setEchoCard((prev) => ({ ...prev, brokerLine }))
    const t = setTimeout(() => {
      setIsListening(false)
      setEchoCard({ brokerLine, echoLine })
      if (onComplete) onComplete()
    }, 650)
    timersRef.current.push(t)
  }

  function handleVoiceTrigger(preset) {
    stopGuidedDemo()
    triggerEchoSpeech(preset.prompt, preset.spokenReply, () => {
      setActiveVoicePreset(preset)
    })
  }

  function handleGenerateVisitReport(newProperty) {
    setProperties((prev) => [newProperty, ...prev])
    setShowCapture(false)
    setViewingPropertyId(newProperty.id)
    setActiveTab('portfolio')
    setEchoCard({
      brokerLine: 'Hey Echo, generate the visit report and save it to my portfolio.',
      echoLine: `Report ready for ${newProperty.shortName} with ${newProperty.capturedPhotos?.length || 0} photos. Added to your portfolio.`,
    })
  }

  function handleOpenProperty(property) {
    stopGuidedDemo()
    setShowCapture(false)
    setViewingPropertyId(property.id)
    setActiveTab('portfolio')
  }

  function startGuidedDemo() {
    if (guidedPlaying) {
      stopGuidedDemo()
      return
    }
    handleReset()
    setGuidedPlaying(true)

    // Step 1: Capture
    setGuidedStepLabel('1/5 · Capture')
    setActiveTab('portfolio')
    setShowCapture(true)
    triggerEchoSpeech(
      'Hey Echo, add this property to my portfolio.',
      'Captured Sunview Enclave (₹84 lakh, 3 BHK). Maintenance is Not recorded.',
      () => {
        setProperties((prev) =>
          prev.some((p) => p.id === CAPTURED_SAMPLE_PROPERTY.id)
            ? prev
            : [CAPTURED_SAMPLE_PROPERTY, ...prev]
        )
        setShowCapture(false)
        setViewingPropertyId(CAPTURED_SAMPLE_PROPERTY.id)
      }
    )

    // Step 2: Voice Recall (Palm Residency ₹3,200)
    timersRef.current.push(
      setTimeout(() => {
        setGuidedStepLabel('2/5 · Recall')
        setViewingPropertyId(null)
        setActiveTab('voice')
        const palmPreset = VOICE_QA_PRESETS[0]
        triggerEchoSpeech(palmPreset.prompt, palmPreset.spokenReply, () => {
          setActiveVoicePreset(palmPreset)
        })
      }, 3200)
    )

    // Step 3: Buyer Match (Priya)
    timersRef.current.push(
      setTimeout(() => {
        setGuidedStepLabel('3/5 · Match')
        setActiveTab('matches')
        setMatchSubView('ranked')
        triggerEchoSpeech(
          "Hey Echo, find properties in my portfolio that match Priya's requirements.",
          'Palm Residency is the strongest match for Priya. Full comparison is on your phone.'
        )
      }, 6800)
    )

    // Step 4: Comparison
    timersRef.current.push(
      setTimeout(() => {
        setGuidedStepLabel('4/5 · Compare')
        setActiveTab('matches')
        setMatchSubView('compare')
      }, 10200)
    )

    // Step 5: Complete
    timersRef.current.push(
      setTimeout(() => {
        setGuidedStepLabel('5/5 · WhatsApp draft ready')
        setGuidedPlaying(false)
      }, 12500)
    )
  }

  return (
    <div className="min-h-dvh bg-white md:bg-[#F5F5F7] text-[#0A0A0A]">
      <div className="mx-auto flex min-h-dvh w-full md:max-w-[480px] flex-col bg-white md:shadow-sm">
        {/* Slim Native-App Top Bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-1.5 border-b border-neutral-200 bg-white/95 px-3 backdrop-blur-md">
          <div className="flex items-center gap-1 shrink-0">
            <Link
              to="/"
              aria-label="Back to landing page"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-neutral-800 hover:bg-neutral-100"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <span className="text-base font-bold text-neutral-950 whitespace-nowrap">PropMitra</span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <span className="rounded-full bg-[#F5F5F7] px-2.5 py-1 text-sm font-medium text-neutral-700 whitespace-nowrap">
              Concept · simulated data
            </span>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset simulated data"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Pinned Compact Echo Card (Clean Light Lavender Shade) */}
        <div className="px-5 pt-3">
          <div className="rounded-[24px] border border-purple-200/80 bg-gradient-to-br from-[#F5F3FF] to-[#EDE9FE] p-4 text-neutral-950 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {isListening ? (
                  <div className="flex items-center gap-1 h-5" aria-label="Echo listening">
                    {[0, 1, 2, 3, 4].map((bar) => (
                      <span
                        key={bar}
                        className="echo-bar w-1 h-4 rounded-full bg-purple-600"
                        style={{ animationDelay: `${bar * 100}ms` }}
                      />
                    ))}
                  </div>
                ) : (
                  <Mic className="h-4 w-4 text-purple-700 shrink-0" />
                )}
                <span className="text-sm font-semibold text-purple-950">
                  {isListening
                    ? 'Listening...'
                    : guidedStepLabel || 'Dash Echo · Audio'}
                </span>
              </div>

              <button
                type="button"
                onClick={startGuidedDemo}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-purple-700 px-3.5 text-sm font-semibold text-white hover:bg-purple-800 shrink-0 transition-colors"
              >
                {guidedPlaying ? (
                  <>
                    <Square className="h-3.5 w-3.5 fill-current" />
                    Stop
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Play guided demo
                  </>
                )}
              </button>
            </div>

            <p className="text-sm text-neutral-700 leading-snug">
              <span className="font-medium text-neutral-900">You: </span>&ldquo;{echoCard.brokerLine}&rdquo;
            </p>

            <div className="flex items-start gap-2 rounded-2xl border border-purple-200/70 bg-white/90 px-3.5 py-2.5">
              <Volume2 className="h-4 w-4 text-purple-700 shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-purple-950 leading-snug">
                <span className="text-neutral-600 font-normal">Echo (spoken aloud): </span>
                &ldquo;{echoCard.echoLine}&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Main Screen Body */}
        <main className="flex-1 px-5 pt-4 pb-28">
          {/* PORTFOLIO TAB */}
          {activeTab === 'portfolio' && showCapture && (
            <CaptureView
              onGenerateReport={handleGenerateVisitReport}
              onEchoSpeak={(brokerLine, echoLine) => {
                setEchoCard({ brokerLine, echoLine })
              }}
              onCancel={() => setShowCapture(false)}
            />
          )}

          {activeTab === 'portfolio' && !showCapture && viewingProperty && (
            <PropertyReportView
              property={viewingProperty}
              onBack={() => setViewingPropertyId(null)}
              onAskEcho={(prop) => {
                setViewingPropertyId(null)
                setActiveTab('voice')
                triggerEchoSpeech(
                  `Generate the property summary for ${prop.shortName}.`,
                  `${prop.name} is ${prop.priceLabel}, ${prop.bhk} BHK, maintenance ${prop.maintenanceLabel}.`
                )
              }}
            />
          )}

          {activeTab === 'portfolio' && !showCapture && !viewingProperty && (
            <div className="space-y-4">
              {/* Search + Capture button */}
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="h-4 w-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search properties..."
                    aria-label="Search saved properties"
                    className="min-h-12 w-full rounded-full border border-neutral-300 bg-white pl-10 pr-4 text-base text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    stopGuidedDemo()
                    setShowCapture(true)
                  }}
                  aria-label="Simulate Echo property capture"
                  className="inline-flex min-h-12 shrink-0 items-center gap-1.5 rounded-full bg-neutral-950 px-4 text-sm font-semibold text-white hover:bg-neutral-800"
                >
                  <Camera className="h-4 w-4" />
                  Capture
                </button>
              </div>

              {/* Filter Chips */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                {FILTER_OPTIONS.map((filter) => {
                  const isActive = activeFilter === filter.id
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setActiveFilter(filter.id)}
                      className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-neutral-950 text-white'
                          : 'bg-[#F5F5F7] text-neutral-800 hover:bg-neutral-200'
                      }`}
                    >
                      {filter.label}
                    </button>
                  )
                })}
              </div>

              {/* Property Cards */}
              {filteredProperties.length === 0 ? (
                <div className="rounded-[24px] bg-[#F5F5F7] p-6 text-center">
                  <p className="text-base font-bold text-neutral-900">No matching properties</p>
                  <p className="mt-1 text-sm text-neutral-600">
                    Clear your search or switch filter chips.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredProperties.map((property) => (
                    <button
                      key={property.id}
                      type="button"
                      onClick={() => handleOpenProperty(property)}
                      className="w-full text-left rounded-[24px] border border-neutral-200 bg-white p-4 hover:border-neutral-400 transition-colors space-y-3"
                    >
                      <SamplePropertyVisual property={property} className="h-32 w-full" />

                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-bold text-neutral-950 leading-snug">
                          {property.name}
                        </h3>
                        <span className="shrink-0 rounded-full bg-[#F5F5F7] px-3 py-1 text-sm font-bold text-neutral-950">
                          {property.priceLabel}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-600">
                        <span className="font-medium text-neutral-900">{property.bhk} BHK</span>
                        <span
                          className={
                            property.maintenanceLabel === 'Not recorded'
                              ? 'font-semibold text-amber-800'
                              : ''
                          }
                        >
                          Maint: {property.maintenanceLabel}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Car className="h-4 w-4" />
                          {property.parking}
                        </span>
                      </div>

                      <p className="text-sm text-neutral-600">{property.notes}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* VOICE TAB */}
          {activeTab === 'voice' && (
            <VoiceRecallView
              onVoiceTrigger={handleVoiceTrigger}
              activeResult={activeVoicePreset}
              isListening={isListening}
              onOpenPropertyById={(id) => {
                const found = properties.find((p) => p.id === id)
                if (found) handleOpenProperty(found)
              }}
              onOpenMatchesTab={() => {
                stopGuidedDemo()
                setActiveTab('matches')
              }}
            />
          )}

          {/* BUYERS TAB */}
          {activeTab === 'buyers' && (
            <BuyersView
              buyer={buyer}
              setBuyer={setBuyer}
              onFindMatches={() => {
                stopGuidedDemo()
                setActiveTab('matches')
                setMatchSubView('ranked')
                triggerEchoSpeech(
                  `Hey Echo, find properties in my portfolio that match ${buyer.name}'s requirements.`,
                  `Updated matches for ${buyer.name} on your phone.`
                )
              }}
            />
          )}

          {/* MATCHES TAB */}
          {activeTab === 'matches' && (
            <MatchView
              properties={properties}
              buyer={buyer}
              subView={matchSubView}
              setSubView={setMatchSubView}
              onRunMatchVoice={(brokerLine, echoLine) => {
                stopGuidedDemo()
                triggerEchoSpeech(brokerLine, echoLine)
              }}
              onOpenProperty={handleOpenProperty}
            />
          )}
        </main>

        {/* Native-App Fixed Bottom Tab Bar */}
        <nav
          aria-label="PropMitra app tabs"
          className="fixed bottom-0 inset-x-0 z-40 border-t border-neutral-200 bg-white/95 backdrop-blur-md"
        >
          <div className="mx-auto grid w-full md:max-w-[480px] grid-cols-4 px-2 py-1.5">
            {[
              { id: 'portfolio', label: 'Portfolio', icon: Home },
              { id: 'voice', label: 'Voice', icon: Mic },
              { id: 'buyers', label: 'Buyers', icon: User },
              { id: 'matches', label: 'Matches', icon: Columns3 },
            ].map((tab) => {
              const Icon = tab.icon
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    stopGuidedDemo()
                    setActiveTab(tab.id)
                    if (tab.id !== 'portfolio') {
                      setShowCapture(false)
                      setViewingPropertyId(null)
                    }
                  }}
                  className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-2xl text-sm font-semibold transition-colors ${
                    active ? 'text-neutral-950 bg-[#F5F5F7]' : 'text-neutral-500 hover:text-neutral-900'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </nav>
      </div>
    </div>
  )
}

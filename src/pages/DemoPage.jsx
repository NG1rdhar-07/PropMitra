import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Car,
  Columns3,
  Home,
  Mic,
  Play,
  RotateCcw,
  Search,
  Square,
  User,
} from 'lucide-react'
import {
  BUYER_PROFILE,
  CAPTURED_SAMPLE_PROPERTY,
  INITIAL_PROPERTIES,
  VOICE_QA_PRESETS,
} from '../data/sampleData'
import { SamplePropertyVisual } from '../components/SamplePropertyVisual'
import { PropertyReportView } from '../components/prototype/PropertyReportView'
import { VoiceRecallView } from '../components/prototype/VoiceRecallView'
import { BuyersView } from '../components/prototype/BuyersView'
import { MatchView } from '../components/prototype/MatchView'
import { parseSimulatedVoiceCommand } from '../utils/voiceCommandParser'

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: '3bhk', label: '3 BHK' },
  { id: 'covered', label: 'Covered' },
  { id: 'under90', label: 'Under ₹90L' },
]

export function DemoPage() {
  const [properties, setProperties] = useState(INITIAL_PROPERTIES)
  const [buyer, setBuyer] = useState(BUYER_PROFILE)
  const [activeTab, setActiveTab] = useState('portfolio')
  const [viewingPropertyId, setViewingPropertyId] = useState(null)
  const [matchSubView, setMatchSubView] = useState('ranked')

  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')

  const [isListening, setIsListening] = useState(false)
  const [activeEcho, setActiveEcho] = useState({
    prompt: VOICE_QA_PRESETS[0].prompt,
    spokenReply: VOICE_QA_PRESETS[0].spokenReply,
    phoneTitle: VOICE_QA_PRESETS[0].phoneTitle,
    phoneDetail: VOICE_QA_PRESETS[0].phoneDetail,
    propertyId: VOICE_QA_PRESETS[0].propertyId,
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
    setViewingPropertyId(null)
    setMatchSubView('ranked')
    setSearchQuery('')
    setActiveFilter('all')
    setActiveEcho({
      prompt: VOICE_QA_PRESETS[0].prompt,
      spokenReply: VOICE_QA_PRESETS[0].spokenReply,
      phoneTitle: VOICE_QA_PRESETS[0].phoneTitle,
      phoneDetail: VOICE_QA_PRESETS[0].phoneDetail,
      propertyId: VOICE_QA_PRESETS[0].propertyId,
    })
  }

  function handleAddDetailToProperty(targetId, detail) {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setProperties((prev) =>
      prev.map((p) => {
        if (p.id !== targetId) return p
        const nextPhotos = detail.attachPhoto
          ? [
              ...(p.capturedPhotos || []),
              {
                id: `det-${Date.now()}`,
                photoType: detail.photoType || 'interior',
                title: detail.title || 'Sample · Broker Snapshot',
                note: detail.note,
                accent: detail.accent || '#0F766E',
                aiObservation: detail.aiObservation,
                time,
              },
            ]
          : p.capturedPhotos || []

        const nextAlerts = detail.isIssue
          ? [...(p.alerts || []), detail.note]
          : p.alerts || []

        const nextTimeline = [
          ...(p.voiceTimeline || []),
          { time, text: detail.brokerLine || detail.note },
        ]

        return {
          ...p,
          parking: detail.parkingUpdate || p.parking,
          notes:
            p.notes && !p.notes.includes(detail.note)
              ? `${p.notes} · ${detail.note}`
              : detail.note,
          capturedPhotos: nextPhotos,
          alerts: nextAlerts,
          voiceTimeline: nextTimeline,
        }
      })
    )
  }

  function handleVoiceInput(rawText) {
    const text = rawText.trim()
    if (!text) return
    stopGuidedDemo()
    setIsListening(true)

    const targetProperty = viewingProperty || properties[0]
    const parsed = parseSimulatedVoiceCommand(text, targetProperty)

    const t = setTimeout(() => {
      setIsListening(false)

      if (parsed.type === 'recall_preset') {
        setActiveEcho(parsed.preset)
        return
      }

      if (parsed.type === 'update_buyer') {
        setBuyer((b) => ({ ...b, ...parsed.updates }))
        setActiveEcho({
          prompt: parsed.brokerLine,
          spokenReply: parsed.echoLine,
          phoneTitle: "Updated Priya's requirements",
          phoneDetail: 'Tap View matches to see updated ranking.',
          opensTab: 'matches',
        })
        return
      }

      if (parsed.type === 'new_visit') {
        const newVisitProp = {
          id: `visit-${Date.now()}`,
          name: parsed.venue,
          shortName: parsed.venue.split(',')[0],
          priceLakhs: parsed.priceLakhs,
          priceLabel: parsed.priceLabel,
          maintenanceMonthly: null,
          maintenanceLabel: 'Not recorded',
          bhk: parsed.bhk,
          parking: 'Not recorded',
          notes: 'Site visit started via Echo',
          visitOrder: 'Just visited',
          photoType: 'balcony',
          photoLabel: 'Sample visit snapshot',
          photoAccent: '#6D28D9',
          photoObservations: ['No spot photos captured yet. Open report and tap Add Details.'],
          capturedPhotos: [],
          voiceTimeline: [{ time: parsed.time, text: parsed.brokerLine }],
          alerts: [],
          missingOrUnverified: [
            'Monthly maintenance: Not recorded',
            'Carpet / super built-up area: Not recorded',
            'Legal title, RERA & structural condition: Not verified',
          ],
          matchStatus: 'partial',
          matchLabel: 'Partial match',
          matchReasons: [`${parsed.bhk} BHK`],
          mismatches: [],
          missingForMatch: ['Monthly maintenance: Not recorded'],
        }
        setProperties((prev) => [newVisitProp, ...prev])
        setActiveEcho({
          prompt: parsed.brokerLine,
          spokenReply: parsed.echoLine,
          phoneTitle: `Added ${newVisitProp.name}`,
          phoneDetail: 'Opened in Portfolio. Tap Open report to add photos and details.',
          propertyId: newVisitProp.id,
        })
        return
      }

      if (parsed.type === 'capture_observation') {
        handleAddDetailToProperty(targetProperty.id, {
          note: parsed.photo.note,
          brokerLine: parsed.brokerLine,
          attachPhoto: true,
          photoType: parsed.photo.photoType,
          title: parsed.photo.title,
          accent: parsed.photo.accent,
          isIssue: parsed.isIssue,
          parkingUpdate: parsed.parkingUpdate,
          aiObservation: parsed.photo.aiObservation,
        })
        setActiveEcho({
          prompt: parsed.brokerLine,
          spokenReply: parsed.echoLine,
          phoneTitle: `${targetProperty.shortName} updated`,
          phoneDetail: parsed.photo.note,
          propertyId: targetProperty.id,
        })
        return
      }

      if (parsed.type === 'generate_report') {
        setProperties((prev) =>
          prev.map((p) =>
            p.id === targetProperty.id
              ? {
                  ...p,
                  reportTimestamp: parsed.time,
                  voiceTimeline: [
                    ...(p.voiceTimeline || []),
                    { time: parsed.time, text: parsed.brokerLine },
                  ],
                }
              : p
          )
        )
        setActiveEcho({
          prompt: parsed.brokerLine,
          spokenReply: parsed.echoLine,
          phoneTitle: `${targetProperty.shortName} report ready`,
          phoneDetail: `Compiled at ${parsed.time}.`,
          propertyId: targetProperty.id,
        })
        return
      }

      handleAddDetailToProperty(targetProperty.id, {
        note: parsed.note,
        brokerLine: parsed.brokerLine,
        attachPhoto: false,
        isIssue: parsed.isIssue,
      })
      setActiveEcho({
        prompt: parsed.brokerLine,
        spokenReply: parsed.echoLine,
        phoneTitle: `${targetProperty.shortName} note added`,
        phoneDetail: parsed.note,
        propertyId: targetProperty.id,
      })
    }, 500)

    timersRef.current.push(t)
  }

  function handleBuyerVoicePreference(text) {
    const parsed = parseSimulatedVoiceCommand(`Priya ${text}`, null)
    if (parsed.type === 'update_buyer' && Object.keys(parsed.updates).length > 0) {
      setBuyer((b) => ({ ...b, ...parsed.updates }))
      return parsed.echoLine
    }
    return 'Try saying e.g. "2 BHK under 80 lakh, any parking".'
  }

  function handleOpenProperty(property) {
    stopGuidedDemo()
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

    // 1. Add sample capture & open report
    setGuidedStepLabel('1/5 · Added Sunview Enclave')
    setProperties((prev) =>
      prev.some((p) => p.id === CAPTURED_SAMPLE_PROPERTY.id)
        ? prev
        : [CAPTURED_SAMPLE_PROPERTY, ...prev]
    )
    setActiveTab('portfolio')
    setViewingPropertyId(CAPTURED_SAMPLE_PROPERTY.id)

    // 2. Voice recall
    timersRef.current.push(
      setTimeout(() => {
        setGuidedStepLabel('2/5 · Recall: Palm Residency ₹3,200/mo')
        setViewingPropertyId(null)
        setActiveTab('voice')
        setActiveEcho(VOICE_QA_PRESETS[0])
      }, 2800)
    )

    // 3. Buyer match
    timersRef.current.push(
      setTimeout(() => {
        setGuidedStepLabel('3/5 · Ranked matches for Priya')
        setActiveTab('matches')
        setMatchSubView('ranked')
      }, 5800)
    )

    // 4. Compare + Draft
    timersRef.current.push(
      setTimeout(() => {
        setGuidedStepLabel('4/5 · Side-by-side comparison')
        setActiveTab('matches')
        setMatchSubView('compare')
      }, 8800)
    )

    // 5. Done
    timersRef.current.push(
      setTimeout(() => {
        setGuidedStepLabel('5/5 · WhatsApp draft ready')
        setGuidedPlaying(false)
      }, 11000)
    )
  }

  const showPortfolioList = activeTab === 'portfolio' && !viewingProperty

  return (
    <div className="min-h-dvh bg-white md:bg-[#F5F5F7] text-[#0A0A0A] overflow-x-hidden">
      <div className="mx-auto flex min-h-dvh w-full md:max-w-[480px] flex-col bg-white md:shadow-sm overflow-x-hidden">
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

        {/* Main Screen Body */}
        <main className="flex-1 px-5 pt-4 pb-28">
          {/* Compact status pill ONLY while Guided Demo is actively playing */}
          {(guidedPlaying || guidedStepLabel) && (
            <div className="mb-3 flex items-center justify-between gap-2 rounded-full border border-purple-200 bg-[#F5F3FF] px-4 py-2">
              <span className="text-sm font-semibold text-purple-950 truncate">
                {guidedStepLabel}
              </span>
              {guidedPlaying && (
                <button
                  type="button"
                  onClick={stopGuidedDemo}
                  className="inline-flex items-center gap-1 rounded-full bg-purple-700 px-3 py-1 text-sm font-semibold text-white shrink-0"
                >
                  <Square className="h-3 w-3 fill-current" />
                  Stop
                </button>
              )}
            </div>
          )}

          {/* PORTFOLIO LIST: Small Guided Demo button + Search + Filters + Cards */}
          {showPortfolioList && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h1 className="text-xl font-bold text-neutral-950">Portfolio</h1>
                <button
                  type="button"
                  onClick={startGuidedDemo}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-purple-700 px-3.5 text-sm font-semibold text-white hover:bg-purple-800 transition-colors"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Guided Demo
                </button>
              </div>

              {/* Search Bar (No Capture button here) */}
              <div className="relative">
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

          {/* APARTMENT REPORT VIEW (No purple top box, no Guided Demo) */}
          {activeTab === 'portfolio' && viewingProperty && (
            <PropertyReportView
              property={viewingProperty}
              onBack={() => setViewingPropertyId(null)}
              onAddDetail={handleAddDetailToProperty}
              onGenerateReportBanner={(prop) => {
                const time = new Date().toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })
                setProperties((prev) =>
                  prev.map((item) =>
                    item.id === prop.id ? { ...item, reportTimestamp: time } : item
                  )
                )
              }}
              onAskEcho={(prop) => {
                setViewingPropertyId(null)
                setActiveTab('voice')
                handleVoiceInput(`Generate the property summary for ${prop.shortName}.`)
              }}
            />
          )}

          {/* VOICE TAB (No upper box, single clean mic + pick question) */}
          {activeTab === 'voice' && (
            <VoiceRecallView
              onVoiceInput={handleVoiceInput}
              activeEcho={activeEcho}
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

          {/* BUYERS TAB (No upper box, includes preference voice command) */}
          {activeTab === 'buyers' && (
            <BuyersView
              buyer={buyer}
              setBuyer={setBuyer}
              onVoicePreference={handleBuyerVoicePreference}
              onFindMatches={() => {
                stopGuidedDemo()
                setActiveTab('matches')
                setMatchSubView('ranked')
              }}
            />
          )}

          {/* MATCHES TAB (No upper box, keeps WhatsApp draft intact) */}
          {activeTab === 'matches' && (
            <MatchView
              properties={properties}
              buyer={buyer}
              subView={matchSubView}
              setSubView={setMatchSubView}
              onRunMatchVoice={() => {}}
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

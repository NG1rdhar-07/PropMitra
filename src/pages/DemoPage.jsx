import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  Car,
  Columns3,
  Home,
  Mic,
  Play,
  RotateCcw,
  Search,
  Send,
  Square,
  User,
  X,
} from 'lucide-react'
import {
  INITIAL_BUYERS,
  INITIAL_PROPERTIES,
  VOICE_QA_PRESETS,
} from '../data/sampleData'
import { SamplePropertyVisual } from '../components/SamplePropertyVisual'
import { PropertyReportView } from '../components/prototype/PropertyReportView'
import { VoiceRecallView } from '../components/prototype/VoiceRecallView'
import { BuyersView } from '../components/prototype/BuyersView'
import { MatchView } from '../components/prototype/MatchView'
import { parseSimulatedVoiceCommand } from '../utils/voiceCommandParser'
import { useSpeechRecognition } from '../utils/useSpeechRecognition'
import {
  DURATION,
  EASE_OUT,
  SPRING_INTERACTIVE,
  staggerContainerVariant,
  staggerItemVariant,
} from '../motion/tokens'

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: '3bhk', label: '3 BHK' },
  { id: '2bhk', label: '2 BHK' },
  { id: 'covered', label: 'Covered' },
  { id: 'under90', label: 'Under ₹90L' },
]

export function DemoPage() {
  const prefersReduced = useReducedMotion()
  const [properties, setProperties] = useState(INITIAL_PROPERTIES)
  const [buyers, setBuyers] = useState(INITIAL_BUYERS)
  const [activeBuyerId, setActiveBuyerId] = useState(INITIAL_BUYERS[0].id)
  const [activePropertyId, setActivePropertyId] = useState(INITIAL_PROPERTIES[0].id)
  const [activeTab, setActiveTab] = useState('portfolio')
  const [viewingPropertyId, setViewingPropertyId] = useState(null)
  const [matchSubView, setMatchSubView] = useState('ranked')

  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')

  const [showAddByMic, setShowAddByMic] = useState(false)
  const [addBuildingInput, setAddBuildingInput] = useState('')

  const [isListening, setIsListening] = useState(false)
  const [hasSpokenOnce, setHasSpokenOnce] = useState(false)
  const [activeEcho, setActiveEcho] = useState(null)

  const [guidedPlaying, setGuidedPlaying] = useState(false)
  const [guidedStepLabel, setGuidedStepLabel] = useState('')
  const [autoSentTrigger, setAutoSentTrigger] = useState(0)

  const timerRef = useRef(null)
  const guidedTimersRef = useRef([])

  function clearGuidedTimers() {
    guidedTimersRef.current.forEach((id) => clearTimeout(id))
    guidedTimersRef.current = []
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      clearGuidedTimers()
    }
  }, [])

  const activeBuyer = useMemo(
    () => buyers.find((b) => b.id === activeBuyerId) || buyers[0],
    [buyers, activeBuyerId]
  )

  const viewingProperty = useMemo(
    () => properties.find((p) => p.id === viewingPropertyId) || null,
    [properties, viewingPropertyId]
  )

  const activeTargetProperty = useMemo(
    () =>
      properties.find((p) => p.id === (viewingPropertyId || activePropertyId)) ||
      properties[0],
    [properties, viewingPropertyId, activePropertyId]
  )

  const filteredProperties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return properties.filter((item) => {
      if (activeFilter === '3bhk' && item.bhk !== 3) return false
      if (activeFilter === '2bhk' && item.bhk !== 2) return false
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
    if (timerRef.current) clearTimeout(timerRef.current)
    setProperties(INITIAL_PROPERTIES)
    setBuyers(INITIAL_BUYERS)
    setActiveBuyerId(INITIAL_BUYERS[0].id)
    setActivePropertyId(INITIAL_PROPERTIES[0].id)
    setActiveTab('portfolio')
    setViewingPropertyId(null)
    setMatchSubView('ranked')
    setSearchQuery('')
    setActiveFilter('all')
    setShowAddByMic(false)
    setAddBuildingInput('')
    setIsListening(false)
    setHasSpokenOnce(false)
    setActiveEcho(null)
  }

  function handleUpdateBuyer(buyerId, patch) {
    setBuyers((prev) => prev.map((b) => (b.id === buyerId ? { ...b, ...patch } : b)))
  }

  function handleAddBuyer(newBuyer) {
    setBuyers((prev) => [...prev, newBuyer])
    setActiveBuyerId(newBuyer.id)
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

        const nextAlerts = detail.isIssue ? [...(p.alerts || []), detail.note] : p.alerts || []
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

  const createPropertyFromText = useCallback((rawText) => {
    const text = rawText.trim()
    if (!text) return null
    const parsed = parseSimulatedVoiceCommand(
      /(visiting|add|new)/i.test(text) ? text : `Add building ${text}`,
      null
    )
    const venue = parsed.type === 'new_visit' ? parsed.venue : text
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    const newVisitProp = {
      id: `visit-${Date.now()}`,
      name: venue,
      shortName: venue.split(',')[0],
      priceLakhs: parsed.priceLakhs || 85,
      priceLabel: parsed.priceLabel || 'Not recorded',
      maintenanceMonthly: null,
      maintenanceLabel: 'Not recorded',
      bhk: parsed.bhk || 3,
      parking: parsed.parking || 'Not recorded',
      notes: 'Added to portfolio via voice/input',
      visitOrder: 'Just added',
      photoType: 'balcony',
      photoLabel: 'Sample property view',
      photoAccent: '#6D28D9',
      photoObservations: ['Open report and tap Add Details to capture site observations.'],
      capturedPhotos: [
        {
          id: `init-cap-${Date.now()}`,
          photoType: 'balcony',
          title: 'Sample · Initial Capture',
          note: 'Property added to portfolio.',
          accent: '#6D28D9',
          aiObservation: 'Sample photo note: building exterior captured; inspect inside on site.',
          time,
        },
      ],
      voiceTimeline: [{ time, text }],
      alerts: [],
      missingOrUnverified: [
        'Monthly maintenance: Not recorded',
        'Carpet / super built-up area: Not recorded',
        'Legal title, RERA & structural condition: Not verified',
      ],
    }
    setProperties((prev) => [newVisitProp, ...prev])
    setActivePropertyId(newVisitProp.id)
    return newVisitProp
  }, [])

  const {
    listening: portfolioMicListening,
    speechStatus: portfolioSpeechStatus,
    startListening: startPortfolioMic,
  } = useSpeechRecognition({
    onResult: (transcript) => {
      const added = createPropertyFromText(transcript)
      if (added) {
        setShowAddByMic(false)
        setViewingPropertyId(added.id)
      }
    },
    onUnsupportedOrDenied: () => {
      setAddBuildingInput('Silver Oak, Block 2, 3 BHK, 85 lakh, covered parking')
    },
  })

  function handleVoiceInput(rawText) {
    const text = rawText.trim()
    if (!text) return
    stopGuidedDemo()
    if (timerRef.current) clearTimeout(timerRef.current)
    setIsListening(true)
    setHasSpokenOnce(true)

    const parsed = parseSimulatedVoiceCommand(text, activeTargetProperty, properties, buyers)

    timerRef.current = setTimeout(() => {
      setIsListening(false)

      if (parsed.type === 'recall_preset') {
        if (parsed.preset?.propertyId) {
          setActivePropertyId(parsed.preset.propertyId)
        }
        setActiveEcho(parsed.preset)
        return
      }

      if (parsed.type === 'show_buyer_matches') {
        if (parsed.targetBuyerId) {
          setActiveBuyerId(parsed.targetBuyerId)
        }
        setActiveEcho({
          prompt: parsed.brokerLine,
          spokenReply: parsed.echoLine,
          opensTab: 'matches',
        })
        return
      }

      if (parsed.type === 'update_buyer') {
        const targetBuyer =
          buyers.find((b) => b.id === parsed.targetBuyerId) || activeBuyer
        const existingExtras = targetBuyer.extraRequirements || []
        const newExtras = parsed.updates.addExtras || []
        const mergedExtras = [...existingExtras]
        for (const item of newExtras) {
          if (!mergedExtras.some((e) => e.toLowerCase() === item.toLowerCase())) {
            mergedExtras.push(item)
          }
        }
        const patch = { ...parsed.updates }
        delete patch.addExtras
        if (newExtras.length > 0) patch.extraRequirements = mergedExtras

        setActiveBuyerId(targetBuyer.id)
        handleUpdateBuyer(targetBuyer.id, patch)
        setActiveEcho({
          prompt: parsed.brokerLine,
          spokenReply: parsed.echoLine,
          opensTab: 'matches',
        })
        return
      }

      if (parsed.type === 'new_visit') {
        const added = createPropertyFromText(text)
        setActiveEcho({
          prompt: parsed.brokerLine,
          spokenReply: parsed.echoLine,
          propertyId: added?.id,
        })
        return
      }

      const resolvedPropId = parsed.targetPropertyId || activeTargetProperty.id
      setActivePropertyId(resolvedPropId)

      if (parsed.type === 'capture_observation') {
        handleAddDetailToProperty(resolvedPropId, {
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
          propertyId: resolvedPropId,
        })
        return
      }

      if (parsed.type === 'generate_report') {
        setActiveEcho({
          prompt: parsed.brokerLine,
          spokenReply: parsed.echoLine,
          propertyId: resolvedPropId,
        })
        return
      }

      handleAddDetailToProperty(resolvedPropId, {
        note: parsed.note,
        brokerLine: parsed.brokerLine,
        attachPhoto: false,
        isIssue: parsed.isIssue,
      })
      setActiveEcho({
        prompt: parsed.brokerLine,
        spokenReply: parsed.echoLine,
        propertyId: resolvedPropId,
      })
    }, 450)
  }

  function handleBuyerVoicePreference(text) {
    const parsed = parseSimulatedVoiceCommand(`${activeBuyer.name} ${text}`, null)
    if (parsed.type === 'update_buyer') {
      const existingExtras = activeBuyer.extraRequirements || []
      const newExtras = parsed.updates.addExtras || []
      const mergedExtras = [...existingExtras]
      for (const item of newExtras) {
        if (!mergedExtras.some((e) => e.toLowerCase() === item.toLowerCase())) {
          mergedExtras.push(item)
        }
      }
      const patch = { ...parsed.updates }
      delete patch.addExtras
      if (newExtras.length > 0) patch.extraRequirements = mergedExtras

      if (Object.keys(patch).length > 0) {
        handleUpdateBuyer(activeBuyer.id, patch)
        return parsed.echoLine
      }
    }
    return 'Try e.g. "2 BHK under 80 lakh" or "needs a small park".'
  }

  function handleOpenProperty(property) {
    stopGuidedDemo()
    setActivePropertyId(property.id)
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

    // 1. Capture new property & open report
    setGuidedStepLabel('1/5 · Capture')
    const added = createPropertyFromText('Sunview Enclave, 3 BHK, 84 lakh, covered')
    setActiveTab('portfolio')
    if (added) setViewingPropertyId(added.id)

    // 2. Voice recall (Palm Residency ₹3,200)
    guidedTimersRef.current.push(
      setTimeout(() => {
        setGuidedStepLabel('2/5 · Recall')
        setViewingPropertyId(null)
        setActiveTab('voice')
        setHasSpokenOnce(true)
        setIsListening(true)
        guidedTimersRef.current.push(
          setTimeout(() => {
            setIsListening(false)
            setActiveEcho(VOICE_QA_PRESETS[0])
          }, 600)
        )
      }, 2400)
    )

    // 3. Matching
    guidedTimersRef.current.push(
      setTimeout(() => {
        setGuidedStepLabel('3/5 · Match')
        setActiveTab('matches')
        setMatchSubView('ranked')
      }, 5600)
    )

    // 4. Comparison & WhatsApp Draft typing
    guidedTimersRef.current.push(
      setTimeout(() => {
        setGuidedStepLabel('4/5 · Compare & Draft')
        setActiveTab('matches')
        setMatchSubView('compare')
      }, 8400)
    )

    // 5. Simulated Send Complete
    guidedTimersRef.current.push(
      setTimeout(() => {
        setGuidedStepLabel('5/5 · Sent (simulated)')
        setAutoSentTrigger((n) => n + 1)
        setGuidedPlaying(false)
      }, 11000)
    )
  }

  const showPortfolioList = activeTab === 'portfolio' && !viewingProperty

  return (
    <div className="min-h-dvh bg-white md:bg-[#F5F5F7] text-[#0A0A0A] overflow-x-hidden">
      <div className="mx-auto flex min-h-dvh w-full md:max-w-[480px] flex-col bg-white md:shadow-sm overflow-x-hidden">
        {/* Slim Native-App Top Bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-1 border-b border-neutral-200 bg-white/95 px-2 backdrop-blur-md">
          <div className="flex items-center gap-0.5 shrink-0">
            <Link
              to="/"
              aria-label="Back to landing page"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-neutral-800 hover:bg-neutral-100"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <span className="text-base font-bold text-neutral-950 whitespace-nowrap">PropMitra</span>
          </div>

          <div className="flex items-center gap-0.5 shrink-0">
            <span className="rounded-full bg-[#F5F5F7] px-2 py-1 text-sm font-medium text-neutral-700 whitespace-nowrap">
              Concept · simulated data
            </span>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset simulated data"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Main Screen Body */}
        <main className="flex-1 px-5 pt-4 pb-28">
          {/* Guided demo banner ONLY while actively running */}
          <AnimatePresence>
            {(guidedPlaying || guidedStepLabel) && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: DURATION.fast + 0.1, ease: EASE_OUT }}
                className="mb-3 flex items-center justify-between gap-2 rounded-full border border-purple-200 bg-[#F5F3FF] px-4 py-2"
              >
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
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {/* PORTFOLIO LIST */}
            {showPortfolioList && (
              <motion.div
                key="tab-portfolio-list"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: DURATION.base, ease: EASE_OUT }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h1 className="text-xl font-bold text-neutral-950">Portfolio</h1>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      transition={SPRING_INTERACTIVE}
                      onClick={startGuidedDemo}
                      className="inline-flex min-h-10 items-center gap-1 rounded-full border border-neutral-300 bg-white px-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Play guided demo
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      transition={SPRING_INTERACTIVE}
                      onClick={() => setShowAddByMic((v) => !v)}
                      aria-label="Add new property by voice"
                      className={`inline-flex min-h-10 items-center gap-1 rounded-full px-3.5 text-sm font-semibold transition-colors ${
                        showAddByMic
                          ? 'bg-purple-900 text-white'
                          : 'bg-purple-700 text-white hover:bg-purple-800'
                      }`}
                    >
                      <Mic className="h-4 w-4" />
                      Add Property
                    </motion.button>
                  </div>
                </div>

                {/* Inline Mic / Input Panel to add new building right on Portfolio */}
                <AnimatePresence>
                  {showAddByMic && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: DURATION.base, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <div className="rounded-[24px] border border-purple-200 bg-[#F5F3FF] p-4 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={startPortfolioMic}
                            className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-white transition-colors ${
                              portfolioMicListening
                                ? 'bg-purple-900'
                                : 'bg-purple-700 hover:bg-purple-800'
                            }`}
                          >
                            <Mic className="h-4 w-4" />
                            {portfolioMicListening ? 'Listening...' : 'Speak property details'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowAddByMic(false)}
                            aria-label="Close add property panel"
                            className="p-1 text-neutral-600 hover:text-neutral-950"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        {portfolioSpeechStatus && (
                          <p className="text-sm text-purple-900">{portfolioSpeechStatus}</p>
                        )}

                        <form
                          onSubmit={(e) => {
                            e.preventDefault()
                            const added = createPropertyFromText(addBuildingInput)
                            if (added) {
                              setAddBuildingInput('')
                              setShowAddByMic(false)
                              setViewingPropertyId(added.id)
                            }
                          }}
                          className="flex items-center gap-2 min-w-0"
                        >
                          <input
                            type="text"
                            value={addBuildingInput}
                            onChange={(e) => setAddBuildingInput(e.target.value)}
                            placeholder="e.g. Silver Oak, 3 BHK, 85 lakh, covered"
                            aria-label="New property details"
                            className="min-h-11 min-w-0 flex-1 rounded-full border border-purple-200 bg-white px-4 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-purple-700 focus:outline-none"
                          />
                          <button
                            type="submit"
                            aria-label="Save new property"
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-white hover:bg-neutral-800"
                          >
                            <Send className="h-4 w-4" />
                          </button>
                        </form>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Search Bar */}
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

                {/* Property Cards Staggered */}
                {filteredProperties.length === 0 ? (
                  <div className="rounded-[24px] bg-[#F5F5F7] p-6 text-center">
                    <p className="text-base font-bold text-neutral-900">No matching properties</p>
                    <p className="mt-1 text-sm text-neutral-600">
                      Clear your search or switch filter chips.
                    </p>
                  </div>
                ) : (
                  <motion.div
                    variants={staggerContainerVariant}
                    initial="hidden"
                    animate="visible"
                    className="space-y-3"
                  >
                    {filteredProperties.map((property) => (
                      <motion.button
                        key={property.id}
                        variants={staggerItemVariant}
                        whileTap={prefersReduced ? {} : { scale: 0.98 }}
                        transition={SPRING_INTERACTIVE}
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
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* APARTMENT REPORT VIEW */}
            {activeTab === 'portfolio' && viewingProperty && (
              <PropertyReportView
                key={`report-${viewingProperty.id}`}
                property={viewingProperty}
                onBack={() => setViewingPropertyId(null)}
                onAddDetail={handleAddDetailToProperty}
                onReportDownloaded={(prop) => {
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

            {/* VOICE TAB */}
            {activeTab === 'voice' && (
              <VoiceRecallView
                key="tab-voice"
                properties={properties}
                activePropertyId={activeTargetProperty.id}
                onSelectTargetProperty={(id) => setActivePropertyId(id)}
                onVoiceInput={handleVoiceInput}
                activeEcho={activeEcho}
                isListening={isListening}
                hasSpokenOnce={hasSpokenOnce}
                onOpenPropertyById={(id) => {
                  const found = properties.find((p) => p.id === id)
                  if (found) handleOpenProperty(found)
                }}
                onOpenMatchesTab={() => setActiveTab('matches')}
              />
            )}

            {/* BUYERS TAB */}
            {activeTab === 'buyers' && (
              <motion.div
                key="tab-buyers"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: DURATION.base, ease: EASE_OUT }}
              >
                <BuyersView
                  buyers={buyers}
                  activeBuyer={activeBuyer}
                  onSelectBuyer={(id) => setActiveBuyerId(id)}
                  onUpdateBuyer={handleUpdateBuyer}
                  onAddBuyer={handleAddBuyer}
                  onResetBuyers={(defaults) => {
                    setBuyers(defaults)
                    setActiveBuyerId(defaults[0].id)
                  }}
                  onVoicePreference={handleBuyerVoicePreference}
                  onFindMatches={() => {
                    setActiveTab('matches')
                    setMatchSubView('ranked')
                  }}
                />
              </motion.div>
            )}

            {/* MATCHES TAB */}
            {activeTab === 'matches' && (
              <MatchView
                key="tab-matches"
                properties={properties}
                buyers={buyers}
                buyer={activeBuyer}
                onSelectBuyer={(id) => setActiveBuyerId(id)}
                subView={matchSubView}
                setSubView={setMatchSubView}
                onOpenProperty={handleOpenProperty}
                autoSentTrigger={autoSentTrigger}
              />
            )}
          </AnimatePresence>
        </main>

        {/* Native-App Fixed Bottom Tab Bar with Sliding Active Indicator */}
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
                  className={`relative flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-2xl text-sm font-semibold transition-colors ${
                    active ? 'text-neutral-950' : 'text-neutral-500 hover:text-neutral-900'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="demoBottomTabIndicator"
                      transition={SPRING_INTERACTIVE}
                      className="absolute inset-0 rounded-2xl bg-[#F5F5F7]"
                    />
                  )}
                  <Icon className="relative z-10 h-5 w-5" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </nav>
      </div>
    </div>
  )
}

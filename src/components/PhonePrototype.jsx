import { useMemo, useState } from 'react'
import {
  Camera,
  Car,
  ChevronRight,
  Home,
  Mic,
  RotateCcw,
  Search,
  Sparkles,
  Users,
  Volume2,
  Wifi,
} from 'lucide-react'
import { CAPTURED_SAMPLE_PROPERTY, INITIAL_PROPERTIES } from '../data/sampleData'
import { SamplePropertyVisual } from './SamplePropertyVisual'
import { PropertyReportView } from './prototype/PropertyReportView'
import { CaptureView } from './prototype/CaptureView'
import { VoiceRecallView } from './prototype/VoiceRecallView'
import { MatchView } from './prototype/MatchView'

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: '3bhk', label: '3 BHK' },
  { id: 'covered', label: 'Covered parking' },
  { id: 'under90', label: 'Under ₹90L' },
]

export function PhonePrototype() {
  const [properties, setProperties] = useState(INITIAL_PROPERTIES)
  const [activeTab, setActiveTab] = useState('portfolio')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [viewingPropertyId, setViewingPropertyId] = useState(null)

  const [glassesStatus, setGlassesStatus] = useState({
    brokerLine: 'Hey Echo, show my Jaipur portfolio.',
    echoLine: `${INITIAL_PROPERTIES.length} properties loaded on your phone.`,
  })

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

  function handleReset() {
    setProperties(INITIAL_PROPERTIES)
    setActiveTab('portfolio')
    setSearchQuery('')
    setActiveFilter('all')
    setViewingPropertyId(null)
    setGlassesStatus({
      brokerLine: 'Hey Echo, show my Jaipur portfolio.',
      echoLine: `${INITIAL_PROPERTIES.length} properties loaded on your phone.`,
    })
  }

  function handleOpenProperty(property) {
    setViewingPropertyId(property.id)
    setActiveTab('portfolio')
    setGlassesStatus({
      brokerLine: `Generate the property summary for ${property.shortName}.`,
      echoLine: `${property.name} is ${property.priceLabel}, ${property.bhk} BHK, maintenance ${property.maintenanceLabel}. Full report on your phone.`,
    })
  }

  function handleCaptureComplete() {
    setProperties((prev) => {
      if (prev.some((p) => p.id === CAPTURED_SAMPLE_PROPERTY.id)) return prev
      return [CAPTURED_SAMPLE_PROPERTY, ...prev]
    })
    setViewingPropertyId(CAPTURED_SAMPLE_PROPERTY.id)
    setActiveTab('portfolio')
    setGlassesStatus({
      brokerLine: 'Hey Echo, add this property to my portfolio.',
      echoLine: `Added ${CAPTURED_SAMPLE_PROPERTY.shortName} (sample) at ${CAPTURED_SAMPLE_PROPERTY.priceLabel}. Maintenance is Not recorded.`,
    })
  }

  function handleAskEchoFromReport(property) {
    setActiveTab('voice')
    setViewingPropertyId(null)
    setGlassesStatus({
      brokerLine: `Hey Echo, tell me about ${property.shortName}.`,
      echoLine: `${property.name}: ${property.priceLabel}, ${property.bhk} BHK, ${property.parking} parking.`,
    })
  }

  return (
    <div className="w-full max-w-[400px] mx-auto">
      {/* Top Glasses Strip (Dash Echo voice & open-ear audio only, no AR display) */}
      <div className="mb-3 rounded-2xl bg-slate-900 text-white p-3.5 shadow-md border border-slate-800">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
              Dash Echo Glasses · Audio &amp; Mic
            </span>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2 py-1 text-[11px] font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
            title="Reset simulated state"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>

        <div className="space-y-1.5 text-xs">
          <div className="flex items-start gap-2">
            <Mic className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-slate-200">
              <span className="text-slate-400 font-medium">Broker: </span>
              &ldquo;{glassesStatus.brokerLine}&rdquo;
            </p>
          </div>
          <div className="flex items-start gap-2">
            <Volume2 className="h-3.5 w-3.5 text-teal-400 shrink-0 mt-0.5" />
            <p className="text-teal-200">
              <span className="text-slate-400 font-medium">Echo (aloud): </span>
              &ldquo;{glassesStatus.echoLine}&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Connected Phone Frame */}
      <div className="rounded-[2.25rem] border-[6px] border-slate-900 bg-white shadow-xl overflow-hidden">
        {/* Phone Status Bar */}
        <div className="flex items-center justify-between bg-slate-900 px-5 py-2 text-[11px] font-medium text-white">
          <span>9:41</span>
          <div className="h-3.5 w-20 rounded-full bg-slate-800" aria-hidden="true" />
          <div className="flex items-center gap-1.5 text-slate-300">
            <Wifi className="h-3 w-3" />
            <span>88%</span>
          </div>
        </div>

        {/* App Header + Required Simulated Label */}
        <div className="border-b border-slate-200 bg-[#FAF9F6] px-4 py-2.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-slate-900 leading-tight">PropMitra</p>
              <p className="text-[11px] text-slate-500">Jaipur Residential Portfolio</p>
            </div>
            <span className="rounded-full bg-amber-100 border border-amber-300 px-2.5 py-0.5 text-[10px] font-semibold text-amber-900">
              Concept prototype · simulated data
            </span>
          </div>
        </div>

        {/* Screen Body */}
        <div className="h-[490px] overflow-y-auto bg-[#FAF9F6] px-3.5 py-3">
          {activeTab === 'portfolio' && viewingProperty && (
            <PropertyReportView
              property={viewingProperty}
              onBack={() => setViewingPropertyId(null)}
              onAskEcho={handleAskEchoFromReport}
            />
          )}

          {activeTab === 'portfolio' && !viewingProperty && (
            <div className="space-y-3">
              {/* Search Bar */}
              <div className="relative">
                <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, note, parking, BHK..."
                  aria-label="Search saved properties"
                  className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
                />
              </div>

              {/* Filter Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {FILTER_OPTIONS.map((filter) => {
                  const isActive = activeFilter === filter.id
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setActiveFilter(filter.id)}
                      className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                        isActive
                          ? 'bg-teal-700 text-white'
                          : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {filter.label}
                    </button>
                  )
                })}
              </div>

              {/* Portfolio Count */}
              <div className="flex items-center justify-between text-[11px] text-slate-500 px-0.5">
                <span>
                  Showing {filteredProperties.length} of {properties.length} properties
                </span>
                <span>Tap any property for report</span>
              </div>

              {/* Property List */}
              {filteredProperties.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center">
                  <p className="text-xs font-semibold text-slate-700">No matching properties</p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Try clearing your search or switching filters.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {filteredProperties.map((property) => (
                    <button
                      key={property.id}
                      type="button"
                      onClick={() => handleOpenProperty(property)}
                      className="w-full text-left rounded-2xl border border-slate-200 bg-white p-3 hover:border-teal-600/60 hover:shadow-sm transition-all"
                    >
                      <SamplePropertyVisual property={property} className="h-24 w-full mb-2.5" />

                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-slate-900 leading-snug">
                          {property.name}
                        </h3>
                        <span className="shrink-0 rounded-lg bg-teal-50 px-2 py-0.5 text-xs font-bold text-teal-800">
                          {property.priceLabel}
                        </span>
                      </div>

                      <div className="mt-2 grid grid-cols-3 gap-1.5 text-[11px]">
                        <div className="rounded-lg bg-slate-50 px-2 py-1 border border-slate-100">
                          <span className="block text-[10px] text-slate-400">Config</span>
                          <span className="font-semibold text-slate-800">{property.bhk} BHK</span>
                        </div>
                        <div className="rounded-lg bg-slate-50 px-2 py-1 border border-slate-100">
                          <span className="block text-[10px] text-slate-400">Maint.</span>
                          <span
                            className={`font-semibold ${
                              property.maintenanceLabel === 'Not recorded'
                                ? 'text-amber-700'
                                : 'text-slate-800'
                            }`}
                          >
                            {property.maintenanceLabel}
                          </span>
                        </div>
                        <div className="rounded-lg bg-slate-50 px-2 py-1 border border-slate-100">
                          <span className="block text-[10px] text-slate-400">Parking</span>
                          <span className="font-semibold text-slate-800 inline-flex items-center gap-1">
                            <Car className="h-3 w-3 text-slate-500" />
                            {property.parking}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <p className="text-[11px] text-slate-600 truncate">
                          <span className="font-medium text-slate-700">Note:</span> {property.notes}
                        </p>
                        <ChevronRight className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'capture' && (
            <CaptureView
              alreadyCaptured={alreadyCaptured}
              onCaptureComplete={handleCaptureComplete}
            />
          )}

          {activeTab === 'voice' && (
            <VoiceRecallView
              onVoiceResult={(brokerLine, echoLine) =>
                setGlassesStatus({ brokerLine, echoLine })
              }
              onOpenPropertyById={(id) => {
                const found = properties.find((p) => p.id === id)
                if (found) handleOpenProperty(found)
              }}
              onOpenMatchTab={() => {
                setActiveTab('match')
                setViewingPropertyId(null)
              }}
            />
          )}

          {activeTab === 'match' && (
            <MatchView
              properties={properties}
              onRunMatchVoice={(brokerLine, echoLine) =>
                setGlassesStatus({ brokerLine, echoLine })
              }
              onOpenProperty={(property) => handleOpenProperty(property)}
            />
          )}
        </div>

        {/* Phone Bottom Tab Bar */}
        <nav
          aria-label="Prototype phone navigation"
          className="grid grid-cols-4 border-t border-slate-200 bg-white px-1 py-1.5"
        >
          {[
            { id: 'portfolio', label: 'Portfolio', icon: Home },
            { id: 'capture', label: 'Capture', icon: Camera },
            { id: 'voice', label: 'Voice', icon: Mic },
            { id: 'match', label: 'Match', icon: Users },
          ].map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id)
                  if (tab.id !== 'portfolio') {
                    setViewingPropertyId(null)
                  }
                }}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition-colors ${
                  active ? 'text-teal-700 bg-teal-50/80' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      <p className="mt-2.5 text-center text-[11px] text-slate-500 flex items-center justify-center gap-1">
        <Sparkles className="h-3 w-3 text-teal-700" />
        All responses are prewritten and reset on refresh.
      </p>
    </div>
  )
}

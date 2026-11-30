import {
  AlertCircle,
  ArrowLeft,
  Car,
  CheckCircle2,
  Eye,
  FileText,
  Mic,
  ShieldAlert,
} from 'lucide-react'
import { SamplePropertyVisual } from '../SamplePropertyVisual'

export function PropertyReportView({ property, onBack, onAskEcho }) {
  if (!property) return null

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </button>
        <span className="text-sm font-medium text-neutral-500">Sample report</span>
      </div>

      <div className="rounded-[24px] bg-[#F5F5F7] p-4 space-y-4">
        <SamplePropertyVisual property={property} className="h-40 w-full" />

        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-neutral-950 leading-snug">{property.name}</h2>
            <p className="text-sm text-neutral-600 mt-0.5">{property.visitOrder}</p>
          </div>
          <span className="shrink-0 rounded-full bg-neutral-950 px-3.5 py-1.5 text-sm font-bold text-white">
            {property.priceLabel}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-2xl bg-white p-3">
            <span className="block text-sm text-neutral-500">Config</span>
            <span className="text-base font-bold text-neutral-950">{property.bhk} BHK</span>
          </div>
          <div className="rounded-2xl bg-white p-3">
            <span className="block text-sm text-neutral-500">Maint.</span>
            <span
              className={`text-sm font-bold ${
                property.maintenanceLabel === 'Not recorded'
                  ? 'text-amber-800'
                  : 'text-neutral-950'
              }`}
            >
              {property.maintenanceLabel}
            </span>
          </div>
          <div className="rounded-2xl bg-white p-3">
            <span className="block text-sm text-neutral-500">Parking</span>
            <span className="text-sm font-bold text-neutral-950 inline-flex items-center gap-1">
              <Car className="h-4 w-4 text-neutral-600" />
              {property.parking}
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-[24px] bg-[#F5F5F7] p-4 space-y-2">
        <div className="flex items-center gap-2 text-base font-bold text-neutral-950">
          <FileText className="h-4 w-4" />
          <span>Broker voice notes</span>
        </div>
        <p className="text-base text-neutral-800 bg-white rounded-2xl p-3.5 leading-snug">
          {property.notes}
        </p>
      </div>

      {/* Cautious Photo Observations / Visit Captures */}
      <div className="rounded-[24px] bg-[#F5F5F7] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-base font-bold text-neutral-950">
            <Eye className="h-4 w-4" />
            <span>
              {property.capturedPhotos?.length
                ? `Visit photos & notes (${property.capturedPhotos.length})`
                : 'Visible from sample photos'}
            </span>
          </div>
        </div>

        {property.capturedPhotos?.length ? (
          <div className="space-y-2.5">
            {property.capturedPhotos.map((item) => (
              <div key={item.id} className="rounded-2xl bg-white p-3.5 space-y-2">
                <SamplePropertyVisual
                  property={{ ...property, id: item.id, photoAccent: item.accent, visitOrder: item.label }}
                  className="h-28 w-full"
                />
                <p className="text-sm font-bold text-neutral-950">{item.label}</p>
                <p className="text-sm text-neutral-700">{item.note}</p>
              </div>
            ))}
          </div>
        ) : (
          <ul className="space-y-2">
            {property.photoObservations.map((obs, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-neutral-700">
                <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
                <span>{obs}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-[24px] border border-neutral-200 bg-white p-4 space-y-2">
        <div className="flex items-center gap-2 text-base font-bold text-neutral-950">
          <AlertCircle className="h-4 w-4 text-amber-700" />
          <span>Missing or unverified</span>
        </div>
        <ul className="space-y-1.5">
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

      <button
        type="button"
        onClick={() => onAskEcho(property)}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 text-base font-semibold text-white hover:bg-neutral-800 transition-colors"
      >
        <Mic className="h-4 w-4 text-amber-400" />
        Ask Echo about {property.shortName}
      </button>
    </div>
  )
}

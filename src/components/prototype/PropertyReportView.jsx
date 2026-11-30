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
    <div className="space-y-3">
      {/* Top Back Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 rounded-lg bg-white border border-slate-200 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Portfolio
        </button>
        <span className="rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-[10px] font-semibold text-teal-800">
          Sample Property Report
        </span>
      </div>

      {/* Header + Sample Visual */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
        <SamplePropertyVisual property={property} className="h-32 w-full mb-3" />

        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900 leading-snug">
              {property.name}
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">{property.visitOrder}</p>
          </div>
          <span className="shrink-0 rounded-xl bg-teal-700 px-2.5 py-1 text-xs font-bold text-white">
            {property.priceLabel}
          </span>
        </div>

        {/* Core Facts Grid */}
        <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-2">
            <span className="block text-[10px] text-slate-400">Configuration</span>
            <span className="font-semibold text-slate-900">{property.bhk} BHK</span>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-2">
            <span className="block text-[10px] text-slate-400">Maintenance</span>
            <span
              className={`font-semibold ${
                property.maintenanceLabel === 'Not recorded'
                  ? 'text-amber-700'
                  : 'text-slate-900'
              }`}
            >
              {property.maintenanceLabel}
            </span>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-2">
            <span className="block text-[10px] text-slate-400">Parking</span>
            <span className="font-semibold text-slate-900 inline-flex items-center gap-1">
              <Car className="h-3 w-3 text-slate-500" />
              {property.parking}
            </span>
          </div>
        </div>
      </div>

      {/* Voice Notes */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 mb-1.5">
          <FileText className="h-3.5 w-3.5 text-teal-700" />
          <span>Broker Voice Notes</span>
        </div>
        <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 rounded-xl p-2.5 border border-slate-100">
          {property.notes}
        </p>
      </div>

      {/* Cautious Photo Observations */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
            <Eye className="h-3.5 w-3.5 text-teal-700" />
            <span>Visible features described from photos</span>
          </div>
          <span className="text-[10px] font-medium text-slate-400">Sample</span>
        </div>
        <ul className="space-y-1.5">
          {property.photoObservations.map((obs, idx) => (
            <li key={idx} className="flex items-start gap-2 text-[11px] text-slate-600">
              <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 shrink-0 mt-0.5" />
              <span>{obs}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Missing or Unverified */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3">
        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-950 mb-1.5">
          <AlertCircle className="h-3.5 w-3.5 text-amber-700" />
          <span>Missing or unverified</span>
        </div>
        <ul className="space-y-1">
          {property.missingOrUnverified.map((item, idx) => (
            <li key={idx} className="text-[11px] text-amber-900 flex items-start gap-1.5">
              <span className="mt-1 h-1 w-1 rounded-full bg-amber-600 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 pt-2 border-t border-amber-200/80 text-[10px] text-amber-800 flex items-start gap-1.5">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0 mt-0.5" />
          <span>
            PropMitra does not verify legal ownership, valuation, exact dimensions, or structural defects.
          </span>
        </p>
      </div>

      {/* Action */}
      <button
        type="button"
        onClick={() => onAskEcho(property)}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
      >
        <Mic className="h-3.5 w-3.5 text-amber-400" />
        Ask Echo about {property.shortName}
      </button>
    </div>
  )
}

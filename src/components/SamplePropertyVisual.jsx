// Clean, bespoke SVG architectural sample thumbnails labelled "Sample".
// Ensures zero external broken links, ₹0 cost, and cautious visual observations.

export function SamplePropertyVisual({ property, className = 'h-28 w-full' }) {
  const accent = property?.photoAccent || '#0F766E'

  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-slate-100 border border-slate-200/80 ${className}`}
      aria-label={`${property?.name || 'Property'} sample visual`}
    >
      <svg
        viewBox="0 0 320 140"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        role="img"
      >
        <defs>
          <linearGradient id={`bg-${property?.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>
        </defs>
        <rect width="320" height="140" fill={`url(#bg-${property?.id})`} />
        {/* Sunlight / sky wash */}
        <circle cx="268" cy="30" r="22" fill={accent} fillOpacity="0.14" />
        {/* Architectural frame */}
        <rect x="28" y="34" width="168" height="86" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        {/* Balcony / window opening */}
        <rect x="40" y="46" width="68" height="52" rx="2" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.2" />
        <line x1="74" y1="46" x2="74" y2="98" stroke={accent} strokeWidth="1" strokeOpacity="0.6" />
        {/* Interior room divider */}
        <rect x="120" y="46" width="64" height="52" rx="2" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
        {/* Balcony railing */}
        <line x1="36" y1="106" x2="112" y2="106" stroke="#64748B" strokeWidth="2" />
        {/* Side building silhouette */}
        <rect x="210" y="54" width="82" height="66" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="222" y="66" width="22" height="18" rx="2" fill={accent} fillOpacity="0.18" />
        <rect x="256" y="66" width="22" height="18" rx="2" fill={accent} fillOpacity="0.18" />
        <rect x="222" y="92" width="56" height="28" rx="2" fill="#F1F5F9" />
      </svg>

      <span className="absolute top-2 left-2 rounded-md bg-slate-900/75 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
        Sample photo
      </span>
      <span className="absolute bottom-2 right-2 rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-medium text-slate-700 border border-slate-200">
        {property?.visitOrder || 'Sample'}
      </span>
    </div>
  )
}

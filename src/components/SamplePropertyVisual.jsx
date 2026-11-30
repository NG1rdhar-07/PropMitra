// Clean, bespoke SVG architectural sample thumbnails labelled "Sample".
// All text >= 14px for mobile readability.

export function SamplePropertyVisual({ property, className = 'h-32 w-full' }) {
  const accent = property?.photoAccent || '#0F766E'

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-[#F5F5F7] border border-neutral-200 ${className}`}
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
            <stop offset="0%" stopColor="#F5F5F7" />
            <stop offset="100%" stopColor="#E5E5EA" />
          </linearGradient>
        </defs>
        <rect width="320" height="140" fill={`url(#bg-${property?.id})`} />
        <circle cx="268" cy="30" r="22" fill={accent} fillOpacity="0.14" />
        <rect x="28" y="34" width="168" height="86" rx="6" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
        <rect x="40" y="46" width="68" height="52" rx="3" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.2" />
        <line x1="74" y1="46" x2="74" y2="98" stroke={accent} strokeWidth="1" strokeOpacity="0.6" />
        <rect x="120" y="46" width="64" height="52" rx="3" fill="#F4F4F5" stroke="#D4D4D8" strokeWidth="1" />
        <line x1="36" y1="106" x2="112" y2="106" stroke="#71717A" strokeWidth="2" />
        <rect x="210" y="54" width="82" height="66" rx="6" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
        <rect x="222" y="66" width="22" height="18" rx="2" fill={accent} fillOpacity="0.18" />
        <rect x="256" y="66" width="22" height="18" rx="2" fill={accent} fillOpacity="0.18" />
        <rect x="222" y="92" width="56" height="28" rx="2" fill="#F4F4F5" />
      </svg>

      <span className="absolute top-2.5 left-2.5 rounded-full bg-neutral-950/80 px-3 py-1 text-sm font-medium text-white">
        Sample photo
      </span>
      <span className="absolute bottom-2.5 right-2.5 rounded-full bg-white/95 px-3 py-1 text-sm font-medium text-neutral-800 border border-neutral-200">
        {property?.visitOrder || 'Sample'}
      </span>
    </div>
  )
}

// Clean, bespoke SVG sample thumbnails labelled "Sample".
// Distinct visuals for Balcony, Wall Inspection, Parking, Bathroom, and Room spots.

export function SamplePropertyVisual({ property, className = 'h-32 w-full' }) {
  const accent = property?.photoAccent || '#0F766E'
  const photoType = property?.photoType || 'balcony'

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

        {photoType === 'wall' && (
          <>
            <rect x="24" y="20" width="272" height="100" rx="6" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
            {/* Sample hairline crack & damp patch */}
            <path d="M120 34 L132 58 L122 82 L138 106" fill="none" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
            <ellipse cx="195" cy="86" rx="34" ry="18" fill="#F59E0B" fillOpacity="0.22" stroke="#D97706" strokeDasharray="4 3" />
          </>
        )}

        {photoType === 'parking' && (
          <>
            <rect x="24" y="26" width="272" height="94" rx="6" fill="#E4E4E7" />
            {/* Covered roof canopy */}
            <polygon points="18,32 160,12 302,32 292,44 28,44" fill="#3F3F46" />
            {/* Parking bay lines */}
            <line x1="88" y1="54" x2="72" y2="114" stroke="#FFFFFF" strokeWidth="3" />
            <line x1="160" y1="54" x2="160" y2="114" stroke="#FFFFFF" strokeWidth="3" />
            <line x1="232" y1="54" x2="248" y2="114" stroke="#FFFFFF" strokeWidth="3" />
            <rect x="108" y="68" width="44" height="28" rx="6" fill={accent} fillOpacity="0.85" />
          </>
        )}

        {photoType === 'bathroom' && (
          <>
            <rect x="24" y="20" width="272" height="100" rx="6" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
            {/* Mirror + vanity + shower glass */}
            <rect x="46" y="34" width="66" height="44" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
            <rect x="46" y="86" width="66" height="24" rx="3" fill="#F4F4F5" stroke="#A1A1AA" />
            <rect x="176" y="30" width="96" height="84" rx="4" fill="#F0F9FF" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="224" cy="48" r="6" fill="#0284C7" fillOpacity="0.4" />
          </>
        )}

        {(photoType === 'balcony' || photoType === 'interior') && (
          <>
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
          </>
        )}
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

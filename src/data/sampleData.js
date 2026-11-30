// Exact sample data from PROJECT_CONTEXT.md (Section 7, Section 4, Section 5).
// All data is simulated and deterministic. No backend, no real AI calls.

export const BUYER_PROFILE = {
  id: 'priya',
  name: 'Priya',
  bhk: 3,
  city: 'Jaipur',
  budgetMinLakhs: 75,
  budgetMaxLakhs: 100,
  budgetLabel: '₹75 lakh – ₹1 crore',
  parking: 'Covered',
  lightPreference: 'Good natural light',
};

export const INITIAL_PROPERTIES = [
  {
    id: 'palm-residency',
    name: 'Palm Residency, Tower B',
    shortName: 'Palm Residency',
    priceLakhs: 92,
    priceLabel: '₹92 lakh',
    maintenanceMonthly: 3200,
    maintenanceLabel: '₹3,200/month',
    bhk: 3,
    parking: 'Covered',
    notes: 'Buyer liked balcony and natural light',
    visitOrder: 'First visit',
    photoLabel: 'Sample balcony & living view',
    photoAccent: '#0F766E',
    photoObservations: [
      'Sample image shows a wide balcony opening with daylight entering the living area.',
      'Neutral tiled flooring and light-coloured walls visible in the sample frame.',
    ],
    missingOrUnverified: [
      'Carpet / super built-up area: Not recorded',
      'Floor number & facing: Not recorded',
      'Legal title, RERA & structural condition: Not verified',
    ],
    matchStatus: 'strong',
    matchLabel: 'Strong match',
    matchReasons: [
      '3 BHK matches requested configuration',
      '₹92 lakh is within ₹75 lakh–₹1 crore budget',
      'Covered parking matches requirement',
      'Buyer noted good natural light and balcony',
    ],
    mismatches: [],
    missingForMatch: [],
  },
  {
    id: 'lakeview-heights',
    name: 'Lakeview Heights',
    shortName: 'Lakeview Heights',
    priceLakhs: 88,
    priceLabel: '₹88 lakh',
    maintenanceMonthly: 2600,
    maintenanceLabel: '₹2,600/month',
    bhk: 3,
    parking: 'Open',
    notes: 'Buyer concern: road noise',
    visitOrder: 'Second visit',
    photoLabel: 'Sample exterior & window view',
    photoAccent: '#0369A1',
    photoObservations: [
      'Sample image shows multi-storey residential facade facing an approach road.',
      'Standard window openings visible; acoustic levels cannot be confirmed from a photo.',
    ],
    missingOrUnverified: [
      'Carpet / super built-up area: Not recorded',
      'Floor number & orientation: Not recorded',
      'Legal title, RERA & structural condition: Not verified',
    ],
    matchStatus: 'partial',
    matchLabel: 'Partial match',
    matchReasons: [
      '3 BHK matches requested configuration',
      '₹88 lakh is within ₹75 lakh–₹1 crore budget',
    ],
    mismatches: [
      'Open parking (Priya requested Covered)',
      'Buyer concern recorded: road noise',
    ],
    missingForMatch: ['Natural light level: Not recorded'],
  },
  {
    id: 'cedar-grove',
    name: 'Cedar Grove',
    shortName: 'Cedar Grove',
    priceLakhs: 96,
    priceLabel: '₹96 lakh',
    maintenanceMonthly: null,
    maintenanceLabel: 'Not recorded',
    bhk: 3,
    parking: 'Covered',
    notes: 'Buyer liked layout',
    visitOrder: 'Third visit',
    photoLabel: 'Sample living & dining layout',
    photoAccent: '#B45309',
    photoObservations: [
      'Sample image shows an open living-dining layout with doorway access to adjoining rooms.',
      'Lighting conditions appear moderate in the sample frame.',
    ],
    missingOrUnverified: [
      'Monthly maintenance: Not recorded',
      'Carpet / super built-up area: Not recorded',
      'Legal title, RERA & structural condition: Not verified',
    ],
    matchStatus: 'partial',
    matchLabel: 'Partial match',
    matchReasons: [
      '3 BHK matches requested configuration',
      '₹96 lakh is within ₹75 lakh–₹1 crore budget',
      'Covered parking matches requirement',
      'Buyer liked layout',
    ],
    mismatches: [],
    missingForMatch: [
      'Maintenance charge: Not recorded',
      'Natural light level: Not recorded',
    ],
  },
  {
    id: 'green-valley',
    name: 'Green Valley Apartments',
    shortName: 'Green Valley',
    priceLakhs: 72,
    priceLabel: '₹72 lakh',
    maintenanceMonthly: 2400,
    maintenanceLabel: '₹2,400/month',
    bhk: 2,
    parking: 'Covered',
    notes: "Below Priya's budget and BHK",
    visitOrder: 'Fourth visit',
    photoLabel: 'Sample apartment interior',
    photoAccent: '#4D7C0F',
    photoObservations: [
      'Sample image shows a compact residential room with a single window opening.',
      'Visible finishes are basic; exact room dimensions cannot be measured from a photo.',
    ],
    missingOrUnverified: [
      'Carpet / super built-up area: Not recorded',
      'Floor number & facing: Not recorded',
      'Legal title, RERA & structural condition: Not verified',
    ],
    matchStatus: 'none',
    matchLabel: 'Not a match',
    matchReasons: ['Covered parking is available'],
    mismatches: [
      '2 BHK is below the requested 3 BHK configuration',
      '₹72 lakh is below the ₹75 lakh–₹1 crore range',
    ],
    missingForMatch: [],
  },
];

// Simulated property added when the broker says: "Hey Echo, add this property to my portfolio."
export const CAPTURED_SAMPLE_PROPERTY = {
  id: 'sunview-enclave-sample',
  name: 'Sunview Enclave (Sample Capture)',
  shortName: 'Sunview Enclave',
  priceLakhs: 84,
  priceLabel: '₹84 lakh',
  maintenanceMonthly: null,
  maintenanceLabel: 'Not recorded',
  bhk: 3,
  parking: 'Covered',
  notes: 'Captured via simulated Echo snapshot; maintenance not yet asked',
  visitOrder: 'Just captured',
  photoLabel: 'Sample Echo snapshot',
  photoAccent: '#0F766E',
  photoObservations: [
    'Sample snapshot shows a residential balcony and exterior railing.',
    'Daylight visible in the sample frame; exact orientation Not recorded.',
  ],
  missingOrUnverified: [
    'Monthly maintenance: Not recorded',
    'Carpet / super built-up area: Not recorded',
    'Legal title, RERA & structural condition: Not verified',
  ],
  matchStatus: 'partial',
  matchLabel: 'Partial match',
  matchReasons: [
    '3 BHK matches requested configuration',
    '₹84 lakh is within ₹75 lakh–₹1 crore budget',
    'Covered parking recorded',
  ],
  mismatches: [],
  missingForMatch: ['Monthly maintenance: Not recorded'],
};

export const VOICE_QA_PRESETS = [
  {
    id: 'palm-maintenance',
    prompt: 'Hey Echo, what was the maintenance at Palm Residency?',
    spokenReply: '₹3,200 per month, recorded during your first visit.',
    phoneTitle: 'Palm Residency, Tower B — Maintenance',
    phoneDetail: '₹3,200/month · 3 BHK · Covered parking · Recorded during first visit.',
    propertyId: 'palm-residency',
  },
  {
    id: 'covered-parking',
    prompt: 'Which property had covered parking?',
    spokenReply:
      'Three properties in your portfolio have covered parking: Palm Residency, Cedar Grove, and Green Valley Apartments.',
    phoneTitle: 'Covered Parking Filter (3 properties)',
    phoneDetail: 'Palm Residency (₹92L, 3 BHK), Cedar Grove (₹96L, 3 BHK), Green Valley (₹72L, 2 BHK).',
    propertyId: null,
  },
  {
    id: 'under-90',
    prompt: 'Show me properties under ₹90 lakh.',
    spokenReply:
      'Two properties are under ₹90 lakh: Lakeview Heights at ₹88 lakh, and Green Valley Apartments at ₹72 lakh.',
    phoneTitle: 'Properties Under ₹90 Lakh (2 results)',
    phoneDetail: 'Lakeview Heights (₹88 lakh, 3 BHK, Open) · Green Valley Apartments (₹72 lakh, 2 BHK, Covered).',
    propertyId: null,
  },
  {
    id: 'second-price',
    prompt: 'What was the price of the second property?',
    spokenReply: 'Lakeview Heights was ₹88 lakh, with ₹2,600 per month maintenance.',
    phoneTitle: 'Lakeview Heights (Second visit)',
    phoneDetail: '₹88 lakh · 3 BHK · Open parking · Buyer concern: road noise.',
    propertyId: 'lakeview-heights',
  },
  {
    id: 'palm-summary',
    prompt: 'Generate the property summary for Palm Residency.',
    spokenReply:
      'Summary ready on your phone. Palm Residency, Tower B is ₹92 lakh, 3 BHK, ₹3,200 monthly maintenance, with covered parking.',
    phoneTitle: 'Palm Residency, Tower B — Summary',
    phoneDetail: 'Buyer liked balcony and natural light. Area and legal checks remain Not recorded.',
    propertyId: 'palm-residency',
  },
  {
    id: 'match-priya',
    prompt: "Hey Echo, find properties in my portfolio that match Priya's requirements.",
    spokenReply:
      'Palm Residency is the strongest match for Priya. Lakeview Heights and Cedar Grove are partial matches. Full comparison is on your phone.',
    phoneTitle: "Priya's Match Results",
    phoneDetail: '1 Strong match (Palm Residency) · 2 Partial matches · 1 Not a match.',
    propertyId: null,
    opensTab: 'match',
  },
];

export const RESEARCH_SOURCES = [
  {
    title: 'Economic Times / Magicbricks site-visit initiative',
    date: '12 Nov 2024',
    summary:
      '16,000+ site visits across 350+ projects; 1,000+ bookings reported by the company; some buyers visited four or five properties in a day.',
    url: 'https://economictimes.indiatimes.com/industry/services/property-/-cstruction/magicbricks-launches-site-visit-product/articleshow/115227087.cms',
  },
  {
    title: 'Privyr 2026 India Real Estate Survey',
    date: '29 Oct 2026',
    summary:
      '63 organisations (~300 property consultants). 71% said converting a serious lead needs at least four follow-ups; 44% said eight or more. Organisation-reported estimates, not audited records.',
    url: 'https://www.privyr.com/blog/privyr-2026-india-real-estate-survey/',
  },
  {
    title: 'Existing broker CRMs & voice tools (context)',
    date: 'Market reference',
    summary:
      'Tools like Estavik (voice listing entry, WhatsApp parsing, CRM, buyer matching), AKRES, and Realatic (inventory, site-visit management, WhatsApp CRM) already offer software workflows. PropMitra complements them by adding hands-free glasses recall.',
    links: [
      { label: 'Estavik', url: 'https://estavik.com/' },
      { label: 'AKRES', url: 'https://akrealestatesolutions.co.in/' },
      { label: 'Realatic', url: 'https://realatic.com/' },
    ],
  },
];

export const HYPOTHESES_TO_VALIDATE = [
  'Whether independent brokers frequently forget specific property details mid-conversation.',
  'Whether brokers want smart glasses and hands-free capture during site visits.',
  'Whether brokers will pay the unvalidated placeholder price.',
];

export const HONEST_LIMITATIONS = [
  'Photos inside a property always require the owner’s or seller’s permission.',
  'PropMitra does not verify legal ownership, valuation, exact dimensions, or hidden structural defects.',
  'Spoken answers happen near the buyer. Open-ear audio is fairly private but not silent, so detailed numbers and side-by-side comparisons are shown on the connected phone.',
  'Dash Echo has no AR display, no on-glasses screen, and no live video streaming—only voice input, individual photo snapshots, open-ear audio, and phone actions.',
];

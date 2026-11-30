// Simulated sample data for PropMitra prototype.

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
  extraRequirements: [],
}

export const INITIAL_BUYERS = [
  BUYER_PROFILE,
  {
    id: 'rohan',
    name: 'Rohan',
    bhk: 2,
    city: 'Jaipur',
    budgetMinLakhs: 0,
    budgetMaxLakhs: 90,
    budgetLabel: 'Up to ₹90 lakh',
    parking: 'Any',
    lightPreference: 'Quiet street',
    extraRequirements: ['Near metro'],
  },
]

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
    photoType: 'balcony',
    photoLabel: 'Sample balcony & living view',
    photoAccent: '#0F766E',
    photoObservations: [
      'Sample image shows a wide balcony opening with daylight entering the living area.',
      'Neutral tiled flooring and light-coloured walls visible in the sample frame.',
    ],
    capturedPhotos: [
      {
        id: 'palm-photo-1',
        photoType: 'balcony',
        title: 'Sample · Balcony & Living',
        note: 'Buyer liked balcony and natural light',
        accent: '#0F766E',
        aiObservation:
          'Sample photo note: wide balcony opening with strong daylight visible in frame.',
        time: '10:15 AM',
        isIssue: false,
      },
    ],
    voiceTimeline: [
      { time: '10:15 AM', text: 'Palm Residency, Tower B — ₹92 lakh, 3 BHK, covered parking, ₹3,200/month maintenance.' },
    ],
    alerts: [],
    missingOrUnverified: [
      'Carpet / super built-up area: Not recorded',
      'Floor number & facing: Not recorded',
      'Legal title, RERA & structural condition: Not verified',
    ],
  },
  {
    id: 'lakeview-heights',
    name: 'Lakeview Heights',
    shortName: 'Lakeview Heights',
    priceLakhs: 88,
    priceLabel: '₹88 lakh',
    maintenanceMonthly: 2600,
    maintenanceLabel: '₹2,600/month',
    bhk: 2,
    parking: 'Open',
    notes: 'Buyer concern: road noise',
    visitOrder: 'Second visit',
    photoType: 'balcony',
    photoLabel: 'Sample exterior & window view',
    photoAccent: '#0369A1',
    photoObservations: [
      'Sample image shows multi-storey residential facade facing an approach road.',
      'Standard window openings visible; acoustic levels cannot be confirmed from a photo.',
    ],
    capturedPhotos: [
      {
        id: 'lakeview-photo-1',
        photoType: 'balcony',
        title: 'Sample · Road-Facing Windows',
        note: 'Buyer concern: road noise',
        accent: '#0369A1',
        aiObservation:
          'Sample photo note: road-facing elevation visible; verify acoustic levels on site.',
        time: '11:30 AM',
        isIssue: true,
      },
    ],
    voiceTimeline: [
      { time: '11:30 AM', text: 'Lakeview Heights — 2 BHK, ₹88 lakh, ₹2,600/month maintenance, open parking. Buyer noted road noise.' },
    ],
    alerts: ['Buyer concern: road noise'],
    missingOrUnverified: [
      'Carpet / super built-up area: Not recorded',
      'Floor number & orientation: Not recorded',
      'Legal title, RERA & structural condition: Not verified',
    ],
  },
]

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
    spokenReply: 'Palm Residency, Tower B has covered parking.',
    phoneTitle: 'Covered Parking',
    phoneDetail: 'Palm Residency, Tower B (₹92 lakh, 3 BHK).',
    propertyId: 'palm-residency',
  },
  {
    id: 'under-90',
    prompt: 'Show me properties under ₹90 lakh.',
    spokenReply: 'Lakeview Heights is ₹88 lakh, 2 BHK, with ₹2,600 per month maintenance.',
    phoneTitle: 'Properties Under ₹90 Lakh',
    phoneDetail: 'Lakeview Heights (₹88 lakh, 2 BHK, Open parking).',
    propertyId: 'lakeview-heights',
  },
  {
    id: 'second-price',
    prompt: 'What was the price of the second property?',
    spokenReply: 'Lakeview Heights was ₹88 lakh, 2 BHK, with ₹2,600 per month maintenance.',
    phoneTitle: 'Lakeview Heights (Second visit)',
    phoneDetail: '₹88 lakh · 2 BHK · Open parking · Buyer concern: road noise.',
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
      'Palm Residency is the strongest match for Priya. Full comparison is on your phone.',
    phoneTitle: "Priya's Match Results",
    phoneDetail: 'Palm Residency matches 3 BHK, ₹92L budget, and Covered parking.',
    propertyId: null,
    opensTab: 'matches',
  },
]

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
      '63 organisations (~300 property consultants). 71% said converting a serious lead needs at least four follow-ups; 44% said eight or more.',
    url: 'https://www.privyr.com/blog/privyr-2026-india-real-estate-survey/',
  },
]

export const HYPOTHESES_TO_VALIDATE = [
  'Whether independent brokers frequently forget specific property details mid-conversation.',
  'Whether brokers want smart glasses and hands-free capture during site visits.',
  'Whether brokers will pay the unvalidated placeholder price.',
]

export const HONEST_LIMITATIONS = [
  'Photos inside a property always require the owner’s or seller’s permission.',
  'PropMitra does not verify legal ownership, valuation, exact dimensions, or hidden structural defects.',
  'Spoken answers happen near the buyer. Open-ear audio is fairly private but not silent, so detailed numbers and comparisons are shown on the connected phone.',
  'Dash Echo has no AR display, no on-glasses screen, and no live video streaming—only voice input, individual photo snapshots, open-ear audio, and phone actions.',
]

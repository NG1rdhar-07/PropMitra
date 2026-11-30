import { VOICE_QA_PRESETS } from '../data/sampleData'

function formatTimeNow() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function detectPhotoCategory(text) {
  const q = text.toLowerCase()
  if (q.includes('wall') || q.includes('crack') || q.includes('water') || q.includes('drainage') || q.includes('seepage') || q.includes('broken')) {
    return {
      photoType: 'wall',
      title: 'Sample · Wall Inspection',
      accent: '#B45309',
      aiObservation:
        'Sample photo note: surface unevenness or moisture mark is highlighted in the sample frame; verify physically.',
    }
  }
  if (q.includes('balcony')) {
    return {
      photoType: 'balcony',
      title: 'Sample · Balcony View',
      accent: '#0F766E',
      aiObservation:
        'Sample photo note: open balcony railing and daylight visible in the sample frame.',
    }
  }
  if (q.includes('parking')) {
    return {
      photoType: 'parking',
      title: 'Sample · Parking Lot',
      accent: '#0369A1',
      aiObservation:
        'Sample photo note: covered bay markings visible in the sample frame; exact slot dimensions Not recorded.',
    }
  }
  if (q.includes('bathroom') || q.includes('washroom') || q.includes('bath')) {
    return {
      photoType: 'bathroom',
      title: 'Sample · Bathroom',
      accent: '#0284C7',
      aiObservation:
        'Sample photo note: tiled bathroom fixtures visible in the sample frame.',
    }
  }
  return {
    photoType: 'interior',
    title: 'Sample · Room Snapshot',
    accent: '#6D28D9',
    aiObservation:
      'Sample photo note: interior room layout captured in sample frame; exact measurements Not recorded.',
  }
}

function hasIssueKeywords(text) {
  return /\b(broken|water|drainage|seepage|leak|poor|bad|crack|damage|noise|issue|problem|damp)\b/i.test(
    text
  )
}

function extractVenueName(raw) {
  const patterns = [
    /(?:visiting(?:\s+to)?(?:\s+a)?\s+new\s+place|venue\s+is|location\s+is|address\s+is|building\s+is|at)\s*[:,-]?\s*(.+)$/i,
  ]
  for (const re of patterns) {
    const m = raw.match(re)
    if (m && m[1]) {
      const cleaned = m[1]
        .replace(/^(?:called|named)\s+/i, '')
        .replace(/[.!?]+$/, '')
        .trim()
      if (cleaned.length >= 3) return cleaned
    }
  }
  return 'Silver Oak Residency, Building 2'
}

export function parseSimulatedVoiceCommand(rawText, activeProperty) {
  const text = rawText.trim()
  const q = text.toLowerCase()
  const time = formatTimeNow()

  // 1. Report generation request
  if (/generate.*report|create.*report|final report|show.*report/i.test(q)) {
    return {
      type: 'generate_report',
      time,
      brokerLine: text,
      echoLine: activeProperty
        ? `Generated the full visit report for ${activeProperty.shortName} with your timeline and sample photos.`
        : 'Generated the visit report for your active property.',
    }
  }

  // 2. Priya / buyer requirement change
  if (
    q.includes('priya') &&
    /(change|update|modify|want|need|budget|bhk|parking|under|crore|lakh|suggest|best)/i.test(q)
  ) {
    const updates = {}
    const bhkMatch = q.match(/(\d)\s*bhk/)
    if (bhkMatch) {
      const parsedBhk = Number(bhkMatch[1])
      if (parsedBhk >= 1 && parsedBhk <= 5) updates.bhk = parsedBhk
    }

    const lakhMatch = q.match(/(\d+)\s*(?:lakh|lac|l\b)/)
    if (lakhMatch) {
      updates.budgetMaxLakhs = Number(lakhMatch[1])
      if (q.includes('under') || q.includes('below') || q.includes('up to') || updates.budgetMaxLakhs <= 85) {
        updates.budgetMinLakhs = 0
      }
    } else if (/1\s*crore|1\s*cr\b/.test(q)) {
      updates.budgetMaxLakhs = 100
    }

    if (q.includes('any parking') || q.includes('open parking') || q.includes('no parking')) {
      updates.parking = 'Any'
    } else if (q.includes('covered')) {
      updates.parking = 'Covered'
    }

    const summaryParts = []
    if (updates.bhk) summaryParts.push(`${updates.bhk} BHK`)
    if (updates.budgetMaxLakhs) summaryParts.push(`up to ₹${updates.budgetMaxLakhs}L`)
    if (updates.parking) summaryParts.push(`${updates.parking} parking`)

    return {
      type: 'update_buyer',
      time,
      brokerLine: text,
      updates,
      echoLine: summaryParts.length
        ? `Updated Priya to ${summaryParts.join(', ')}. Showing the best matches on your phone.`
        : `Updated Priya's requirements and refreshed ranked matches on your phone.`,
    }
  }

  // 3. Start a new place / site visit
  if (
    /(visiting|new place|new venue|new property|arrived at|location is|venue is)/i.test(q) &&
    !/capture|take|click|snap/i.test(q)
  ) {
    const venue = extractVenueName(text)
    const priceMatch = q.match(/(\d+)\s*(?:lakh|lac)/)
    const bhkMatch = q.match(/(\d)\s*bhk/)
    return {
      type: 'new_visit',
      time,
      brokerLine: text,
      venue,
      priceLakhs: priceMatch ? Number(priceMatch[1]) : 84,
      priceLabel: priceMatch ? `₹${priceMatch[1]} lakh` : 'Not recorded',
      bhk: bhkMatch ? Number(bhkMatch[1]) : 3,
      echoLine: `Visit started for ${venue}. Say capture or add an observation anytime.`,
    }
  }

  // 4. Recall presets (Section 7) — check before capture if asking a question
  if (q.includes('maintenance') && q.includes('palm')) {
    return { type: 'recall_preset', preset: VOICE_QA_PRESETS[0], time }
  }
  if (q.includes('which') && q.includes('covered')) {
    return { type: 'recall_preset', preset: VOICE_QA_PRESETS[1], time }
  }
  if (q.includes('under') && q.includes('90')) {
    return { type: 'recall_preset', preset: VOICE_QA_PRESETS[2], time }
  }
  if (q.includes('second property') || (q.includes('price') && q.includes('lakeview'))) {
    return { type: 'recall_preset', preset: VOICE_QA_PRESETS[3], time }
  }
  if (q.includes('summary') && q.includes('palm')) {
    return { type: 'recall_preset', preset: VOICE_QA_PRESETS[4], time }
  }
  if (q.includes('match') && q.includes('priya')) {
    return { type: 'recall_preset', preset: VOICE_QA_PRESETS[5], time }
  }

  // 5. Capture photo + observation / defect note
  if (
    /(capture|snap|take|click|photo|image|wall|balcony|parking|bathroom|kitchen|water|broken|drainage|seepage|furnished|poor|noise|crack)/i.test(
      q
    )
  ) {
    const category = detectPhotoCategory(text)
    const isIssue = hasIssueKeywords(text)
    const parkingUpdate = q.includes('covered')
      ? 'Covered'
      : q.includes('open parking')
      ? 'Open'
      : null

    const cleanNote = text
      .replace(/^(?:hey\s+echo[,.]?\s*)/i, '')
      .replace(/^(?:please\s+)?(?:capture|take|click|snap)\s+(?:an?\s+)?(?:image|photo|pic)(?:\s+of)?(?:\s+this)?\s*/i, '')
      .trim()

    const displayNote = cleanNote
      ? cleanNote.charAt(0).toUpperCase() + cleanNote.slice(1)
      : `Captured ${category.title.replace('Sample · ', '').toLowerCase()}`

    return {
      type: 'capture_observation',
      time,
      brokerLine: text,
      photo: {
        id: `cap-${Date.now()}`,
        photoType: category.photoType,
        title: category.title,
        label: category.title,
        note: displayNote,
        accent: category.accent,
        aiObservation: category.aiObservation,
        time,
        isIssue,
      },
      parkingUpdate,
      isIssue,
      echoLine: isIssue
        ? `Saved ${category.title.replace('Sample · ', '')} photo and flagged this alert in the apartment report.`
        : `Saved ${category.title.replace('Sample · ', '')} photo and note to your apartment record.`,
    }
  }

  // 6. General voice note attached to active apartment
  return {
    type: 'add_note',
    time,
    brokerLine: text,
    note: text,
    isIssue: hasIssueKeywords(text),
    echoLine: activeProperty
      ? `Added voice note to ${activeProperty.shortName}.`
      : 'Added voice note to your active visit.',
  }
}

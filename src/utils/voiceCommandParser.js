import { VOICE_QA_PRESETS } from '../data/sampleData'

function formatTimeNow() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function detectPhotoCategory(text) {
  const q = text.toLowerCase()
  if (
    q.includes('wall') ||
    q.includes('crack') ||
    q.includes('water') ||
    q.includes('drainage') ||
    q.includes('seepage') ||
    q.includes('broken')
  ) {
    return {
      photoType: 'wall',
      title: 'Sample · Wall Inspection',
      accent: '#B45309',
      aiObservation:
        'Sample photo note: surface unevenness or moisture mark visible; verify physically.',
    }
  }
  if (q.includes('balcony')) {
    return {
      photoType: 'balcony',
      title: 'Sample · Balcony View',
      accent: '#0F766E',
      aiObservation: 'Sample photo note: balcony railing and daylight visible in sample frame.',
    }
  }
  if (q.includes('parking')) {
    return {
      photoType: 'parking',
      title: 'Sample · Parking Lot',
      accent: '#0369A1',
      aiObservation: 'Sample photo note: parking bay markings visible; exact dimensions Not recorded.',
    }
  }
  if (q.includes('bathroom') || q.includes('washroom') || q.includes('bath')) {
    return {
      photoType: 'bathroom',
      title: 'Sample · Bathroom',
      accent: '#0284C7',
      aiObservation: 'Sample photo note: tiled bathroom fixtures visible in sample frame.',
    }
  }
  return {
    photoType: 'interior',
    title: 'Sample · Room Snapshot',
    accent: '#6D28D9',
    aiObservation: 'Sample photo note: interior view captured; measurements Not recorded.',
  }
}

function hasIssueKeywords(text) {
  return /\b(broken|water|drainage|seepage|leak|poor|bad|crack|damage|noise|issue|problem|damp)\b/i.test(
    text
  )
}

function extractVenueName(raw) {
  const cleaned = raw
    .replace(/^(?:hey\s+echo[,.]?\s*)/i, '')
    .replace(
      /^(?:please\s+)?(?:i'?m\s+visiting(?:\s+to)?(?:\s+a)?\s+new\s+place|add\s+(?:a\s+)?(?:new\s+)?(?:property|building|apartment|plot)(?:\s+called|\s+named)?|visiting|venue\s+is|location\s+is|address\s+is)\s*[:,-]?\s*/i,
      ''
    )
    .replace(/,?\s*\d+\s*bhk.*$/i, '')
    .replace(/,?\s*(?:₹|rs\.?)?\s*\d+\s*(?:lakh|lac|crore|cr).*$/i, '')
    .replace(/,?\s*(?:covered|open)\s+parking.*$/i, '')
    .replace(/[.!?]+$/, '')
    .trim()

  return cleaned.length >= 3 ? cleaned : 'Silver Oak Residency, Block 2'
}

function extractExtraRequirements(text) {
  const extras = []
  const q = text.toLowerCase()

  const knownFeatures = [
    { pattern: /small\s+park|park\s+in|garden/i, label: 'Small park' },
    { pattern: /\bbalcony\b/i, label: 'Balcony' },
    { pattern: /\bgym\b/i, label: 'Gym' },
    { pattern: /\blift\b|\belevator\b/i, label: 'Lift' },
    { pattern: /\bmetro\b/i, label: 'Near metro' },
    { pattern: /\bquiet\b/i, label: 'Quiet street' },
    { pattern: /\bcorner\b/i, label: 'Corner unit' },
    { pattern: /\bsecurity\b|\bgated\b/i, label: 'Gated security' },
  ]

  for (const feat of knownFeatures) {
    if (feat.pattern.test(q)) {
      extras.push(feat.label)
    }
  }

  if (extras.length === 0) {
    const m = text.match(
      /(?:needs?|wants?|requires?|add(?:\s+requirement)?)\s+(?:a|an)?\s*([^.,]+)$/i
    )
    if (m && m[1]) {
      const candidate = m[1]
        .replace(
          /\b(?:\d+\s*bhk|under\s+\d+.*|covered\s+parking|open\s+parking|any\s+parking)\b/gi,
          ''
        )
        .trim()
      if (candidate.length >= 3 && candidate.length <= 32) {
        extras.push(candidate.charAt(0).toUpperCase() + candidate.slice(1))
      }
    }
  }

  return extras
}

function findMentionedProperty(q, properties = []) {
  for (const prop of properties) {
    const full = (prop.name || '').toLowerCase()
    const short = (prop.shortName || '').toLowerCase()
    const firstWord = short.split(/\s+/)[0]
    if ((full && q.includes(full)) || (short && q.includes(short))) {
      return prop
    }
    if (firstWord && firstWord.length >= 4 && q.includes(firstWord)) {
      return prop
    }
  }
  return null
}

function findMentionedBuyer(q, buyers = []) {
  for (const b of buyers) {
    if (b.name && q.includes(b.name.toLowerCase())) {
      return b
    }
  }
  return null
}

export function parseSimulatedVoiceCommand(
  rawText,
  activeProperty,
  properties = [],
  buyers = []
) {
  const text = rawText.trim()
  const q = text.toLowerCase()
  const time = formatTimeNow()

  const mentionedProperty = findMentionedProperty(q, properties)
  const resolvedProperty = mentionedProperty || activeProperty
  const mentionedBuyer = findMentionedBuyer(q, buyers)

  // 1. Report generation request
  if (/generate.*report|create.*report|final report|download.*report/i.test(q)) {
    return {
      type: 'generate_report',
      time,
      targetPropertyId: resolvedProperty?.id,
      brokerLine: text,
      echoLine: resolvedProperty
        ? `Visit report ready for ${resolvedProperty.shortName}. Tap Download PDF to save.`
        : 'Visit report ready. Tap Download PDF to save.',
    }
  }

  // 2. Recall presets (Section 7 questions checked before buyer/capture rules)
  if (q.includes('maintenance') && q.includes('palm')) {
    return { type: 'recall_preset', preset: VOICE_QA_PRESETS[0], time }
  }
  if (q.includes('which') && q.includes('covered')) {
    return { type: 'recall_preset', preset: VOICE_QA_PRESETS[1], time }
  }
  if (q.includes('under') && q.includes('90') && !mentionedBuyer) {
    return { type: 'recall_preset', preset: VOICE_QA_PRESETS[2], time }
  }
  if (q.includes('second property') || (q.includes('price') && q.includes('lakeview'))) {
    return { type: 'recall_preset', preset: VOICE_QA_PRESETS[3], time }
  }
  if (q.includes('summary') && mentionedProperty) {
    return {
      type: 'recall_preset',
      preset: {
        id: `summary-${mentionedProperty.id}`,
        prompt: text,
        spokenReply: `${mentionedProperty.name} is ${mentionedProperty.priceLabel}, ${mentionedProperty.bhk} BHK, maintenance ${mentionedProperty.maintenanceLabel}, with ${mentionedProperty.parking} parking.`,
        propertyId: mentionedProperty.id,
      },
      time,
    }
  }
  if (q.includes('summary') && q.includes('palm')) {
    return { type: 'recall_preset', preset: VOICE_QA_PRESETS[4], time }
  }
  if (
    (q.includes('match') || q.includes('matches')) &&
    mentionedBuyer &&
    !/(change|update|modify|want|need|budget|bhk|under|crore|lakh|park)/i.test(q)
  ) {
    return {
      type: 'show_buyer_matches',
      time,
      targetBuyerId: mentionedBuyer.id,
      brokerLine: text,
      echoLine: `Showing ranked matches for ${mentionedBuyer.name} on your phone.`,
    }
  }

  // 3. Buyer requirement updates (Priya, Rohan, or explicit buyer requirement change)
  if (
    (Boolean(mentionedBuyer) ||
      q.includes('requirement') ||
      /\bpark\b/.test(q) ||
      q.includes('budget')) &&
    /(change|update|modify|want|need|budget|bhk|parking|under|crore|lakh|suggest|best|\bpark\b|balcony|gym|lift|metro|quiet|add)/i.test(
      q
    ) &&
    !/(visiting|new place|new building|add property|add building)/i.test(q)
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
      if (
        q.includes('under') ||
        q.includes('below') ||
        q.includes('up to') ||
        updates.budgetMaxLakhs <= 85
      ) {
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

    const extraRequirements = extractExtraRequirements(text)
    if (extraRequirements.length > 0) {
      updates.addExtras = extraRequirements
    }

    const summaryParts = []
    if (updates.bhk) summaryParts.push(`${updates.bhk} BHK`)
    if (updates.budgetMaxLakhs) summaryParts.push(`up to ₹${updates.budgetMaxLakhs}L`)
    if (updates.parking) summaryParts.push(`${updates.parking} parking`)
    if (extraRequirements.length > 0) summaryParts.push(extraRequirements.join(', '))

    const buyerLabel = mentionedBuyer ? mentionedBuyer.name : 'buyer'

    return {
      type: 'update_buyer',
      time,
      targetBuyerId: mentionedBuyer?.id,
      brokerLine: text,
      updates,
      echoLine: summaryParts.length
        ? `Updated ${buyerLabel} (${summaryParts.join(', ')}).`
        : `Updated ${buyerLabel}'s requirements.`,
    }
  }

  // 4. Add a new building / property / site visit
  if (
    /(visiting|new place|new venue|new property|new building|add property|add building|add apartment|arrived at|location is|venue is)/i.test(
      q
    )
  ) {
    const venue = extractVenueName(text)
    const priceMatch = q.match(/(\d+)\s*(?:lakh|lac)/)
    const bhkMatch = q.match(/(\d)\s*bhk/)
    const parking = q.includes('covered')
      ? 'Covered'
      : q.includes('open')
      ? 'Open'
      : 'Not recorded'
    const priceNum = priceMatch ? Number(priceMatch[1]) : 85

    return {
      type: 'new_visit',
      time,
      brokerLine: text,
      venue,
      priceLakhs: priceNum,
      priceLabel: priceMatch ? `₹${priceMatch[1]} lakh` : 'Not recorded',
      bhk: bhkMatch ? Number(bhkMatch[1]) : 3,
      parking,
      echoLine: `Added ${venue} to your portfolio.`,
    }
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
      .replace(
        /^(?:please\s+)?(?:capture|take|click|snap)\s+(?:an?\s+)?(?:image|photo|pic)(?:\s+of)?(?:\s+this)?\s*/i,
        ''
      )
      .trim()

    const displayNote = cleanNote
      ? cleanNote.charAt(0).toUpperCase() + cleanNote.slice(1)
      : `Captured ${category.title.replace('Sample · ', '').toLowerCase()}`

    return {
      type: 'capture_observation',
      time,
      targetPropertyId: resolvedProperty?.id,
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
        ? `Saved ${category.title.replace('Sample · ', '')} photo and flagged alert in ${resolvedProperty?.shortName || 'property'}.`
        : `Saved ${category.title.replace('Sample · ', '')} photo and note to ${resolvedProperty?.shortName || 'property'}.`,
    }
  }

  // 6. General voice note attached to resolved property
  return {
    type: 'add_note',
    time,
    targetPropertyId: resolvedProperty?.id,
    brokerLine: text,
    note: text,
    isIssue: hasIssueKeywords(text),
    echoLine: resolvedProperty
      ? `Added voice note to ${resolvedProperty.shortName}.`
      : 'Added voice note.',
  }
}

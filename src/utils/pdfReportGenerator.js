function renderSampleSvgToPngDataUrl(photoType = 'balcony', accent = '#0F766E') {
  return new Promise((resolve) => {
    try {
      let inner = ''
      if (photoType === 'wall') {
        inner = `
          <rect x="24" y="20" width="272" height="100" rx="6" fill="#FFFFFF" stroke="#D4D4D8" stroke-width="1.5" />
          <path d="M120 34 L132 58 L122 82 L138 106" fill="none" stroke="#B45309" stroke-width="2.5" stroke-linecap="round" />
          <ellipse cx="195" cy="86" rx="34" ry="18" fill="#F59E0B" fill-opacity="0.22" stroke="#D97706" stroke-dasharray="4 3" />
        `
      } else if (photoType === 'parking') {
        inner = `
          <rect x="24" y="26" width="272" height="94" rx="6" fill="#E4E4E7" />
          <polygon points="18,32 160,12 302,32 292,44 28,44" fill="#3F3F46" />
          <line x1="88" y1="54" x2="72" y2="114" stroke="#FFFFFF" stroke-width="3" />
          <line x1="160" y1="54" x2="160" y2="114" stroke="#FFFFFF" stroke-width="3" />
          <line x1="232" y1="54" x2="248" y2="114" stroke="#FFFFFF" stroke-width="3" />
          <rect x="108" y="68" width="44" height="28" rx="6" fill="${accent}" fill-opacity="0.85" />
        `
      } else if (photoType === 'bathroom') {
        inner = `
          <rect x="24" y="20" width="272" height="100" rx="6" fill="#FFFFFF" stroke="#D4D4D8" stroke-width="1.5" />
          <rect x="46" y="34" width="66" height="44" rx="4" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5" />
          <rect x="46" y="86" width="66" height="24" rx="3" fill="#F4F4F5" stroke="#A1A1AA" />
          <rect x="176" y="30" width="96" height="84" rx="4" fill="#F0F9FF" stroke="#38BDF8" stroke-width="1.5" />
          <circle cx="224" cy="48" r="6" fill="#0284C7" fill-opacity="0.4" />
        `
      } else {
        inner = `
          <circle cx="268" cy="30" r="22" fill="${accent}" fill-opacity="0.14" />
          <rect x="28" y="34" width="168" height="86" rx="6" fill="#FFFFFF" stroke="#D4D4D8" stroke-width="1.5" />
          <rect x="40" y="46" width="68" height="52" rx="3" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="1.2" />
          <line x1="74" y1="46" x2="74" y2="98" stroke="${accent}" stroke-width="1" stroke-opacity="0.6" />
          <rect x="120" y="46" width="64" height="52" rx="3" fill="#F4F4F5" stroke="#D4D4D8" stroke-width="1" />
          <line x1="36" y1="106" x2="112" y2="106" stroke="#71717A" stroke-width="2" />
          <rect x="210" y="54" width="82" height="66" rx="6" fill="#FFFFFF" stroke="#D4D4D8" stroke-width="1.5" />
          <rect x="222" y="66" width="22" height="18" rx="2" fill="${accent}" fill-opacity="0.18" />
          <rect x="256" y="66" width="22" height="18" rx="2" fill="${accent}" fill-opacity="0.18" />
          <rect x="222" y="92" width="56" height="28" rx="2" fill="#F4F4F5" />
        `
      }

      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="140" viewBox="0 0 320 140"><rect width="320" height="140" fill="#F5F5F7"/>${inner}</svg>`
      const img = new Image()
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' })
      const url = URL.createObjectURL(blob)

      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = 640
        canvas.height = 280
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, 640, 280)
        URL.revokeObjectURL(url)
        resolve(canvas.toDataURL('image/png'))
      }
      img.onerror = () => {
        URL.revokeObjectURL(url)
        resolve(null)
      }
      img.src = url
    } catch {
      resolve(null)
    }
  })
}

export async function generateVisitReportPdf(property) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const margin = 40
  const maxWidth = pageWidth - margin * 2
  let y = 44

  function ensureSpace(needed = 40) {
    if (y + needed > pageHeight - 44) {
      doc.addPage()
      y = 44
    }
  }

  function addWrappedText(text, fontSize = 10, color = [30, 30, 30], bold = false) {
    doc.setFont('helvetica', bold ? 'bold' : 'normal')
    doc.setFontSize(fontSize)
    doc.setTextColor(...color)
    const lines = doc.splitTextToSize(String(text || ''), maxWidth)
    for (const line of lines) {
      ensureSpace(fontSize + 6)
      doc.text(line, margin, y)
      y += fontSize + 5
    }
  }

  function addDivider() {
    ensureSpace(16)
    doc.setDrawColor(220, 220, 225)
    doc.line(margin, y, pageWidth - margin, y)
    y += 14
  }

  // Header
  addWrappedText('PropMitra · Site-Visit Report', 18, [10, 10, 10], true)
  addWrappedText('Concept prototype · Simulated data (no legal or structural verification)', 9, [100, 100, 110])
  y += 4
  addDivider()

  // Venue & Download Time
  const downloadTime = new Date().toLocaleString()
  addWrappedText(`Venue: ${property.name}`, 13, [10, 10, 10], true)
  addWrappedText(`Report Downloaded: ${downloadTime}`, 10, [80, 80, 90])
  addWrappedText(
    `Specs: ${property.bhk} BHK  |  Price: ${property.priceLabel}  |  Maintenance: ${property.maintenanceLabel}  |  Parking: ${property.parking}`,
    10,
    [20, 20, 20]
  )
  y += 4

  // Things Reported
  addWrappedText('Things Reported (Summary)', 12, [10, 10, 10], true)
  addWrappedText(property.notes || 'No general summary notes recorded.', 10, [40, 40, 45])
  y += 4

  // Flagged Issues & Things To Take Care Of
  const alerts = property.alerts || []
  const missing = property.missingOrUnverified || []
  if (alerts.length > 0 || missing.length > 0) {
    addDivider()
    addWrappedText('Flagged Issues & Things To Take Care Of', 12, [150, 60, 0], true)
    alerts.forEach((a) => addWrappedText(`• [Issue] ${a}`, 10, [140, 50, 0]))
    missing.forEach((m) => addWrappedText(`• [Check] ${m}`, 10, [70, 70, 80]))
    y += 4
  }

  // Sequential Additions, Sample Photos & AI Analysis
  const photos = property.capturedPhotos || []
  const timeline = property.voiceTimeline || []

  if (photos.length > 0) {
    addDivider()
    addWrappedText('Site Photos, Time Frames & Sample AI Analysis', 12, [10, 10, 10], true)
    y += 2

    for (const photo of photos) {
      ensureSpace(155)
      const timeLabel = photo.time ? `[${photo.time}] ` : ''
      addWrappedText(`${timeLabel}${photo.title || photo.label || 'Sample Snapshot'}`, 11, [15, 23, 42], true)

      const pngUrl = await renderSampleSvgToPngDataUrl(photo.photoType, photo.accent)
      if (pngUrl) {
        ensureSpace(96)
        doc.addImage(pngUrl, 'PNG', margin, y, 180, 78)
        y += 88
      }

      if (photo.aiObservation) {
        addWrappedText(`AI Photo Summary: ${photo.aiObservation}`, 9.5, [60, 60, 75])
      }
      if (photo.note && photo.note.trim()) {
        addWrappedText(`Broker Feedback: ${photo.note}`, 10, [15, 118, 110], true)
      }
      y += 6
    }
  }

  // Sequential Voice Additions Timeline
  if (timeline.length > 0) {
    addDivider()
    addWrappedText('Sequential Additions Timeline', 12, [10, 10, 10], true)
    for (const entry of timeline) {
      addWrappedText(`${entry.time || '--:--'}  —  "${entry.text}"`, 10, [40, 40, 45])
    }
  }

  const slug = (property.shortName || 'property')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  doc.save(`${slug}-visit-report.pdf`)
}

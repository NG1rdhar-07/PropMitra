# PROJECT_CONTEXT.md — PropMitra

Single source of truth for this project. Read it together with **PROJECT.md** in the same folder, which holds the full text of the Dash Glasses AI GTM Engineer assignment. If anything here conflicts with PROJECT.md, PROJECT.md wins. Do not expand scope beyond these two files. If something is unclear, ask the person instead of guessing.

---

## 1. What this is

An application for the **Dash Glasses AI GTM Engineer assignment**. Not a production product. It is a **pitch**: a landing page, a clickable simulated prototype, an Instagram Reel and a 3-minute walkthrough, all showing one product concept.

- **Name:** PropMitra
- **Target customer:** Independent residential real-estate brokers in India
- **Product:** A *proposed* hands-free property portfolio and buyer-matching assistant for Dash Echo Smart Glasses
- **Tagline:** Capture every property. Find the right home for every buyer.
- **Never present the prototype as a deployed or working AI app.** Label it "concept prototype, simulated data" wherever it appears.

## 2. Assignment deliverables (what gets submitted)

Submitted via Google Form. All links set to "Anyone with the link can view".

| # | Deliverable | Format |
|---|---|---|
| 1 | First Instagram video post | Drive link |
| 2 | Mobile-first landing page | Live public link (free host) |
| 3 | 3-minute walkthrough video, on camera with screen-share | Drive link, max 3:00 |

The clickable prototype is part of the landing-page site and is shown in the walkthrough. It is not a separate submission item.

Assignment rules to respect:
- Do not take real payments.
- Free AI tools are fine; paid subscriptions are not needed.
- Subtle watermarks on AI tools' output are fine.
- Done is better than perfect. Data-driven beats assumed. Own the output.

## 3. Problem and solution

**Problem:** Brokers visit several properties a day and collect price, BHK, maintenance, parking, amenities and photos. Later they need to recall a detail, find a match for a new buyer, compare options and send follow-ups. The information ends up scattered across photos, WhatsApp, notes and memory.

**Three connected capabilities:**
1. **Property portfolio:** capture individual photos and spoken details, organise them into a property record and sample report.
2. **Voice-first recall:** retrieve recorded details by voice, e.g. "What was the maintenance at Palm Residency?"
3. **Buyer matching:** match saved properties to a buyer's requirements, show a comparison and an editable WhatsApp follow-up draft.

**Hero moments:** recall and buyer matching. Capture is the setup.

**The "why glasses, not a phone" answer (must be stated clearly in the Reel and walkthrough):** the broker's hands are busy and their eyes should be on the buyer. Recalling a detail mid-conversation without pulling out a phone is the differentiator. Software features alone are not, because competitors already have them.

**Positioning:** complements existing broker tools and CRMs. Do not claim to be first or only.

## 3a. Design direction

- The Dash product page (https://dashglasses.com/echo) is **reference only**, for a feel of the brand and typography. The assignment does **not** require matching its fonts, colours or theme, and it says not to copy its generic spec-listing style. Open it, take what is useful, then make our own design decisions.
- The page should feel like an ecommerce product page for brokers, not a spec sheet and not a copy of Dash's site.
- Make it interactive and polished: smooth carousel, scroll reveals, a live phone-frame demo, tappable states. Quality of the prototype is the main thing being judged on engineering effort, so spend the most care there.
- Pick one distinct visual identity for PropMitra (palette, type pair, spacing) and use it consistently across the landing page, the prototype, and the Reel/walkthrough visuals.
- Keep it light enough to load fast on a mobile connection.

## 3b. Application flow (build this, nothing else)

The flow below is the one story the whole project tells. Do not add screens or features outside it.

1. **Landing page (`/`):** hero carousel (5–7 slides), heading, one-line description, **Buy Now** → problem → how it works → live prototype section or link to `/demo` → benefits → research with citations → limitations → final CTA. Buy Now opens a simulated early-access / checkout screen (no real payment, nothing stored).
2. **Prototype (`/demo`), inside a phone frame, with a visible "Concept prototype, simulated data" label.** A small "Glasses" strip at the top of the demo shows what the broker says and what Echo says aloud. The phone screens below show what appears on the connected phone.
   - **Portfolio:** list of the saved properties from sample data, with search and filters.
   - **Capture:** broker says "Hey Echo, add this property to my portfolio." A simulated snapshot animation (no real camera) adds a property and opens its record.
   - **Property report:** the generated sample report (price, BHK, maintenance, parking, voice notes, cautious photo observations, "Missing or unverified" section). Missing values show "Not recorded".
   - **Voice recall:** tap a mic button or a suggested question. A transcript and a prewritten reply appear, plus the spoken-reply line. Example: "What was the maintenance at Palm Residency?" → "₹3,200 per month, recorded during your first visit."
   - **Buyer profile:** Priya's requirements, selectable or editable.
   - **Matching:** "Find properties that match Priya's requirements." Show ranked results with reasons, mismatches and missing information.
   - **Comparison + follow-up:** side-by-side of the matched properties, and an editable WhatsApp draft the person can change and "send" (simulated, nothing leaves the page).
3. **State:** all in client memory, reset on refresh. No backend, no storage, no real permissions.

## 4. Research context (Walkthrough with visible source citations)

Attribute exactly. Do not exaggerate. Do not invent research, interviews or quotes.

1. **Economic Times / Magicbricks site-visit initiative (12 Nov 2024):** 16,000+ site visits across 350+ projects; 1,000+ bookings reported by the company; some buyers visited four or five properties in a day.
   https://economictimes.indiatimes.com/industry/services/property-/-cstruction/magicbricks-launches-site-visit-product/articleshow/115227087.cms
2. **Privyr 2026 India Real Estate Survey (29 Oct 2026):** 63 organisations, about 300 property consultants. 71% said converting a serious lead needs at least four follow-ups; 44% said eight or more. Organisation-reported estimates, not audited records.
   https://www.privyr.com/blog/privyr-2026-india-real-estate-survey/
3. **Competitors already offering property CRM, voice-based entry and related workflows:**
   - Estavik: https://estavik.com/ (voice listing entry, AI parsing of voice notes and WhatsApp, offline entry, CRM, buyer matching, photos, WhatsApp sharing)
   - AKRES: https://akrealestatesolutions.co.in/
   - Realatic: https://realatic.com/ (inventory, buyer matching, site-visit management, WhatsApp CRM, follow-ups)

**What the research supports:** an established workflow of multiple site visits, inventory management and repeated follow-ups.

**What it does NOT support (label these "Hypotheses to validate with broker interviews"):**
- That brokers forget property details
- That brokers want smart glasses or hands-free capture
- That brokers will pay the placeholder price

If the person adds smart-glasses user pain-point data they gathered, add it here under a clearly separate heading with its own sources.

## 5. Dash Echo constraints (hard limits)

**Supported:** voice input (noise-cancelling mics); individual camera snapshots for vision AI; text, voice and vision AI; open-ear speaker output; actions on a connected phone or laptop; wake word "Hey Echo".

**Not supported. Do not assume or depict:**
- Live video streaming or continuous camera analysis
- AR display or any on-glasses visual overlay (all visuals appear on the **phone**)
- Eye tracking or gesture recognition
- Extra sensors
- Real Dash SDK integration (out of scope)

**Product image:** use only the official Dash Echo image from the assignment: https://drive.google.com/file/d/1iGYYpUKsnL9IhM3yt_Gx5rRhvOVArgLB/view
Never replace the glasses with an AI-generated or inaccurate version.

**Image handling (do this in order):**
1. Check `public/assets/` for the Dash Echo image first (any of `dash-echo.png`, `.jpg`, `.webp`). If it is there, use it.
2. If it is not there, try the Drive link once. Drive links often cannot be read by build tools. If it fails, **stop and ask the person to download the image and drop it into `public/assets/`**. Do not substitute a generated or stock pair of glasses.
3. Do not scrape or copy images from dashglasses.com. The assignment supplies one official image; build every other slide yourself (see section 9, carousel row).

**Honest limitations to show on the page:**
- Photos inside a property need the owner's or seller's permission.
- The product does not verify legal ownership, valuation, exact dimensions or hidden structural defects.
- Spoken answers happen near the buyer. Open-ear audio is fairly private but not silent, so detailed numbers and comparisons are shown on the phone.

## 6. Scope

### Must build
1. **Landing page** (mobile-first, publicly hosted). First screen: 5–7 image carousel slides, heading, one-line description, **Buy Now**. Below: customer problem, workflow, portfolio, voice recall, buyer matching, benefits, research with citations, limitations, final CTA. It is an ecommerce product page, not a spec sheet.
2. **Buy Now** leads to a simulated early-access / checkout flow. Collect nothing real; no payment fields that submit anywhere. A price shown is a placeholder and labelled as unvalidated.
3. **Interactive prototype** inside a phone frame, all simulated: portfolio, property detail and sample report, simulated snapshot capture, simulated voice interaction, search and recall, buyer profile, buyer matching, comparison, editable WhatsApp draft.
4. **Reel and walkthrough preparation:** script, shot list, on-screen text, screen recordings.

### Do NOT build
- AI agents or real AI/API calls
- Backend, database, authentication
- Real camera or microphone access (never request permissions)
- Dash SDK integration
- Payment processing

All "AI" responses are prewritten and deterministic. Typing or tapping triggers canned replies.

## 7. Sample data (use consistently, change nothing)

**Buyer: Priya** — 3 BHK, Jaipur, budget ₹75 lakh–₹1 crore, covered parking, good natural light.

| Property | Price | Maintenance | BHK | Parking | Notes |
|---|---|---|---|---|---|
| Palm Residency, Tower B | ₹92 lakh | ₹3,200/month | 3 | Covered | Buyer liked balcony and natural light |
| Lakeview Heights | ₹88 lakh | ₹2,600/month | 3 | Open | Buyer concern: road noise |
| Cedar Grove | ₹96 lakh | Not recorded | 3 | Covered | Buyer liked layout |
| Green Valley Apartments | ₹72 lakh | ₹2,400/month | 2 | Covered | Below Priya's budget and BHK |

**Rules:**
- Any missing field displays exactly **"Not recorded"**. Never invent property facts (addresses, areas, floors, amenities, dimensions).
- Reports may have a "Missing or unverified" section.
- "Visible features described from photos" must only contain cautious, generic observations tied to the supplied photos, labelled sample.

**Key simulated lines:**
- Broker: "Hey Echo, add this property to my portfolio."
- Broker: "Hey Echo, what was the maintenance at Palm Residency?" → Echo: "₹3,200 per month, recorded during your first visit."
- Broker: "Hey Echo, find properties in my portfolio that match Priya's requirements."
- Also supported: "Which property had covered parking?", "Show me properties under ₹90 lakh.", "What was the price of the second property?", "Generate the property summary for Palm Residency."

**Expected matching logic (hardcode, explain on screen):**
- Palm Residency: strong match (3 BHK, in budget, covered parking, light noted)
- Lakeview Heights: partial (in budget, open parking, road noise concern)
- Cedar Grove: partial (in budget, covered parking, maintenance Not recorded)
- Green Valley: not a match (2 BHK, below the requested configuration)

## 8. Reel and walkthrough

**Reel hook:** "You've shown your buyer three apartments. Can you remember the maintenance charge of the first one?"
Then: simulated Echo recall (Palm Residency, ₹3,200), a quick look at the portfolio, then Priya's matching result. End with Buy Now / early access. Keep it short and vertical (9:16).

**Walkthrough structure (3:00 max):**
1. Customer and problem (0:00–0:35)
2. Research with citations, and what it does not prove (0:35–1:05)
3. Why glasses, and Echo hardware fit (1:05–1:35)
4. Prototype demo: recall, then matching (1:35–2:30)
5. How AI and tools built this fast, plus hypotheses to validate (2:30–3:00)

## 9. Stack and workflow (all free, ₹0)

Chosen for speed and for the person's existing React background. Inspect the repo first and adapt if something is already set up.

| Need | Choice | Why |
|---|---|---|
| App | Vite + React | Fast, free, one codebase for the landing page and the prototype |
| Styling | Tailwind CSS | Quick mobile-first layouts |
| Icons | lucide-react | Free, open-source |
| Animation | CSS and Framer Motion (optional) | Free; keep light |
| Routing | React Router, or a simple state switch | Landing at `/`, prototype at `/demo` |
| Data | Local `sampleData.js` | Deterministic, no backend |
| Fonts | Google Fonts (free) | Self-host if possible |
| Property photos | Free-licence stock (Unsplash or Pexels) or illustrated placeholders, labelled "sample" | No cost; no real people's homes |
| Carousel slides | 5–7 slides: the official Dash Echo image (slide 1, untouched), plus slides composed in code (HTML/CSS/SVG), prototype screenshots, and the Dash Echo image placed on designed backgrounds | Keeps the product accurate; no extra assets needed. Put image files in `public/assets/` |
| Hosting | Vercel, Netlify or GitHub Pages free tier | No card needed; public link |
| Reel and walkthrough video | Phone camera plus free editor (CapCut free tier, DaVinci Resolve, or Clipchamp), OBS for screen recording | No paid tools |
| Voiceover | The person's own voice; optionally free TTS | Walkthrough must be on camera anyway |
| AI help | Free tiers only | Never required at runtime |

**Rules:**
- No dependency that needs an API key, account with billing, or payment method.
- No watermark-heavy or licence-restricted assets; keep a short list of asset credits.
- Do not add analytics, trackers or real form backends. The early-access form stays client-side and stores nothing (or shows a confirmation only).

## 10. Build order

1. Scaffold project, set up Tailwind, add `sampleData.js`, add the Dash Echo image
2. Phone-frame prototype shell and the portfolio screen
3. Property detail and sample report, simulated capture flow
4. Simulated voice recall (tap mic, typed-style transcript, canned reply)
5. Buyer profile, matching with reasons and mismatches, comparison, editable WhatsApp draft
6. Landing page: carousel, hero, problem, workflow, benefits, research, limitations, CTA
7. Simulated Buy Now / early-access flow
8. Mobile QA (360–430px widths), deploy to a free host, test the public link in a private window
9. Record Reel and walkthrough, upload to Drive, set sharing, submit the form

## 11. Quality bar

- Mobile-first; check at 360px width
- Clear "Concept prototype, simulated data" labelling
- Every statistic carries its source and date next to it
- Hypotheses are labelled as hypotheses
- No claims of being first, only or verified
- No AR, no live-video, no on-glasses display anywhere in visuals or copy
- Plain, human copy; avoid generic AI-sounding phrasing

## 12. Open items (not assumed)

- Submission deadline: check the email from the assignment, not defined here
- Placeholder price: unvalidated, label as such
- Any smart-glasses user pain-point data the person collected: add to section 4 when provided

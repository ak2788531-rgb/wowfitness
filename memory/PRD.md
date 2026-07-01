# WOW Fitness Gym — Marketing Site PRD

## Original Problem Statement
Build a premium, modern, high-converting website for **WOW Fitness Gym at ISRO Layout** — Apple-inspired luxury design in black / white / neon-green, with glassmorphism, smooth animations, premium typography, and mobile-first responsive layout. Should feel more premium than Gold's Gym, Cult Fit, and Anytime Fitness.

## User Choices (confirmed)
- Pricing: placeholder prices (₹1,499 / ₹3,999 / ₹6,999 / ₹11,999)
- Backend: none (static marketing site only)
- Images: curated Unsplash / Pexels stock
- Trainers: sample profiles (editable in `constants.js`)
- Trial booking: WhatsApp-only deep link (no DB)

## Business Info
- **Address:** BMTC Bus Stop, Near Kumaraswamy Layout 2nd Stage, ISRO Layout, Bengaluru 560111
- **Phone:** +91 90197 10234
- **Rating:** 4.8 ★ (550+ reviews)
- **Hours:** Open Daily · 5:30 AM – 10:30 PM

## Architecture
- **Stack:** React 19 + Tailwind CSS + Framer Motion + Shadcn UI (Accordion for FAQ)
- **Fonts:** Clash Display (headings, via Fontshare), Manrope (body, via Google Fonts)
- **Colors:** #050505 obsidian bg · #CCFF00 neon green accent · pure white text
- **All content editable in:** `/app/frontend/src/lib/constants.js`

## Site Sections (in order)
1. Loader (1.4s intro)
2. Sticky Navbar + animated active pill + mobile menu
3. Hero — fullscreen image + animated headline + 3 CTAs + stat strip
4. Marquee ribbon (Strength · Discipline · Community · …)
5. About + Why-Choose-Us grid
6. Programs — 12 program cards with lucide icons
7. Membership — 4 pricing cards (Monthly / Quarterly / Half-Year★ / Annual)
8. Trainers — 3 coach cards with grayscale→color hover + socials
9. Transformation — draggable before/after slider + testimonial quote
10. Gallery — masonry grid + full-screen lightbox with keyboard nav
11. Testimonials — 3-column auto-scrolling marquee
12. Facilities — 12-icon grid
13. FAQ — Shadcn accordion (7 questions)
14. Contact — address + Call/WhatsApp/Directions buttons + Google Maps iframe
15. Footer — CTA strip + quick links + programs + contact + social
16. Floating actions — WhatsApp + Call (always visible) + Back-to-top (after 800px scroll)

## Implementation Status — Dec 2025 (v1 MVP)
- ✅ Fully responsive dark-mode marketing site
- ✅ All sections + interactions built
- ✅ SEO: meta tags, OG tags, JSON-LD `HealthClub` schema, canonical title
- ✅ Loader / smooth-scroll / scroll animations / active nav pill
- ✅ Floating WhatsApp + Call + Back-to-top
- ✅ Google Maps embed with dark filter
- ✅ Frontend testing: 100% pass (0 issues) — see `/app/test_reports/iteration_1.json`

## Prioritized Backlog

### P0 — Owner-editable (do first when handing over)
- [ ] Replace stock trainer photos with real trainer portraits
- [ ] Confirm final pricing in `constants.js` → `PLANS`
- [ ] Add real Instagram / Facebook / YouTube URLs (currently `#`)

### P1 — Nice enhancements
- [ ] Contact/lead form → save to MongoDB + admin panel (`Add DB later`)
- [ ] Replace hero image with a short muted MP4 loop (H.265/WEBM)
- [ ] Add member portal / class booking with calendar
- [ ] Blog / articles for SEO (yoga tips, nutrition, transformations)

### P2 — Growth
- [ ] Analytics: GA4 + Meta Pixel
- [ ] WhatsApp Business API auto-reply
- [ ] Referral / discount code system
- [ ] Google Reviews live pull (Places API)

## Key Files
- `/app/frontend/src/pages/Home.jsx` — composes all sections
- `/app/frontend/src/components/site/*.jsx` — one file per section
- `/app/frontend/src/lib/constants.js` — all content: phone, plans, trainers, FAQs, testimonials, gallery
- `/app/frontend/src/index.css` — theme tokens, fonts, glass utilities
- `/app/frontend/public/index.html` — SEO meta + JSON-LD schema

# Trecaffè — Website

Production-grade website for **Trecaffè**, an artisan coffee shop in Rome (Via dei Due Macelli, 107). Built with Next.js 15, Tailwind CSS, Framer Motion, and next-intl.

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS with custom brand tokens |
| Animation | Framer Motion |
| i18n | next-intl (Italian + English) |
| Email | Resend |
| Validation | Zod |
| UI Primitives | Radix UI (shadcn-style) |
| Icons | Lucide React |
| Fonts | Cormorant Garamond + Inter via next/font |
| Deploy | Vercel |

---

## Quick start

```bash
# 1. Clone / enter directory
cd trecaffe

# 2. Install dependencies
npm install

# 3. Copy env file and fill in values
cp .env.example .env.local

# 4. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/it` by default. Switch to English at `/en`.

---

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `RESEND_API_KEY` | Yes (for email) | API key from [resend.com](https://resend.com) |
| `CAFE_EMAIL` | Yes (for email) | Destination address for reservation requests (e.g. `info@trecaffe.it`) |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical base URL (default: `https://trecaffe.it`) |

> **Note:** The site builds and runs without email env vars set. The reservation form will return a server error if `RESEND_API_KEY` or `CAFE_EMAIL` is absent — the Google Maps booking button works independently of these.

---

## Sections

1. **Sticky Nav** — transparent over hero, solid cream on scroll; sheet menu on mobile; IT/EN toggle
2. **Hero** — full-viewport with Unsplash fallback image; word-by-word Framer Motion stagger headline
3. **About** — two-column asymmetric layout with parallax image; brass frame accent; stats strip
4. **Il menù** — tabbed (`Caffè · Pasticceria · Panini · Dolci`) with Framer Motion `layoutId` indicator; 22 items
5. **Galleria** — CSS masonry grid (6 images); hover zoom + caption overlay; full keyboard-accessible lightbox
6. **Recensioni** — auto-advancing carousel, 5 reviews, 4.6★ / 5,616 reviews badge; Google Maps deep link
7. **Prenota** — primary path: Google Maps reservation link; secondary: shadcn Dialog form → Next.js Server Action → Resend dual email (cafe + guest confirmation) + animated success state
8. **Trovaci** — Google Maps embed + address / hours / phone / directions link
9. **Footer** — logo, address, phone, social links, copyright

---

## Routing / i18n

- `/` redirects to `/it` (via next-intl middleware)
- `/it` — Italian (default)
- `/en` — English
- All copy lives in `messages/it.json` and `messages/en.json`

---

## Deployment to Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add env vars: `RESEND_API_KEY`, `CAFE_EMAIL`
4. Deploy — no extra config needed

### Custom domain

Point `trecaffe.it` to Vercel, then update `metadataBase` in [app/[locale]/layout.tsx](app/[locale]/layout.tsx) if you change the domain.

---

## Before going live — recommended TODOs

- [ ] **Replace Unsplash images** with real cafe photography. Update `src` props in `Hero.tsx` and `Gallery.tsx`. Use `next/image` with proper `sizes` props.
- [ ] **Verify Resend sender domain** — `noreply@trecaffe.it` must be a verified Resend sender; otherwise use your Resend onboarding domain for testing.
- [ ] **Confirm Google reservation URL** — test `https://www.google.com/maps/reserve/v/dine/c/HyTPhNXg_tY?...` still resolves to the correct booking flow.
- [ ] **Update social links** in `Footer.tsx` with real Instagram/Facebook handles.
- [ ] **Add real geo coordinates** — current coordinates in JSON-LD (`41.9054, 12.4824`) are approximate; verify against Google Maps pin.
- [ ] **Lighthouse audit** — run `npx lighthouse https://your-vercel-preview.vercel.app --view` and address any issues before going live.
- [ ] **Test reservation email end-to-end** — submit the form with a real address and verify both the cafe notification and guest confirmation arrive.
- [ ] **Add `og-image.jpg`** to `public/` for non-Edge OG fallback (the Edge OG image route handles this automatically on Vercel, but a static fallback is good practice).
- [ ] **Cookie/privacy notice** — if serving EU visitors, add a minimal GDPR banner.

---

## Brand tokens (Tailwind)

| Token | Hex | Usage |
|---|---|---|
| `espresso` | `#2B1810` | Primary text, dark surfaces |
| `cream` | `#F5EDE0` | Page background |
| `crema` | `#E8D5B7` | Warm secondary surfaces |
| `terracotta` | `#B5532E` | CTAs, accents |
| `brass` | `#A47E3B` | Gold accents, dividers, icons |
| `ink` | `#1A0F08` | Deepest contrast, overlays |

---

## Screenshots

_Add screenshots after first Vercel deploy. Suggested shots:_
- Hero (desktop 1440px)
- Menu tabs (mobile 375px)
- Reservation modal open
- Gallery lightbox
- Lighthouse score panel

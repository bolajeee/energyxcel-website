# EnergyXcel website: rules for any AI or developer working here

Static Astro site for EnergyXcel Limited (downstream petroleum supply and haulage, Nigeria).
Audience: procurement officers at institutions and businesses. Job of the site: trust, then a quote request.

## Facts and copy
- All company facts live in `src/data/company.ts`. Never hard-code an RC, permit number, phone or address in a page.
- Never invent claims, statistics, clients, testimonials, ratings, avatars or years in business. EnergyXcel is a new company.
- No prices anywhere. Petroleum prices move daily; say "quoted on the day".
- "Supplies the High Court", never "partner". Cite the 10,000 litres AGO volume, never the order value.
- The company's regulator is NUPRC (permit on file). Do not mention any other regulator or approval the client has not documented.
- Never publish any director's date of birth, home address or personal email. From the CAC status report only the company-details page (personal email redacted) may be shown.
- Document images in public/docs must be redacted first: no prices, totals or bank details (sales orders/invoices), no personal emails.
- Plain English a buyer reads in three seconds. Sentence case. No filler ("cutting-edge", "seamless", "solutions").
- Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.

## Brand tokens (from the approved stationery; use the CSS variables in `src/styles/global.css`)
- Surfaces: white and `--tint` #F6F7FB. Text: `--navy` #1C1D3A headings, `--text` #2E3050 body, `--muted` #5E6180.
- Accent: `--violet` #5B5BD6 for primary buttons and links only.
- `--sky` #6FA6EA and `--mint` #8ED8B6 appear only inside brand devices: the tri-colour ribbon, the lines that rise from it, icon tiles and the three promise colours.
- The violet to sky to mint gradient is the client's brand, not a generic AI gradient. Use it only as the ribbon device. No other gradients on text or backgrounds, except the hero haze and icon tiles.
- Type: Poppins only (400, 500, 600). Body 17px minimum. Headings 600, tight tracking.
- Spacing: the `--space-*` scale (8px base). Radius 6px controls, 10px cards, 12px icon tiles. Nothing rounder.
- Icons: Lucide via `Icon.astro`, one colour or inside an icon tile. No emoji, no sparkle icons.

## Bans
- Rows of three identical cards. Use lists, asymmetric layouts or a single feature instead.
- Glassmorphism, glow blobs, neon, decorative purple-to-blue washes, fake dashboards, stock handshake photos.
- New UI libraries (React, shadcn/ui, Tailwind) without a reason a visitor would notice. This is a static site.
- More than one big motion moment per page. The hero scroll is the moment on the homepage; the rest is subtle (ribbon shine, card tilt on mouse, footer reveal).

## Required states and access
- Every animation has a `prefers-reduced-motion` path. Infinite animations are switched off, not shortened.
- Forms: inline error per field, focus moves to the first error. The quote form has no server: it composes a mailto email to the company address from the visitor's email app, so never claim it was "sent"; say the email is ready and give the phone number as a fallback. If a server handler is added later: disable the button while sending and show success only when it returns `{ ok: true }`.
- Visible focus ring on everything clickable; 44px minimum touch targets; WCAG AA contrast.
- Images have alt text; decorative SVG is `aria-hidden`.

## Done means
- `npm run build` passes.
- Screenshots checked at 390px and 1440px (and 1280px): no horizontal scroll, no text over the truck, no console errors.
- Copy checked against the rules above.

# EnergyXcel website: rules for any AI or developer working here

Static Astro site for EnergyXcel Limited (downstream petroleum supply and haulage, Nigeria).
Audience: procurement officers at institutions and businesses. Job of the site: trust, then a quote request.

## Facts and copy
- All company facts live in `src/data/company.ts`. Never hard-code an RC, permit number, phone or address in a page.
- Never invent claims, statistics, clients, testimonials, ratings, avatars or years in business. EnergyXcel is a new company.
- No prices anywhere. Petroleum prices move daily; say "quoted on the day", and show what a quote includes (product, litres, delivery site, date) so the buyer knows what to expect.
- Give buyers several contact routes (phone, email, quote form) and a plain reason for each field the form asks.
- "Supplies the High Court", never "partner". Never cite the sales order (SO-1526) or its volume or value anywhere. Order size is shown as 100,000 litres and above (`capacity.bulkOrder`).
- The company's regulator is NUPRC (permit on file). Do not mention any other regulator or approval the client has not documented.
- Never publish any director's date of birth, home address or personal email. From the CAC status report only the company-details page (personal email redacted) may be shown.
- Document images in public/docs must be redacted first: no prices, totals or bank details, no personal emails.
- Plain English a buyer reads in three seconds. Sentence case. No filler ("cutting-edge", "seamless", "solutions").
- Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.

## Brand tokens (from the approved stationery; use the CSS variables in `src/styles/global.css`)
- Palette confirmed against the client's Canva brand sheet (navy #1C1D3A, violet #5B5BD6, sky #6FA6EA, mint #8ED8B6, soft violet #8C8FF2, cloud #F6F7FB, mint tint #EAF7F0). No colour outside this sheet and its text greys.
- Surfaces: white, `--tint` #F6F7FB (cloud) and `--tint-mint` #EAF7F0 (soft panels). Navy for dark sections. Text: `--navy` #1C1D3A headings, `--text` #2E3050 body, `--muted` #5E6180.
- Accent: `--violet` #5B5BD6 for primary buttons and links. `--violet-soft` #8C8FF2 for violet on dark only.
- `--sky` #6FA6EA is the secondary accent and `--mint` #8ED8B6 the highlight, per the brand sheet. Use them as flat colour, one at a time: proof and status marks, chart-like figures, borders, underlines, small badges, icon tiles, the ribbon and the three promise colours. Never as text on white (contrast), and never both inside one small element except the ribbon.
- The violet to sky to mint gradient is the client's brand, not a generic AI gradient. Use it only as the ribbon device. No other gradients on text or backgrounds, except the hero haze, icon tiles and the soft pointer light on hovered cards.
- Type: Poppins only (400, 500, 600). Body 17px minimum. Headings 600, tight tracking.
- Spacing: the `--space-*` scale (8px base). Radius 6px controls, 10px cards, 12px icon tiles. Nothing rounder.
- Icons: Lucide via `Icon.astro`, one colour or inside an icon tile. No emoji, no sparkle icons.

## Depth (how the site gets richer without breaking the brand)
The logo is flat overlapping planes in violet, sky and mint. Depth comes from the same idea: layers, not effects.
- Layer surfaces: white, cloud and mint tint panels stacked and overlapping, with navy sections as the dark counterpoint. A card or panel may overlap the section above it (as the credentials card overlaps the hero).
- Elevation: at most three levels (resting, raised, overlay). Shadows are soft, offset downward, tinted with navy at low opacity. No coloured glow, no spread halos, no shadow on every element.
- Edges: a 1px `--line` border plus a rest-state shadow on raised cards. A 3 to 4px flat sky or mint edge on a featured card or proof item is allowed, one per section.
- Navy sections: flat navy with soft violet and sky as accents on dark. A faint grid or grain is allowed only if it does not lower text contrast; no radial washes.
- Photography and documents add depth: real photos with a navy overlay of at most 60% for text; document images in a tinted frame with the raised shadow.
- Motion depth stays subtle: parallax or card tilt only under the motion rules, never on text blocks.
- Hovered cards that tilt get a soft violet light that follows the mouse (violet-soft at about 14%, hover only). Mouse users only, switched off for touch and reduced motion. It is the one glow allowed; no other coloured glow.
- Use the plain tint (cloud) for tinted sections. The mint tint is for small panels and highlights, not whole sections, so the page does not carry too many colours.
- A flat colour layer is the first choice; a gradient is not a depth tool.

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

## Speed budget (a slow site breaks trust; these are rules, not goals)
- Core Web Vitals at the 75th percentile on mobile: LCP 2.5s or less, INP 200ms or less, CLS 0.1 or less.
- Critical-path JavaScript under 170KB compressed (web.dev baseline). No third-party scripts unless the client asks for one and the reason is written down.
- Hero frames are the main cost. Baseline on staging `8c825ff` (91 frames per set, all loaded): 4.9MB mobile, 7.1MB desktop, about 11MB desktop-HD. Lighthouse still scores 99 to 100 with that payload, so the caps below are measured in bytes, not scores.
- First-load cap: everything transferred before the first hero view is usable (HTML, CSS, JS, fonts, poster, first frames) is at most 1MB on mobile and 1.5MB on desktop. Check it with a throttled network trace.
- Total hero ceiling: all hero frames together are at most 2MB on mobile, 3MB on desktop and 3.5MB on large screens (the 1440px set, raised from 3MB on 2026-12-25 to keep all 91 frames), after they finish loading. No frames at all on slow connections, data saver or reduced motion.
- These caps are proposed values, set 2026-12-25 and not yet tested against animation smoothness. Change them here, with the reason, if a smoother result needs more.
- The first frame is the LCP image: `fetchpriority="high"`, never lazy. The remaining frames load progressively, after the page is usable.
- Visitors on slow connections (saveData, 2g/3g) or with reduced motion get the poster only, with no frame download.
- Images: WebP or AVIF, `width` and `height` set, `srcset` where sizes differ, lazy only below the fold.
- Fonts: WOFF2, subset, `font-display: swap`, Poppins 400/500/600 only.
- Hashed filenames for heavy assets (hero frames, docs, brand files) with `Cache-Control: public, max-age=31536000, immutable`. HTML is revalidated.

## Loading screen
- A wait under 1 second shows nothing. Longer, show an indicator that reflects real progress.
- It lifts when the first frames are ready, not on a timer. The one allowed timer is an 8 second failsafe so a failed download cannot trap a visitor. It never blocks the quote path, and visitors who cannot load the frames still reach the content.
- Large-screen hero frames (1920px) are AVIF, because 1440px WebP at the same weight looked blurry on big monitors. The page checks that the browser can read AVIF and otherwise uses the 1200px WebP set. Re-check sharpness on a 1920px screen whenever the frame settings change.
- Hero frames: keep every frame and show the nearest one. Shrink the frames, not the frame count: dropping every second frame made the scroll choppy, and blending neighbouring frames ghosts the truck.
- Skipped entirely for reduced motion and slow connections.

## Motion tokens
- Use named durations and easings from `src/styles/global.css`; no one-off values. Feedback about 100ms, panels and reveals 200 to 300ms, the signature hero moment up to about 600ms. Entrances ease-out; keep one exit rule across the site.
- Animate `transform` and `opacity` only. Press feedback is a small scale (0.97) with no overshoot; no squash, stretch or bounce on this site. The one exception is the hero Scroll cue: its arrow bounces up to 7px, it is switched off for reduced motion, and the cue fades out once scrolling starts.
- Do not animate things used many times a day or keyboard-driven actions. Total stagger under 500ms.
- Anything that auto-plays for more than 5 seconds has a pause control.
- Count-up numbers reserve their final width and put their unit on its own line, so nothing around them moves while they run.

## Distinctiveness (so it does not read as a template)
- Each page has one thing a buyer would remember, built from real material: a real photo, a real document, a specific number from `company.ts`.
- Test the homepage hero: if it could sit on 40 other sites after a find-and-replace, rewrite it with something only EnergyXcel can say.
- Do not default to bento grids, glass cards, one shared shadow on every card, or a rounded icon tile above every heading.

## Security and delivery
- Static first. Add a server route only when a requirement proves it.
- Headers live in `vercel.json`: HSTS (2 years, no includeSubDomains or preload until the owner confirms every subdomain is HTTPS), nosniff, referrer policy, a restrictive Permissions-Policy, Cross-Origin-Opener-Policy, X-Frame-Options and a `frame-ancestors` policy.
- The Content Security Policy comes from Astro (`security.csp` in `astro.config.mjs`), written into each page as a meta tag with hashes, and it is enforced. A meta tag cannot be Report-Only, so it was verified instead: all seven pages load with no violations and the hero, reveal, counters, form and map work. Hand-written `is:inline` scripts are hashed from source by the config, so editing one needs no extra step.
- Any new outside origin (a font, script, map, analytics) must be added to the directives in `astro.config.mjs` with a stated reason, then re-run the all-pages console check. No inline event handlers or `style=` attributes in markup; no `unsafe-inline`.
- Commit the lockfile, install with `npm ci` in CI, run `npm audit`. No secrets in the repo.
- If a form handler is added: validate input on the server, rate-limit it, and add spam protection.

## Before big changes
- Follow the Design Master 1.1 research steps first (discovery brief, moodboard from real shipped sites, accessibility target, performance budget). The guide lives with the project owner, outside the repo.
- Settle disagreements between rules here and the guide in this file, not in the code.

## Done means
- `npm run build` passes.
- Mobile Lighthouse run checked against the speed budget, with the numbers recorded in the commit or PR.
- Screenshots checked at 390px and 1440px (and 1280px): no horizontal scroll, no text over the truck, no console errors.
- Reduced-motion and slow-connection paths checked: poster only, no frame download, nothing hidden.
- Security headers present on the deployed preview.
- Copy checked against the rules above.

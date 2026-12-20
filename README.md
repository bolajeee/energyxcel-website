# EnergyXcel Limited website

Static marketing site for energyxcelltd.com, built with [Astro](https://astro.build) and GSAP.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
```

Upload the contents of `dist/` to any static host. DNS for energyxcelltd.com is pointed after the build.

## Where things live

| Path | What |
| --- | --- |
| `src/data/company.ts` | All company facts (RC, permit, address, phone, reference client). Change facts here only. |
| `src/styles/global.css` | Brand tokens: colours, Poppins type scale, spacing, buttons, ribbon. |
| `src/components/ScrollHero.astro` | Scroll-driven tanker hero (canvas frame sequence + GSAP ScrollTrigger). |
| `src/pages/` | Home, About, Products, Compliance, Contact, Privacy, 404. |
| `public/quote.php` | Quote form handler (needs PHP `mail()`). |
| `media/hero-source/` | The approved 16:9 and 9:16 hero clips. |
| `scripts/make-hero-frames.sh` | Cuts the clips into WebP frames: `npm run hero:frames` (needs ffmpeg). |

## Hero

The clips are cut into ~91 WebP frames per orientation (about 4 MB each). The first frame shows at once as a normal image; the rest load in the background and a canvas draws the frame that matches scroll progress. Phones in portrait get the 9:16 set. Visitors with reduced motion or data saver on see the still first frame only.

If you replace the clips, run `npm run hero:frames` and update `FRAME_COUNT` in `ScrollHero.astro` if the count changes.

## Before launch

- [ ] Directors confirm draft copy (About "Who we are", process steps, commitments, privacy policy).
- [ ] Confirm other products beyond AGO; add them to Products and the quote form.
- [x] Redacted document images in `public/docs/` (permit, Oyo supplier certificate, CAC company-details page, SO-1526). Add new ones via `documents` in `src/data/company.ts`.
- [ ] Replace the Oyo supplier certificate after its February 2027 renewal.
- [ ] Quote form: confirm the host runs PHP with `mail()`. If not, point the form `action` at a form service and keep the JSON `{ ok: true }` check in `contact.astro`.
- [ ] Add Google Analytics 4 and verify Search Console once the domain is live.

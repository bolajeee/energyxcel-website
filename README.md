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
| `scripts/make-hero-frames.sh` | Cuts the clips into full-size frames in `media/hero-frames-full/` (not shipped): `npm run hero:frames` (needs ffmpeg). |
| `scripts/shrink-hero-frames.mjs` | Shrinks those frames into the set the site ships, in `public/hero/<version>/`: `npm run hero:shrink`. |

## Hero

The clips are cut into 91 frames per set. Phones in portrait get a 640px WebP set (about 1.9 MB in total), desktops a 1200px WebP set (about 2.6 MB), and large screens a 1920px AVIF set (about 3.4 MB; browsers that cannot read AVIF use the 1200px set). Frame 001 shows at once as a normal image; every fifth frame loads first, the rest load when the browser is idle, and a canvas draws the frame that matches scroll progress. Visitors with reduced motion, data saver or a 2g/3g connection see the still first frame only. The byte caps are in `CLAUDE.md`.

If you replace the clips, run `npm run hero:frames` then `npm run hero:shrink`, and change the version folder (`VERSION` in the shrink script and `HERO` in `ScrollHero.astro`). The folder is cached for a year, so a changed file needs a new path. The frame count is read from the files at build time.

## Before launch

- [ ] Directors confirm draft copy (About "Who we are", process steps, commitments, privacy policy).
- [ ] Confirm other products beyond AGO; add them to Products and the quote form.
- [x] Redacted document images in `public/docs/` (permit, Oyo supplier certificate, CAC company-details page). Add new ones via `documents` in `src/data/company.ts`.
- [ ] Replace the Oyo supplier certificate after its February 2027 renewal.
- [ ] Quote form: confirm the host runs PHP with `mail()`. If not, point the form `action` at a form service and keep the JSON `{ ok: true }` check in `contact.astro`.
- [ ] Add Google Analytics 4 and verify Search Console once the domain is live.

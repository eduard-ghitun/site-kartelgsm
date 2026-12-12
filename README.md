# Kartel GSM website

Romanian service website built with React, TypeScript, Vite, Tailwind CSS, React Router, Lucide React, and Motion. Three real photographs supplied by the owner are used in the hero, service, workshop, and store sections. Other illustrations remain clearly marked placeholders, and business claims require owner confirmation before public launch.

## Run locally

```bash
npm install
npm run dev
```

Build and preview the production output:

```bash
npm run build
npm run preview
```

`npm run build` type checks the project, builds the browser bundle, prerenders the public routes to HTML with page-specific SEO metadata and JSON-LD, writes a static `404.html`, and creates `sitemap.xml` and `robots.txt`. The `vercel.json` file enables clean direct URLs on Vercel.

## Update before launch

1. **Business details:** Edit [`src/config/business.ts`](src/config/business.ts). The storefront name, supplied address, hours, WhatsApp number, Facebook and TikTok links, Google Maps URL, and canonical domain are configured. Verify these details before publication. Add a voice-call number, email, Google Business Profile URL, and warranty details only after verification. Actions without configured contact details stay hidden. Add legal operator details to the privacy page.
2. **Services:** Review each entry in [`src/data/services.ts`](src/data/services.ts). Set `status: 'confirmed'` only for services actually offered, and revise symptoms/copy as needed. All publicly linked service pages are indexable; the editorial status does not control SEO indexing.
3. **Prices and supported devices:** Add owner-approved rows to [`src/data/prices.ts`](src/data/prices.ts) and confirmed brands/models to [`src/data/brands.ts`](src/data/brands.ts). No prices or durations are invented. The price finder can prepare a message for unlisted repairs.
4. **Equipment:** Replace the draft items in [`src/data/equipment.ts`](src/data/equipment.ts) with identified equipment names, accurate descriptions, benefits, and real photographs.
5. **Reviews:** Add only verified customer reviews to [`src/data/reviews.ts`](src/data/reviews.ts). The reviews section stays hidden while the list is empty.
6. **FAQ:** Confirm the answers in [`src/data/faq.ts`](src/data/faq.ts), especially diagnosis charges, appointment policy, data handling, and warranty.
7. **Analytics:** The React integration for Vercel Web Analytics is included. Enable Web Analytics for this project in the Vercel dashboard after deployment to receive visit data.

## Photographs

Replace the placeholder SVGs in these folders with photographs of the actual business:

| Folder | Needed photograph |
| --- | --- |
| `src/assets/images/hero/` | Real workbench photo supplied; a technician at work would be useful later |
| `src/assets/images/services/` | The transfer of data between phones uses a clearly labeled illustrative image; replace it with a real service photo if available |
| `src/assets/images/workshop/` | Real workbench photo is used through the shared equipment data |
| `src/assets/images/equipment/` | Real microscope photo supplied; other named equipment can be added after confirmation |
| `src/assets/images/store/` | Real interior photo supplied; exterior storefront photo is still needed |
| `src/assets/images/about/` | Real team or workshop portrait |

The supplied originals are preserved beside 960 px and 1600 px WebP derivatives. `scripts/prepare_photos.py` documents the restrained brightness, contrast, and sharpness adjustments. Responsive `srcSet` is used in the homepage image sections. Update Romanian alt text when replacing an image. The hero is prioritized; other images use lazy loading. SVG placeholders do not need raster derivatives.

## Routes

`/`, `/reparatii`, `/reparatii/:slug`, `/preturi`, `/atelier`, `/despre-noi`, `/contact`, `/confidentialitate`, `/cookies`, and a custom 404 page.

## Verification

Run `python scripts/check_site.py` while the production preview is available at `http://127.0.0.1:4173`. This checks direct routes, images, JavaScript errors, horizontal overflow at the nine requested widths, pricing selection, mobile menu, and workshop lightbox. Screenshots are saved in `qa-artifacts/`.

Run `python scripts/check_accessibility.py` against the same preview for automated WCAG checks on representative pages at mobile and desktop widths. This is a spot check and does not replace a full manual accessibility review.

Run `python scripts/check_seo.py` after `npm run build` to validate the 18 sitemap entries, robots reference, unique titles and descriptions, canonical URLs, indexability, and LocalBusiness JSON-LD in the prerendered output.

## Deploy on Vercel

Import this repository as a Vite project. Use `npm run build` as the build command and `dist` as the output directory. The configured canonical origin is `https://www.servicekartelgsm.ro`; update it in `business.domain` if the production domain changes. Complete and confirm the business details and photographs above before publishing. The build outputs static HTML for every listed route and a root `404.html`; `vercel.json` enables extensionless URLs.

Review the privacy and cookies text with the business owner before publication. Update it if analytics, forms, or other external services are introduced.
# site-kartelgsm

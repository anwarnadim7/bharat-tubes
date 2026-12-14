# Bharat Tubes Corporation — website redesign demo

Demo redesign for Bharat Tubes Corporation, Secunderabad (steel pipe distributor since 1974).
Website concept developed by Zify Globo Private Limited. Demo only — not the company's
official launched website. Live demo: https://bharat-tubes.zpage.in/

12 pages, clean URLs, static HTML/CSS/JS. Deploy: Vercel (`cleanUrls`) or any static host.
Routes are unchanged from the previous demo, so no redirects are needed.

## How the source is organised

- The HTML files in this folder are **generated**. Do not hand-edit them — edit
  `../build.py` (page templates and copy) or `assets/products.js` (structured product
  and principals data, the single source for cards, product pages and form options),
  then regenerate:

  ```
  cd .. && python3 build.py
  ```

  `build.py` reads `PRODUCTS`/`PRINCIPALS` from `assets/products.js` via Node, so Node
  must be available. It rewrites all 12 HTML files and `sitemap.xml`.

## Manufacturer data — single source of truth

`PRINCIPALS` in `assets/products.js` is the **only** place manufacturer names,
logos and verification status live. Each entry has an `id` and a `status`:
`confirmed` (named on the company's own website) or
`subject-to-confirmation` (logo in demo material only — always labelled
wherever it appears, never listed as a product make). Each product's `makes`
is a list of manufacturer ids into that table. Homepage, product pages,
principals, about, why-choose-us, the contact FAQ and the footer all generate
their manufacturer mentions from this data — never hardcode a manufacturer
name in page copy, or the site can contradict itself. To confirm or remove a
manufacturer, edit `PRINCIPALS` (and any product `makes` ids), regenerate,
and every page updates together.

## Product images — replacing with company photography

Each product has its own image; the hero/warehouse photographs are never used
as product images. To swap in real Bharat Tubes photographs, replace the file
(same name, WebP) or point `img` in `assets/products.js` at the new file and
regenerate:

| Product | File | Current size |
|---|---|---|
| GI & MS ERW Pipes | `assets/product-erw-pipes.webp` | 1200×600 |
| Seamless Pipes & Tubes | `assets/product-seamless-tubes.webp` | 640×480 |
| Boiler & Air Heater Tubes | `assets/product-boiler-tubes.webp` | 1200×800 |
| Spiral Welded & Large Diameter Pipes | `assets/product-spiral-pipes.webp` | 1200×900 |

Supply replacements at **1200×800 (3:2)** or larger. Display cropping is
consistent regardless of source ratio (cards 16:10, product hero 4:3, both
`object-fit: cover`), so keep the subject centred. Update `imgW`/`imgH`/`alt`
in `assets/products.js` when dimensions change. Section photographs
(`hero-pipe-warehouse*.webp`, `warehouse-pipe-bundles.webp`,
`stockyard-large-pipes.webp`, `dispatch-pipe-yard.webp`) are illustrative
slots labelled as such on the page.

## Enquiry pre-selection

Product cards and related-product links point to `/enquiry?product=<slug>`
(e.g. `/enquiry?product=seamless-pipes-tubes`); `assets/site.js` reads the
parameter and pre-selects the matching form option (options carry the slug in
`data-slug`). Product pages embed the same form with the product already
selected. A plain product name in the parameter is also accepted.
- `assets/style.css` — design system (deep navy / steel grey, Barlow via Google Fonts).
- `assets/site.js` — mobile drawer, Products dropdown, product filter, quotation form.
- `assets/*.webp` — optimised photographs and manufacturer logos. All photographs are
  illustrative stand-ins and must be replaced with the company's own before launch.

## Fact rules baked into the copy (do not regress)

- Bharat Tubes is a **distributor, not a manufacturer**, founded 1974 by Jogi Ram Agarwal.
- Only Tata Steel, Jindal Star, Jindal Hissar, Maharashtra Seamless Ltd (MSL) and
  Surya Pipes are named on the company's own website. APL Apollo, JR Seamless and
  Jindal India logos appear in demo material but are **unverified** — the site labels
  them "subject to confirmation" and never claims authorised distributorship for anyone.
- No employee counts, client counts, certifications, awards, testimonials, customer
  names or project claims — none are verified.
- Grades, sizes, classes and standards are shown as "available on request — subject to
  confirmation" until the company verifies its range.
- Hollow Sections and API 5L pages were intentionally omitted — neither product appears
  on bharattubes.com (verified 9 Dec 2026).
- The quotation form has **no backend**. It composes a WhatsApp message (or email) for
  the visitor to send; it never shows a fake success state. Backend submission is
  pending integration (see `assets/site.js` header comment).
- Footer carries the concept credit and demo disclaimer on every page.

## Pending integration (not yet built)

- **Quotation form backend** — no endpoint exists. The form composes a WhatsApp
  message or email for the visitor to send; it never shows a fake success state.
  Still needed: submission endpoint, server-side validation, spam protection
  beyond the client-side honeypot, and enquiry routing/recipient workflow.
- **File upload** — the document field is UI only. WhatsApp cannot carry the
  attachment from the form; the microcopy tells visitors to attach the file in
  the WhatsApp chat or email. Real upload handling arrives with the backend.
- **Analytics** — no GA4/Search Console tags are installed.
- **Canonical domain** — canonicals point at the demo subdomain
  (bharat-tubes.zpage.in) and must switch on launch.

See `../audit-findings-14-dec-2026.md`, `../round-two-report-14-dec-2026.md`,
`../final-refinement-report-14-dec-2026.md` and
`../verification-checklist-14-dec-2026.md`.

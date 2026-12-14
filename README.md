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

See `../audit-findings-14-dec-2026.md` and `../verification-checklist-14-dec-2026.md`.

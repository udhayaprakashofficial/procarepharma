# Procare Pharma and Specialities

Next.js website for **Procare Pharma and Specialities** — pharmaceutical catalogue with PharmEasy-inspired UI (Open Sans, teal accents, product carousels).

## Stack

- **Frontend:** Next.js App Router, React, Tailwind CSS, Open Sans
- **Backend:** Next.js Route Handlers (`/api/*`)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/products` | GET | List products (`?q=`, `?category=`, `?filter=featured\|new\|trending`) |
| `/api/products/[slug]` | GET | Product detail + related |
| `/api/categories` | GET | Categories with product counts |
| `/api/contact` | POST | Sales enquiry (`name`, `phone`, `message`, optional `email`, `product`) |

## Pages

- `/` — Homepage
- `/products` — Catalogue with filters
- `/products/[slug]` — Product detail
- `/about` — Company & certifications
- `/contact` — Enquiry form + sales contacts

## Brand notes

- Logo placeholder uses Procare blue / purple / magenta mark (replace with final logo asset later)
- Product data lives in `src/data/products.ts`
- Company contacts & certifications in `src/data/company.ts`

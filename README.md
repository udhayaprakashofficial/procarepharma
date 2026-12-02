# Procare Pharma and Specialities

Corporate pharmaceutical website for **Procare Pharma and Specialities**.

Design language is inspired by modern global pharma corporate sites (layout, typography hierarchy, green accent system) — **all content and products are Procare’s own**.

## Stack

- **Frontend:** Next.js App Router, React, Tailwind CSS
- **Fonts:** Plus Jakarta Sans + Libre Baskerville
- **Backend:** Next.js Route Handlers (`/api/*`)
- **Imagery:** Free Unsplash stock photos in `public/images/stock/`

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
| `/api/contact` | POST | Sales enquiry |

## Pages

- `/` — Corporate homepage
- `/products` — Catalogue
- `/products/[slug]` — Product detail
- `/about` — Company & quality
- `/contact` — Enquiry form + sales contacts

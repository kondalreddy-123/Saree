# Aavरण — Saree Storefront

A responsive frontend catalogue for a saree business. Customers can browse products, search/filter/sort the sample catalogue, view product details and open WhatsApp with a product-specific pre-filled enquiry.

## Scope

This is a **frontend-only** implementation based on the supplied internship task sheet. It does not include online payments, checkout, customer accounts, order management, inventory management, admin dashboard or WhatsApp automation.

## Requirements

- Node.js 18+
- npm

## Install and run

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Configure WhatsApp

Edit `.env` and replace the placeholder with the business WhatsApp number in international format, digits only:

```env
VITE_WHATSAPP_NUMBER=91XXXXXXXXXX
```

Do not include `+`, spaces or hyphens. Restart the dev server after changing environment variables. Until a real number is configured, WhatsApp links are placeholders and must not be treated as production-ready.

## Replace sample catalogue

Edit `src/data/products.ts`. Product data is centralised in one file. Replace all sample prices, product codes, descriptions, images, fabric, colour, occasion and availability with owner-approved information.

Images in this starter are remote demonstration images. Replace them with business-owned or properly licensed product photographs. Local images can be placed in `public/images` and referenced as `/images/filename.jpg`.

## Replace brand placeholders

Update:
- `src/config.ts` — store name and WhatsApp configuration
- `src/components/Footer.tsx` — social links and business contact details
- `src/pages/InfoPages.tsx` — approved About, Contact, Privacy and Shipping/Returns copy
- `index.html` — page title and SEO description

## Build and preview

```bash
npm run build
npm run preview
```

## Deployment

Deploy the repository to Vercel or another static hosting provider. Add `VITE_WHATSAPP_NUMBER` as a project environment variable in the hosting dashboard, then redeploy.

For React Router routes, configure the host to serve `index.html` for application routes if required.

## QA checklist

- [ ] Confirm official business WhatsApp number.
- [ ] Replace sample catalogue and sample prices.
- [ ] Replace demo images with licensed business images.
- [ ] Confirm availability labels with the owner.
- [ ] Test search by name, product code and keywords.
- [ ] Test category, fabric, colour and occasion filters.
- [ ] Test all sorting options.
- [ ] Test every product detail route.
- [ ] Test WhatsApp message details for each product.
- [ ] Test mobile, tablet and desktop layouts.
- [ ] Replace placeholder About, Contact and policy content.
- [ ] Check keyboard focus, image alt text and browser console.
- [ ] Record a walkthrough showing catalogue, filters and WhatsApp handoff.

## Important

The customer must press **Send** in WhatsApp. The website must not claim that a message was sent, an order was placed, a booking was confirmed or stock was reserved. Sample catalogue content is for demonstration only.

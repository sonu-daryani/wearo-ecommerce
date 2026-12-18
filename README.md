# Wearo storefront

Responsive fashion storefront. The admin app lives in wearo-ecommerce-admin.

**Live demo: [wearo-ecommerce.vercel.app](https://wearo-ecommerce.vercel.app)**

[![Tour of Wearo storefront](docs/screenshots/tour.gif)](https://wearo-ecommerce.vercel.app)

| Desktop | Mobile |
| --- | --- |
| ![Desktop](docs/screenshots/desktop.png) | <img src="docs/screenshots/mobile.png" width="220" alt="Mobile"> |

**Stack:** Next.js 14 · TypeScript · Prisma · Neon Postgres · Redux Toolkit · Tailwind CSS

## What it does

- Product browsing and a persisted cart
- Stripe, Razorpay and Cashfree checkout, configured from the admin
- Auth.js sign-in with Google
- Shares one Postgres database with the admin app

## Details

Responsive e-commerce storefront built with **Next.js 14** (App Router), **TypeScript**, **Tailwind CSS**, **Redux Toolkit**, **Framer Motion**, and **shadcn/ui**-style components. Pairs with **[wearo-ecommerce-admin](https://github.com/sonu-daryani/wearo-ecommerce-admin)** (same Neon Postgres + Prisma schema).
<img width="1385" height="992" alt="Screenshot 2026-04-07 at 5 46 16 PM" src="https://github.com/user-attachments/assets/ba8f615f-8dea-4e0b-b2b5-21cc89dda248" />

---

## Quick start

```bash
git clone https://github.com/sonu-daryani/wearo-ecommerce.git
cd wearo-ecommerce
npm install
cp .env.example .env
# Set DATABASE_URL (same DB as admin), AUTH_*, optional payment-related vars (see below)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script | Description |
| ------ | ----------- |
| `npm run dev` | Development server |
| `npm run build` | Production build (`prisma generate` + `next build`) |
| `npm run start` | Production server |
| `npm run lint` | ESLint |

---

## Stack

- **Next.js 14.2** — App Router
- **React 18** + **TypeScript**
- **Prisma** + **Neon Postgres** — orders, company settings, Auth.js users
- **Tailwind CSS** — `src/styles/globals.css`
- **Redux Toolkit** + **redux-persist** — cart (`src/lib/features/`)
- **Radix UI**, **Framer Motion**, **Embla Carousel**
- **Axios** — storefront API client with `{ success, message, data }` envelopes where used

---

## Payments & checkout

- **Admin** configures **Stripe**, **Razorpay**, and/or **Cashfree** under **Payment settings** (App ID / publishable key + API secrets stored in Postgres, server-only).
- Storefront: **`POST /api/orders/place`**, **`POST /api/payments/session`**, **`POST /api/payments/verify`**.
- **Cashfree:** set `CASHFREE_ENV=sandbox` or `production` in `.env` (see `.env.example`).
- Public checkout flags and keys (no secrets) come from **`GET /api/company-settings`**.

---

## Environment

Copy **`.env.example`** → `.env`. Important variables:

- **`DATABASE_URL`** — pooled Neon Postgres URL, same DB as the admin app; `DATABASE_URL_UNPOOLED` is the direct URL used by `prisma migrate deploy` (`npm run db:migrate`).
- **`AUTH_SECRET`**, **`AUTH_URL`**, Google OAuth — NextAuth.
- **`NEXT_PUBLIC_ADMIN_PORTAL_URL`** — link to admin (e.g. `http://localhost:3001`).

---

## Project layout

```
shopco-ecommerce/
├── prisma/                 # schema.prisma (shared with admin)
├── public/
├── src/
│   ├── app/                # App Router (checkout, API routes, …)
│   ├── components/
│   ├── lib/                # Redux, payments, company-settings, http client
│   └── styles/
├── .env.example
└── next.config.mjs
```

---

## Customization

- **Theme:** CSS variables in `src/styles/globals.css`, `tailwind.config.ts`.
- **Cart / products:** `src/lib/features/carts`, `src/lib/features/products`.

---

## License

[MIT](LICENSE)

---

## Maintainer

**Sonu Daryani** — [@sonu-daryani](https://github.com/sonu-daryani)

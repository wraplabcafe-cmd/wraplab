# The Wrap Lab — Admin Dashboard

Next.js admin dashboard with **Tailwind CSS** and **Shadcn UI** (compatible setup).

## Setup

```bash
# From repo root
npm install
npm run dev:admin

# Or from apps/admin
cd apps/admin
npm install
npm run dev
```

Runs at [http://localhost:3002](http://localhost:3002). Root redirects to `/dashboard`.

## Modules

| Route | Module |
|-------|--------|
| `/dashboard` | **Analytics** — KPIs, revenue, recent orders |
| `/dashboard/menu` | **Menu Management** — Categories, menu items CRUD |
| `/dashboard/subscription-plans` | **Subscription Plans** — Plan list, create/edit |
| `/dashboard/customers` | **Customer Management** — Customer list, search |
| `/dashboard/orders` | **Orders** — Order list, status filter, update |
| `/dashboard/delivery` | **Delivery Scheduling** — Slots, today’s deliveries |
| `/dashboard/offers` | **Offers** — Promo codes, create/edit |

## Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Redirect to /dashboard
│   ├── globals.css         # Tailwind + Shadcn CSS variables
│   └── dashboard/
│       ├── layout.tsx      # Sidebar + main area
│       ├── page.tsx        # Analytics
│       ├── menu/page.tsx
│       ├── subscription-plans/page.tsx
│       ├── customers/page.tsx
│       ├── orders/page.tsx
│       ├── delivery/page.tsx
│       └── offers/page.tsx
├── components/
│   ├── dashboard-header.tsx
│   └── ui/                 # Shadcn-style components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── badge.tsx
│       └── table.tsx
└── lib/
    └── utils.ts            # cn()
```

## Adding more Shadcn components

```bash
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
```

The project already has `components.json` and Tailwind theme variables; the CLI will add new components under `src/components/ui/`.

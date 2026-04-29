# The Wrap Lab — Mobile App Structure

## Folder structure

```
apps/mobile/
├── app/                        # Expo Router (file-based routing)
│   ├── _layout.tsx             # Root layout: Stack, global CSS, splash hide
│   ├── index.tsx               # Splash screen → redirect to (tabs) or login
│   ├── login.tsx               # Login (Google / Phone OTP)
│   ├── (tabs)/                 # Tab navigator
│   │   ├── _layout.tsx         # Bottom tabs: Home, Menu, Plans, Diet, Profile
│   │   ├── index.tsx           # Home
│   │   ├── menu.tsx            # Menu (categories + items)
│   │   ├── subscription-plans.tsx  # Subscription plans list
│   │   ├── subscription-plans/[id].tsx  # Plan details (stack, not in repo under (tabs))
│   │   ├── my-subscription.tsx # My subscription (linked from Home/Profile)
│   │   ├── diet.tsx            # Diet tracker
│   │   ├── offers.tsx          # Offers (linked from Home/Profile)
│   │   └── profile.tsx         # Profile + links to orders, offers, etc.
│   ├── subscription-plans/
│   │   └── [id].tsx            # Plan details screen
│   ├── checkout.tsx            # Checkout (modal)
│   └── orders/
│       ├── _layout.tsx         # Stack for order history
│       └── index.tsx           # Order history list
├── components/
│   └── ui/
│       ├── Button.tsx          # Primary / outline / ghost, sm / md / lg
│       ├── Card.tsx            # White card with border
│       ├── Input.tsx           # Labeled text input
│       └── index.ts
├── assets/                     # icon.png, splash.png, adaptive-icon.png, favicon.png
├── global.css                  # Tailwind directives
├── tailwind.config.js          # Theme (primary teal), NativeWind preset
├── babel.config.js             # expo + nativewind/babel
├── metro.config.js             # withNativeWind
├── app.json
├── package.json
└── tsconfig.json
```

## Navigation structure

- **Root Stack** (app/_layout.tsx): Splash (index) → Login or (tabs). Stack screens: subscription-plans/[id], checkout, orders.
- **Tabs** (app/(tabs)/_layout.tsx): Home | Menu | Plans | Diet | Profile.
- **Screens**:
  - **Splash**: app/index.tsx — brief delay then replace with (tabs) or login.
  - **Login**: app/login.tsx — sign in (stub).
  - **Home**: (tabs)/index.tsx — greeting, active plan card, quick actions (Menu, Order history, Diet, Offers).
  - **Menu**: (tabs)/menu.tsx — categories + menu items (starter list).
  - **Subscription Plans**: (tabs)/subscription-plans.tsx — list of plans; “View details” → subscription-plans/[id]; “Subscribe” → checkout.
  - **Plan Details**: subscription-plans/[id].tsx — plan info + “Continue to checkout”.
  - **Checkout**: checkout.tsx — delivery slot, order summary, pay (stub).
  - **My Subscriptions**: (tabs)/my-subscription.tsx — current plan, pause/skip/cancel (linked from Home & Profile).
  - **Diet Tracker**: (tabs)/diet.tsx — today’s log (calories, protein, weight) + week summary.
  - **Offers**: (tabs)/offers.tsx — list of offers (linked from Home & Profile).
  - **Profile**: (tabs)/profile.tsx — avatar, name, menu (Order history, My subscription, Offers, etc.), Sign out.
  - **Order History**: orders/index.tsx — list of past orders (linked from Home & Profile).

## Routes (Expo Router)

| Path | Screen |
|------|--------|
| / | Splash |
| /login | Login |
| /(tabs) | Tab navigator |
| /(tabs)/ | Home |
| /(tabs)/menu | Menu |
| /(tabs)/subscription-plans | Subscription plans |
| /(tabs)/my-subscription | My subscription |
| /(tabs)/diet | Diet tracker |
| /(tabs)/offers | Offers |
| /(tabs)/profile | Profile |
| /subscription-plans/[id] | Plan details |
| /checkout | Checkout (planId in params) |
| /orders | Order history |

## UI components

- **Button**: variants `primary` | `outline` | `ghost`, sizes `sm` | `md` | `lg`.
- **Card**: container with rounded corners and border.
- **Input**: optional label, placeholder, error; uses Tailwind.

## Theming

- Primary: teal (`primary-600` = #0d9488).
- Surface: #f8fafc; cards: white with gray border.
- Configured in `tailwind.config.js` and used via NativeWind classes.

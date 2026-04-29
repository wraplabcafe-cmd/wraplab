# The Wrap Lab — Mobile App

React Native (Expo) customer app with **Expo Router** and **NativeWind** (Tailwind).

## Setup

```bash
# From repo root
npm install
npm run dev:mobile

# Or from apps/mobile
cd apps/mobile
npm install
npx expo start
```

## Scripts

- `npm start` — Start Expo dev server
- `npm run android` — Run on Android
- `npm run ios` — Run on iOS

## Screens

| Screen | Route | Description |
|--------|--------|-------------|
| Splash | `/` | Brief load then redirect |
| Login | `/login` | Sign in (Google / Phone OTP) |
| Home | `/(tabs)` | Dashboard, quick actions |
| Menu | `/(tabs)/menu` | Categories + menu items |
| Subscription Plans | `/(tabs)/subscription-plans` | List plans |
| Plan Details | `/subscription-plans/[id]` | Plan info + checkout CTA |
| Checkout | `/checkout` | Delivery slot + payment |
| My Subscriptions | `/(tabs)/my-subscription` | Manage plan (pause/skip/cancel) |
| Diet Tracker | `/(tabs)/diet` | Log calories, protein, weight |
| Offers | `/(tabs)/offers` | Promo list |
| Profile | `/(tabs)/profile` | Account + links |
| Order History | `/orders` | Past orders |

## Structure

See [STRUCTURE.md](./STRUCTURE.md) for folder structure and navigation.

## Assets

Add to `assets/`:

- `icon.png` (1024×1024)
- `splash.png` (recommended 1284×2778)
- `adaptive-icon.png` (1024×1024, Android)
- `favicon.png` (48×48, web)

Expo will use defaults if missing.

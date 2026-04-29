# The Wrap Lab — API Routes

Base path: `GET /api/v1`

All routes except **Auth** and **Public** require `Authorization: Bearer <access_token>`.

---

## Auth (`/auth`) — Public

| Method | Route | Body | Description |
|--------|--------|------|--------------|
| POST | `/auth/google` | `{ idToken }` | Google login/signup |
| POST | `/auth/phone/send-otp` | `{ phone }` | Send OTP |
| POST | `/auth/phone/verify` | `{ phone, otp }` | Verify OTP, login |
| POST | `/auth/refresh` | `{ refreshToken }` | New access token |
| POST | `/auth/logout` | `{ refreshToken? }` | Logout |

---

## Users — JWT required

| Method | Route | Description |
|--------|--------|--------------|
| GET | `/users/me` | Current user profile |
| PATCH | `/users/me` | Update profile (`fullName`, `email`, `avatarUrl`) |

---

## Menu — Public

| Method | Route | Query | Description |
|--------|--------|-------|--------------|
| GET | `/categories` | `activeOnly` | List categories |
| GET | `/categories/:idOrSlug` | — | Category by ID or slug |
| GET | `/menu-items` | `categoryId`, `search`, `availableOnly`, `limit`, `offset` | List menu items |
| GET | `/menu-items/:idOrSlug` | `categoryId?` | Menu item by ID or slug |

---

## Subscription Plans — Public

| Method | Route | Query | Description |
|--------|--------|-------|--------------|
| GET | `/subscription-plans` | `activeOnly` | List plans |
| GET | `/subscription-plans/:idOrSlug` | — | Plan by ID or slug |

---

## Subscriptions — JWT required

| Method | Route | Body | Description |
|--------|--------|------|--------------|
| GET | `/subscriptions/me` | — | My active subscription |
| POST | `/subscriptions` | `{ planId, deliverySlotId, autoRenew? }` | Create subscription |
| PATCH | `/subscriptions/:id` | `{ deliverySlotId?, autoRenew? }` | Update subscription |
| POST | `/subscriptions/:id/pause` | `{ startDate, endDate, reason? }` | Add pause window |
| POST | `/subscriptions/:id/skip` | `{ date }` | Skip a delivery date |
| DELETE | `/subscriptions/:id/skip/:date` | — | Remove skip |
| POST | `/subscriptions/:id/cancel` | — | Cancel subscription |

---

## Orders — JWT required

| Method | Route | Body | Description |
|--------|--------|------|--------------|
| POST | `/orders` | `{ subscriptionId?, deliverySlotId?, scheduledDate?, items: [{ menuItemId? \| comboId?, quantity }] }` | Create order |
| GET | `/orders` | `limit`, `offset` | My orders |
| GET | `/orders/:id` | — | Order detail |

---

## Delivery Slots — Public

| Method | Route | Query | Description |
|--------|--------|-------|--------------|
| GET | `/delivery-slots` | `zone`, `activeOnly` | List slots |

---

## Combos — Public

| Method | Route | Query | Description |
|--------|--------|-------|--------------|
| GET | `/combos` | `activeOnly` | List combos |
| GET | `/combos/:idOrSlug` | — | Combo by ID or slug |

---

## Offers — List public; validate JWT

| Method | Route | Body / Query | Description |
|--------|--------|--------------|-------------|
| GET | `/offers` | `activeOnly` | List active offers |
| POST | `/offers/validate` | `{ code }`, query `subtotal` | Validate code, get discount |

---

## Diet Logs — JWT required

| Method | Route | Body / Query | Description |
|--------|--------|--------------|-------------|
| GET | `/diet-logs` | `from`, `to` | My logs in date range |
| GET | `/diet-logs/:id` | — | One log |
| POST | `/diet-logs` | `{ logDate, calories?, proteinG?, weightKg?, notes? }` | Create log |
| PATCH | `/diet-logs/:id` | Same as create (partial) | Update log |
| DELETE | `/diet-logs/:id` | — | Delete log |

---

## Admin (`/admin`) — JWT + role `admin`

| Method | Route | Query | Description |
|--------|--------|-------|--------------|
| GET | `/admin/dashboard` | — | KPIs (customers, active subs, orders today) |
| GET | `/admin/customers` | `limit`, `offset` | List customers |
| GET | `/admin/subscriptions` | `limit`, `offset`, `status` | List subscriptions |
| GET | `/admin/orders` | `limit`, `offset`, `status` | List orders |

---

## Validation

- DTOs use `class-validator` decorators; global `ValidationPipe` strips unknown properties and transforms types.
- Auth routes use `@Public()`; all other routes use `JwtAuthGuard` (global).
- Admin routes add `RolesGuard` and `@Roles('admin')`.

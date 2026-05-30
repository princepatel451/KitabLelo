# BookBridge Backend

This project now exposes the backend blueprint from `Backend_st.pdf` through a Next.js App Router catch-all route:

- API entry: `app/api/[...path]/route.ts`
- Router: `lib/backend/router.ts`
- Controller groups: `lib/backend/controllers.ts`
- Auth helpers: `lib/backend/auth.ts`
- In-memory development store: `lib/backend/store.ts`
- Prisma/PostgreSQL schema: `prisma/schema.prisma`
- Local persisted data: `.data/bookbridge-db.json` (ignored by git)

## Utility Endpoints

- `GET /api/health` returns backend health, uptime, and record counts.
- `GET /api/docs` returns a JSON catalog of the implemented API endpoints.

## Authentication

Protected endpoints accept a bearer token:

```bash
Authorization: Bearer <token>
```

Get a token by registering or logging in:

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"secret123","fullName":"Demo User","role":"BUYER"}'
```

## Implemented API Groups

The route handler covers the PDF groups:

- Auth: `/api/auth/register`, `/api/auth/login`, `/api/auth/logout`, `/api/auth/forgot-password`, `/api/auth/reset-password`, `/api/auth/send-otp`, `/api/auth/verify-otp`, `/api/auth/me`
- Users: `/api/users/profile`, `/api/users/address`, `/api/users/address/[id]`, `/api/users/notifications`, `/api/users/notifications/[id]/read`, `/api/users/account`
- Books: `/api/books`, `/api/books/[bookId]`, `/api/books/[bookId]/status`, `/api/books/[bookId]/images`, `/api/books/[bookId]/images/[imgId]`, `/api/books/trending`, `/api/books/recommended`, `/api/books/nearby`, `/api/books/discounted`
- Cart and wishlist: `/api/cart`, `/api/cart/[bookId]`, `/api/cart/apply-coupon`, `/api/wishlist`, `/api/wishlist/[bookId]`
- Orders: `/api/orders`, `/api/orders/[orderId]`, `/api/orders/[orderId]/track`, `/api/orders/[orderId]/cancel`, `/api/seller/orders`, `/api/seller/orders/[orderId]/accept`, `/api/seller/orders/[orderId]/ready`
- Payments and payouts: `/api/payments/create-order`, `/api/payments/verify`, `/api/payments/history`, `/api/seller/payouts/request`, `/api/seller/payouts`, `/api/admin/payouts/[id]/approve`
- Messages: `/api/messages`, `/api/messages/[conversationId]`, `/api/messages/[conversationId]/read`
- Reviews: `/api/reviews`, `/api/reviews/seller/[sellerId]`, `/api/reviews/[reviewId]`, `/api/reviews/[reviewId]/reply`, `/api/reviews/[reviewId]/report`
- Seller, admin, search, reports, pickup, categories, and cities endpoints from the PDF

## Database Note

`prisma/schema.prisma` maps all 18 tables from the PDF to PostgreSQL models. The runtime controllers currently use a lightweight local JSON store so the backend works immediately without database credentials. Mutating API calls persist to `.data/bookbridge-db.json`. To switch to PostgreSQL, install Prisma packages, set `DATABASE_URL`, run migrations, and replace `lib/backend/store.ts` access with Prisma Client queries.

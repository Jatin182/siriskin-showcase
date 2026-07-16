# SIRISKIN — Ultra-Luxury Beauty & Skincare

A full production e-commerce platform built with React 18 + Vite (frontend) and Node.js + Express (backend), backed by MongoDB Atlas. Live at **[siriskin.com](https://siriskin.com)**.

This repo is a showcase snapshot of the live codebase — sensitive configuration (`.env`, credentials, deployment secrets) is intentionally excluded.

## Tech Stack

**Frontend**
- React 18 + Vite + React Router v6
- Tailwind CSS with a custom luxury design system (gold/champagne palette, custom fonts)
- Framer Motion — page transitions, scroll-triggered animations, drag interactions
- Zustand — cart, wishlist, auth, UI state (persisted)
- TanStack React Query v5 — server state, caching, optimistic UI
- Swiper.js — carousels
- Razorpay Checkout — client-side payment modal

**Backend**
- Node.js + Express, deployed on Render
- MongoDB Atlas via Mongoose, with a mock/in-memory fallback mode for local development without a database
- JWT authentication (short-lived access token + rotating refresh tokens), plus Google OAuth
- Razorpay Orders API + HMAC-SHA256 signature verification for payment integrity
- Telegram Bot API integration — the store owner gets an instant order notification (order ID, items, price, address) the moment a payment clears
- Helmet, CORS allowlisting, express-rate-limit, Morgan logging

## Architecture Highlights

- **Dual-mode data layer** — every controller checks `MONGODB_ENABLED` and transparently falls back to in-memory mock data, so the full app runs locally with zero external services configured
- **Real loyalty program** — Siri Points accrue per order server-side (not simulated), with tiered multipliers and a persisted points history per user
- **Security audit trail** — password and phone number changes are logged to a per-user security log, and a password change never invalidates existing sessions on other devices
- **Split deployment** — static frontend on Netlify with an explicit `/api/*` redirect proxying to the Express API on Render, decoupling frontend and backend release cycles

## Local Setup

```bash
npm run install:all   # installs root + client + server dependencies
npm run dev            # runs client (5173) and server (5000) concurrently
```

- Client: http://localhost:5173
- Server: http://localhost:5000
- Health check: http://localhost:5000/api/health

By default `MONGODB_ENABLED=false` in `server/.env.example`, so the app runs entirely on in-memory mock data — no database or payment credentials required to explore it locally.

To wire up real integrations, copy the example env files and fill in your own credentials:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

### Mock-mode test accounts

Only available when `MONGODB_ENABLED=false` (local mock data, not the production database):

| Role  | Email               | Password    |
|-------|----------------------|-------------|
| User  | priya@example.com    | password123 |
| User  | ananya@example.com   | password123 |
| Admin | admin@siriskin.com   | admin123    |

## Features

- Full shopping flow: product catalog, cart, checkout, order confirmation, order history
- Real Razorpay payments (UPI, cards, netbanking) with server-side signature verification
- Google OAuth + email/password auth with OTP email verification
- Siri Rewards loyalty program with real point accrual and tiered benefits
- Skin Quiz that saves results to the user's profile
- Telegram order alerts to the store owner
- Account security: password changes, phone updates, and a per-account audit log
- Custom gold circular cursor, global search overlay, cart drawer with free-shipping progress
- Before/After comparison slider, Quick View modals, Instagram feed section
- Fully responsive, with lazy-loaded routes and skeleton loading states

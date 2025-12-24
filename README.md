# Hotel Booking App

This is a small hotel booking demo app built with Next.js using the App Router, Tailwind CSS, Zustand (persisted), and Radix UI primitives. It demonstrates a simple booking flow, client-side state, and a small component library (Card, Button, Toast, etc.).

---

## Setup & Run (local)

1. Requirements
   - Node.js 18+ recommended
   - npm, pnpm, or yarn

2. Install

```bash
npm install
# or
pnpm install
# or
yarn install
```

3. Development

```bash
npm run dev
# open http://localhost:3000
```

4. Build & start

```bash
npm run build
npm run start
```

Notes
- Tailwind scans files specified in `tailwind.config.js`. If you add new file extensions or folders, restart the dev server so Tailwind rebuilds CSS.
- No external backend is required; bookings are stored in localStorage via `zustand/persist`.

---

## Features

- Room catalogue and booking form
- Client-side booking store (persisted in localStorage)
- Validation and sanitized input for booking creation
- Toast notifications (Radix toast) for actions (create, cancel, delete)
- Loading and error pages using Next.js special files (`loading.js`, `error.js`, `not-found.js`)
- Reusable UI primitives: Buttons, Cards, Spinner
- CSS variables for theming (see `app/globals.css`)

---

## Assumptions & Trade-offs

- No server/backend: bookings are persisted to localStorage for demo purposes. For production you should add a backend API and server-side persistence.
- Validation is client-side and reasonably strict, but server-side validation is required for real deployments.
- Phone validation allows common formats and enforces digit length (7–15) but does not format into E.164. If you need robust international handling, integrate a phone library (libphonenumber).
- Colors: theme is controlled via CSS variables in `app/globals.css` and Tailwind arbitrary values are used (`from-[var(--primary)]`) for reliable utility generation.
- Small code-first UI system was chosen (Tailwind + Radix) to keep the demo small and focused — accessibility considerations were applied to common components but full a11y/audit is out of scope here.

---

## How to test

- Manual steps
  - Create a booking: go to `/booking-form`, fill the form and submit — you should see a success toast and the booking in `/booking-details`.
  - Cancel/restore/delete booking from the booking details page and observe toast messages.
  - Select a room from `/rooms` and verify the booking form pre-selects that room via `?roomType=` query param.

---

## Rough time spent

Estimated time spent on this project so far: **~12 hours** (implementing pages, validation, toast/spinner, and a few UI/UX fixes).
As I don't have hand-on experience with nextjs and tailwind css, it gave me an opportunity to work on it and improve my skills. Thank you for the opportunity.

---

## Next improvements (ideas)

- Add server-side persistence (API + database)
- Add unit tests for validation and components
- Improve phone handling (use libphonenumber for parsing/formatting)
- Add E2E tests and CI
- Add more features to bookings list like search, filters etc.

---

# Red Star Blood Donor Directory

A modern, mobile-first blood donor directory for **Red Star Youth Center – North Kottachery Charity**.

## Stack

- React + Vite + TypeScript
- Tailwind CSS v4
- shadcn-style UI primitives (Radix)
- React Router
- Lucide icons
- Mock JSON donor data

## Getting started

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (typically `http://localhost:5173`).

## Scripts

- `npm run dev` — start development server
- `npm run build` — typecheck and production build
- `npm run preview` — preview production build

## Pages

- `/` — Homepage with blood group quick search
- `/donors` — Searchable donor directory
- `/register` — Donor registration form
- `/about` — Organization overview

## Project structure

```
src/
  components/   # UI, layout, and feature components
  data/         # Mock donors JSON + helpers
  hooks/        # Search state
  pages/        # Route pages
  types/        # Shared TypeScript types
  lib/          # Utilities
```

Ready for future backend API integration — swap `src/data/donors.ts` helpers for API calls without rewriting the UI.

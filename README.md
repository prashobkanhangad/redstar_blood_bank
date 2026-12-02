# Red Star Blood Donor Directory

Next.js frontend + Express API for **Red Star Youth Center – North Kottachery Blood Bank**.

## Stack

- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, shadcn-style UI
- **Backend:** Express API in `/backend`
- Lucide icons, Sonner toasts

## Getting started

```bash
# Install frontend + backend deps
npm install
npm install --prefix backend

# Run Next.js (port 3000) + API (port 4000) together
npm run dev
```

Or separately:

```bash
npm run dev:web   # Next.js → http://localhost:3000
npm run dev:api   # API     → http://localhost:4000
```

## API endpoints

Base URL: `http://localhost:4000`

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/health` | Health check |
| `GET` | `/api/stats` | Community stats |
| `GET` | `/api/blood-groups` | Donor counts per blood group |
| `GET` | `/api/donors` | List/filter donors (`bloodGroup`, `location`, `availability`, `sortBy`) |
| `GET` | `/api/donors/:id` | Donor by id |
| `POST` | `/api/donors` | Register a donor |

## Project structure

```
src/app/          # Next.js routes
src/components/   # UI (unchanged design)
src/lib/api.ts    # Frontend API client
backend/          # Express REST API
```

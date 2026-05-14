# Student CMS — GCUH

A clean, production-ready Next.js (App Router) dashboard for the GCUH Student Campus Management System.

## Stack

- **Next.js 14** — App Router
- **TypeScript**
- **Tailwind CSS**
- **Google Fonts** (Sora + JetBrains Mono)

## Project Structure

```
app/
├── page.tsx                  # Login page
├── dashboard/
│   └── page.tsx              # Student dashboard
├── api/
│   └── login/
│       └── route.ts          # Server-side login + user fetch
├── globals.css               # Global styles + design tokens
└── layout.tsx                # Root layout with fonts
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. Push to a GitHub repo
2. Import the repo at [vercel.com](https://vercel.com)
3. Deploy — no environment variables required

## Security Notes

- The JWT token is handled **exclusively in the API route** (`app/api/login/route.ts`)
- Token is **never** sent to the client/browser
- Only sanitized user data is returned to the frontend
- User session stored in `sessionStorage` (cleared on tab close)

## API

| Endpoint | Method | Description |
|---|---|---|
| `/api/login` | POST | Logs in, fetches user details, returns user data (no token) |

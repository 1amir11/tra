# Investment Tracker

Mobile-first web app for logging investment trades via voice, text, or photo. Arabic (RTL) primary with English toggle.

## Architecture

```
src/
├── api/tra.ts              # Backend service layer (sole TRA integration point)
├── config/index.ts         # Centralized API URL & environment config
├── storage/transactions.ts # Client-side persistence abstraction
├── types/transaction.ts    # Data models (tolerant of extra backend fields)
├── i18n/                   # Arabic/English translations + RTL context
├── context/AppContext.tsx  # Global state (transactions, pending parse)
├── hooks/useVoiceRecorder.ts
├── components/             # Reusable UI (nav, voice button, loading, waveform)
├── screens/                # Input, Confirm, Portfolio, History, Edit
├── utils/portfolio.ts      # Portfolio aggregation logic
├── App.tsx                 # Routing & layout
└── main.tsx
```

**State management:** React Context (`AppContext` for transactions, `I18nProvider` for locale). Lightweight and sufficient for a client-only SPA; easy to swap storage layer later without touching UI.

**Styling:** Tailwind CSS with custom brand palette, gradients, and micro-animations.

## Setup

```bash
# Install dependencies
npm install

# Copy environment config
cp .env.example .env

# Start dev server
npm run dev
```

Open http://localhost:5173 on your phone browser or desktop (use device emulation for mobile testing).

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `VITE_API_ENV` | `production` | `production` or `test` (n8n listen mode) |
| `VITE_API_BASE_URL` | ngrok URL | Override the API base URL |

## Build

```bash
npm run build
npm run preview
```

## Assumptions

1. **Web app over native** — React SPA chosen for fastest delivery; works on mobile browsers and can be wrapped in Capacitor later.
2. **Voice format** — Audio sent as `audio/webm` (or `audio/mp4` fallback); field name `audio` per backend contract.
3. **No live prices** — Portfolio "current value" shows explicit "coming soon" as specified; no fabricated numbers.
4. **Average price** — Computed client-side using weighted average on buys; sells reduce quantity at current average cost.
5. **Arabic primary** — Default locale is Arabic with RTL; English available via header toggle.
6. **ngrok header** — `ngrok-skip-browser-warning` header added to avoid ngrok interstitial page on API calls.
7. **Date always required** — Backend always returns `date`; confirmation screen requires it before save.

# Jill — Morning Dashboard

Mobile-first PWA. Daily priorities, weekly goals by workstream, AI morning brief.

## Quick start (local dev)

```bash
npm install
cp .env.example .env.local   # fill in your keys
npm run dev
```

Open http://localhost:5173

## Deploy to Vercel

1. Push this folder to a GitHub repo (e.g. `jill-dashboard`)
2. Import it at vercel.com/new
3. Add environment variables in Vercel dashboard:
   - `VITE_ANTHROPIC_KEY`
   - `VITE_UPSTASH_URL`
   - `VITE_UPSTASH_TOKEN`
   - `VITE_PORTFOLIO_URL` (after deploying app 2)
4. Deploy

## Install on iPhone

1. Open your Vercel URL in Safari
2. Tap the Share button
3. Tap "Add to Home Screen"
4. Tap Add

The app opens full-screen with no browser chrome, like a native app.

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `VITE_ANTHROPIC_KEY` | Yes | Anthropic API key for morning brief |
| `VITE_UPSTASH_URL` | No | Upstash Redis URL (falls back to localStorage) |
| `VITE_UPSTASH_TOKEN` | No | Upstash Redis token |
| `VITE_PORTFOLIO_URL` | No | URL of Portfolio Intelligence app |

## Notes

- API key is exposed to the browser in this MVP build. For production, proxy the Anthropic call through a Vercel serverless function (`/api/brief.js`) to keep the key server-side.
- Icons: add `icon-192.png` and `icon-512.png` to `/public` before deploying for full PWA install support.

# Aethex — Discord Bot & Dashboard

## Project Overview

Aethex is a Discord bot platform with a web dashboard for server configuration and management.

**Developer:** Ritik Jindal (Discord: ritikjindal, ID: 1241606374589337660)

## Tech Stack

- **Bot Framework:** discord.js v14 with discord-hybrid-sharding
- **Frontend:** React 19 + Vite (in `dashboard/src/`)
- **Backend Server:** Node.js custom HTTP server (`dashboard/server.js`)
- **Database:** MongoDB (via Mongoose), SQLite (via quick.db / better-sqlite3)
- **Music:** Lavalink via shoukaku/kazagumo
- **AI:** Google Gemini (`@google/generative-ai`) via `source/core/services/ai-orchestrator.js`; requires `GEMINI_API_KEY` env var

## Project Structure

```
/
├── index.js              # Bot entry point
├── source/               # Bot logic (commands, listeners, models, etc.)
├── dashboard/
│   ├── src/              # React frontend (Vite)
│   ├── server/           # Dashboard API handlers
│   ├── server.js         # Production HTTP server (serves dist/ + API)
│   ├── vite.config.js    # Vite config (dev server on port 5000)
│   └── scripts/          # Build scripts
├── scripts/              # Service orchestration scripts
└── .env.example          # Environment variable template
```

## Environment Variables

See `.env.example` for all required variables. Key ones:
- `DISCORD_TOKEN` — Bot token
- `DISCORD_CLIENT_ID` / `DISCORD_CLIENT_SECRET` — For OAuth2 login
- `MONGODB_URI` — MongoDB connection string
- `DASHBOARD_PUBLIC_URL` — Public URL of the dashboard (for OAuth redirect)
- `PORT` — Dashboard server port (default: 3000)
- `BOT_OWNERS` — Owner Discord IDs (default: `1241606374589337660`)

## Running in Replit

- **Dev workflow:** `npm --prefix dashboard run dev` → runs Vite on port 5000
- **Production build:** `npm --prefix dashboard run build` → outputs to `dashboard/dist/`
- **Production server:** `node dashboard/server.js` → serves built frontend + API

## Deployment

- Target: autoscale
- Build: `npm --prefix dashboard run build`
- Run: `node dashboard/server.js`
- The production server reads `PORT` env var (default 3000)

## Notes

- Root `npm install` may fail for native bot packages (opus, sodium) — this is expected in Replit; the dashboard still works independently.
- Bot functionality requires Lavalink server and valid Discord credentials.
- The `badge.pogyclientbot.xyz` external badge API URLs are from the original source and point to an external service.

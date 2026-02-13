# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev       # Start dev server (localhost:3000)
npm run build     # Production build
npm run start     # Run production server
npm run lint      # ESLint with next/core-web-vitals
```

No test framework is configured.

## Environment Variables

Required in `.env.local`:
- `OPENAI_API_KEY` — OpenAI ChatGPT API key
- `API_URL` — StepZen GraphQL endpoint
- `NEXT_PUBLIC_STEPZEN_API_KEY` — StepZen API key (client-accessible)

`VERCEL_URL` is set automatically in production. `getBasePath()` in `lib/getBasePath.ts` returns `http://localhost:3000` in dev or `https://{VERCEL_URL}` in production.

## Architecture

**Next.js App Router** (experimental appDir) with hybrid server/client components. TypeScript strict mode. Styled with TailwindCSS + Tremor React for charts/dashboard UI.

### Data Flow

1. **CityPicker** (client component) lets user select country → city using `country-state-city` library
2. Navigates to `/location/[city]/[lat]/[long]` (dynamic route)
3. Page (async server component) fetches weather via **Apollo Client → StepZen GraphQL → Open-Meteo API**
4. Raw data is transformed by `lib/cleanData.ts` and POSTed to `/api/getWeatherSummary/route.ts`
5. That API route calls **OpenAI ChatGPT** to generate a weather summary (presenter style, max 100 words)
6. Charts (Tremor AreaChart) render 24-hour forecasts for temperature, precipitation, and humidity

### Key Directories

- `app/` — Next.js App Router pages and API routes
- `components/` — Client components (CityPicker, charts, stat/callout cards, InformationPanel)
- `graphql/queries/` — GraphQL query definitions for weather data
- `lib/` — Utilities: `cleanData.ts`, `weatherCodeToString.ts` (WMO code → icon/label), `getBasePath.ts`
- `stepzen/` — StepZen GraphQL schema config proxying Open-Meteo API
- `typings.d.ts` — Global TypeScript interfaces (Root, Hourly, Daily)

### Path Alias

`@/*` maps to the project root (configured in tsconfig.json).

## UI Notes

- Primary UI language is **Icelandic**
- Weather icons sourced from `weatherbit.io` (whitelisted in `next.config.js`)
- Pages use ISR with 60-second revalidation
- Tremor components listed in `serverComponentsExternalPackages` in next.config.js

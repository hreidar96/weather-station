# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev       # Start dev server (localhost:3000)
npm run build     # Production build
npm run start     # Run production server
npm run lint      # ESLint flat config (eslint.config.mjs)
```

No test framework is configured.

## Environment Variables

Required in `.env.local` (and in Vercel project settings for production):

- `OPENAI_API_KEY` — OpenAI API key for the weather summary

## Architecture

**Next.js App Router** with hybrid server/client components. TypeScript strict mode. Styled with TailwindCSS v4 (CSS-first — no tailwind.config.js). Charts are Recharts.

### Data Flow

1. **CityPicker** (client component) is a debounced typeahead against the **Open-Meteo Geocoding API** (`language=is`), plus a browser-geolocation button
2. Selecting a result navigates to `/location/[city]/[lat]/[long]` (dynamic route, ISR 60s)
3. The page (async server component) fetches weather from **Open-Meteo** via `lib/fetchWeatherData.ts` (`timezone=auto`, so all times are location-local wall-clock strings)
4. Weather data renders immediately; the **AI summary** (`components/WeatherSummary.tsx`) is an async server component wrapped in `<Suspense>` — it calls OpenAI (`gpt-4o-mini`) with data trimmed by `lib/cleanData.ts` and streams in after. Failures render a fallback callout, never crash the page
5. `openai.ts` exports a lazy client getter so a missing key fails at request time, not at build/module load

### Key Directories

- `app/` — App Router pages (home, location route with `loading.tsx`)
- `components/` — `Card` (shared surface), `ForecastChart` (Recharts area-chart wrapper), the three chart components, `CityPicker`, `InformationPanel` (sticky sidebar), `StatCard`, `CalloutCard`, `WeatherSummary`
- `lib/` — `fetchWeatherData.ts`, `cleanData.ts`, `weatherCodeToString.ts` (WMO code → weatherbit icon + Icelandic label)
- `typings.d.ts` — global weather data interfaces (`Root`, `Hourly`, `Daily`)

### Path Alias

`@/*` maps to the project root (configured in tsconfig.json).

## UI Notes

- UI language is **Icelandic** throughout (`<html lang="is">`), including AI summaries, weather-condition labels, dates (`is-IS`), and 24-hour times
- Hour values for charts and sunrise/sunset are sliced from the API's local-time strings (`time.slice(11, 16)`), not parsed via `Date`, to avoid browser-timezone shifts
- Chart series colors (`#3987e5` blue, `#009e00` green) are validated for colorblind safety and ≥3:1 contrast against the `#1a2744` card surface — keep them consistent
- Weather icons come from `weatherbit.io` (whitelisted in next.config.js)

## Version Pins

- `typescript` is pinned to 5.x — Next.js does not yet support the TS 7 native compiler
- `eslint` is pinned to ^9 — `eslint-plugin-react` (via eslint-config-next) breaks on ESLint 10

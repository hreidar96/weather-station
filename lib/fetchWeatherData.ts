const DAILY_PARAMS = [
  "weathercode",
  "temperature_2m_max",
  "temperature_2m_min",
  "apparent_temperature_max",
  "apparent_temperature_min",
  "sunrise",
  "sunset",
  "uv_index_max",
  "uv_index_clear_sky_max",
].join(",");

const HOURLY_PARAMS = [
  "temperature_2m",
  "relativehumidity_2m",
  "apparent_temperature",
  "precipitation_probability",
  "precipitation",
  "rain",
  "showers",
  "snowfall",
  "snow_depth",
  "windgusts_10m",
  "uv_index",
  "uv_index_clear_sky",
].join(",");

export default async function fetchWeatherData(
  lat: string,
  long: string
): Promise<Root> {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${lat}&longitude=${long}` +
    `&timezone=auto&current_weather=true` +
    `&daily=${DAILY_PARAMS}` +
    `&hourly=${HOURLY_PARAMS}`;

  // Cache for the page's ISR window so reload bursts don't hit
  // Open-Meteo's per-minute rate limit.
  const res = await fetch(url, { next: { revalidate: 60 } });

  const body = await res.text();

  if (!res.ok) {
    throw new Error(`Open-Meteo API error: ${res.status} – ${body}`);
  }

  try {
    return JSON.parse(body);
  } catch {
    throw new Error(
      `Open-Meteo returned invalid JSON (status ${res.status}, ${body.length} bytes)`
    );
  }
}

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
    `&timezone=GMT&current_weather=true` +
    `&daily=${DAILY_PARAMS}` +
    `&hourly=${HOURLY_PARAMS}`;

  const res = await fetch(url);

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Open-Meteo API error: ${res.status} – ${body}`);
  }

  return res.json();
}

import { unstable_cache } from "next/cache";
import CalloutCard from "./CalloutCard";
import getOpenAI from "@/openai";
import fetchWeatherData from "@/lib/fetchWeatherData";
import cleanData from "@/lib/cleanData";

type Props = {
  city: string;
  lat: string;
  long: string;
};

const SYSTEM_PROMPT = `You are a charismatic Icelandic TV weather presenter delivering today's forecast live on air. Write the summary in Icelandic.

Guidelines:
- Name the city and cover today only.
- Be energetic and warm, as if speaking directly to viewers. The data comes from your newsroom team, not from the viewer.
- Give wind speed in meters per second (m/s).
- Use the uv_index to give practical advice (e.g. recommend SPF when UV is high).
- Tell viewers how to prepare for the conditions.
- Keep it under 100 words, in a single flowing paragraph.
- Output plain text only. Do not use markdown, asterisks, headings, bullet points, or emoji.`;

// Belt-and-suspenders: strip any markdown the model emits anyway, so stray
// symbols never reach the plain-text callout.
function stripMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, "$1") // bold
    .replace(/(?<!\w)[*_]([^*_]+)[*_](?!\w)/g, "$1") // italic
    .replace(/^\s{0,3}#{1,6}\s+/gm, "") // headings
    .replace(/^\s{0,3}[-*+]\s+/gm, "") // bullet lists
    .replace(/`+/g, "") // code ticks
    .trim();
}

// Cache the OpenAI summary per location so repeated visits/refreshes reuse it
// instead of calling OpenAI on every request. Keyed by lat/long/city (stable),
// not the minute-by-minute weather data, and refreshed at most hourly.
const getWeatherSummary = unstable_cache(
  async (lat: string, long: string, city: string): Promise<string> => {
    const results = await fetchWeatherData(lat, long);
    const weatherData = cleanData(results, decodeURIComponent(city));

    const response = await getOpenAI().chat.completions.create({
      model: "gpt-5.6-luna",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `Today's weather data: ${JSON.stringify(weatherData)}`,
        },
      ],
    });

    const content = response.choices[0].message?.content;
    if (!content) throw new Error("Empty response from OpenAI");

    return stripMarkdown(content);
  },
  ["weather-summary"],
  { revalidate: 3600 }
);

async function WeatherSummary({ city, lat, long }: Props) {
  let message: string;
  let warning = false;

  try {
    message = await getWeatherSummary(lat, long, city);
  } catch {
    message =
      "Ekki tókst að sækja veðursamantekt í augnablikinu — veðurgögnin hér að neðan eru samt í fullu gildi!";
    warning = true;
  }

  return <CalloutCard message={message} warning={warning} />;
}

export default WeatherSummary;

export function WeatherSummarySkeleton() {
  return (
    <div className="mt-4 space-y-3 rounded-xl border border-gray-700/50 bg-[#1a2744] p-4">
      <div className="h-4 w-1/3 animate-pulse rounded bg-gray-700/60" />
      <div className="h-4 w-full animate-pulse rounded bg-gray-700/60" />
      <div className="h-4 w-5/6 animate-pulse rounded bg-gray-700/60" />
    </div>
  );
}

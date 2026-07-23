import { Suspense } from "react";
import CalloutCard from "@/components/CalloutCard";
import HumidityChart from "@/components/HumidityChart";
import InformationPanel from "@/components/InformationPanel";
import RainChart from "@/components/RainChart";
import StatCard from "@/components/StatCard";
import TempChart from "@/components/TempChart";
import WeatherSummary, {
  WeatherSummarySkeleton,
} from "@/components/WeatherSummary";
import fetchWeatherData from "@/lib/fetchWeatherData";

export const revalidate = 60;

function degreesToCompass(deg: number): string {
  const directions = ["N", "NA", "A", "SA", "S", "SV", "V", "NV"];
  return directions[Math.round(deg / 45) % 8];
}

type Props = {
  params: Promise<{
    city: string;
    lat: string;
    long: string;
  }>;
};

async function WeatherPage({ params }: Props) {
  const { city, lat, long } = await params;
  const results: Root = await fetchWeatherData(lat, long);

  const uvIndexMax = results.daily.uv_index_max[0];

  return (
    <div className="flex min-h-screen flex-col bg-[#0f1729] md:flex-row">
      <InformationPanel city={city} long={long} lat={lat} results={results} />

      <main className="flex-1 p-5 lg:p-10">
        <header className="pb-5">
          <h2 className="text-xl font-bold text-gray-100">Yfirlit dagsins</h2>
          <p className="text-sm text-gray-400">
            Síðast uppfært kl. {results.current_weather.time.slice(11, 16)} (
            {results.timezone})
          </p>
        </header>

        <section className="mb-10">
          <Suspense fallback={<WeatherSummarySkeleton />}>
            <WeatherSummary city={city} lat={lat} long={long} />
          </Suspense>
        </section>

        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Hámarkshiti"
            metric={`${results.daily.temperature_2m_max[0].toFixed(1)}°`}
            color="yellow"
          />

          <StatCard
            title="Lágmarkshiti"
            metric={`${results.daily.temperature_2m_min[0].toFixed(1)}°`}
            color="green"
          />

          <StatCard
            title="UV stuðull"
            metric={uvIndexMax.toFixed(1)}
            color="rose"
          />

          <StatCard
            title="Vindur"
            metric={`${results.current_weather.windspeed.toFixed(1)} m/s ${degreesToCompass(
              results.current_weather.winddirection
            )}`}
            color="cyan"
          />
        </section>

        {uvIndexMax > 5 && (
          <CalloutCard
            message="UV stuðullinn er hár í dag — mundu eftir sólarvörninni!"
            warning
          />
        )}

        <hr className="my-8 border-gray-700" />

        <section className="space-y-5">
          <TempChart results={results} />
          <RainChart results={results} />
          <HumidityChart results={results} />
        </section>
      </main>
    </div>
  );
}

export default WeatherPage;

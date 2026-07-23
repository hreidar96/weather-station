"use client";

import { MoonIcon, SunIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";
import CityPicker from "./CityPicker";
import weatherCodeToString from "@/lib/weatherCodeToString";

type Props = {
  city: string;
  results: Root;
  lat: string;
  long: string;
};

function InformationPanel({ city, lat, long, results }: Props) {
  const weather = weatherCodeToString[results.current_weather.weathercode];

  return (
    <aside className="bg-gradient-to-br from-[#394F68] to-[#183B7E] p-10 text-white md:sticky md:top-0 md:h-screen md:w-96 md:shrink-0 md:overflow-y-auto">
      <div className="pb-10">
        <Link href="/">
          <h1 className="break-words text-4xl font-bold">
            {decodeURIComponent(city)}
          </h1>
        </Link>
        <p className="pt-2.5 text-xs text-gray-400">
          Lengd/breidd: {long}, {lat}
        </p>
      </div>

      <CityPicker />

      <hr className="my-10 border-white/30" />

      <div className="mb-5 mt-5 flex items-center justify-between space-x-10">
        <div>
          <p className="text-xl" suppressHydrationWarning>
            {new Date().toLocaleDateString("is-IS", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
              timeZone: results.timezone,
            })}
          </p>
          <p className="font-extralight">Tímabelti: {results.timezone}</p>
        </div>

        <p className="text-xl font-bold" suppressHydrationWarning>
          {new Date().toLocaleTimeString("is-IS", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            timeZone: results.timezone,
          })}
        </p>
      </div>

      <hr className="mb-5 mt-10 border-white/30" />

      <div className="flex items-center justify-between">
        <div>
          <Image
            src={`https://www.weatherbit.io/static/img/icons/${weather.icon}.png`}
            alt={weather.label}
            width={75}
            height={75}
          />

          <div className="flex items-center justify-between space-x-10">
            <p className="text-6xl font-semibold">
              {results.current_weather.temperature.toFixed(1)}°C
            </p>

            <p className="text-right text-lg font-extralight">
              {weather.label}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-2 py-5">
        <div className="flex items-center space-x-2 rounded-md border border-[#6F90CD] bg-[#405885] px-4 py-3">
          <SunIcon className="h-10 w-10 text-yellow-200" />

          <div className="flex flex-1 items-center justify-between">
            <p className="font-extralight">Sólarupprás</p>
            <p className="text-2xl">{results.daily.sunrise[0].slice(11, 16)}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 rounded-md border border-[#6F90CD] bg-[#405885] px-4 py-3">
          <MoonIcon className="h-10 w-10 text-gray-300" />

          <div className="flex flex-1 items-center justify-between">
            <p className="font-extralight">Sólsetur</p>
            <p className="text-2xl">{results.daily.sunset[0].slice(11, 16)}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default InformationPanel;

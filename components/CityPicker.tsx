"use client";

import { MagnifyingGlassIcon, MapPinIcon } from "@heroicons/react/24/solid";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type GeoResult = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  admin1?: string;
  country?: string;
};

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

function formatResult(result: GeoResult) {
  return [result.name, result.admin1, result.country]
    .filter(Boolean)
    .join(", ");
}

function CityPicker() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GeoResult[]>([]);
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Debounced search against the Open-Meteo geocoding API
  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      setOpen(false);
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          name: query.trim(),
          count: "8",
          language: "is",
          format: "json",
        });
        const res = await fetch(`${GEOCODING_URL}?${params}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        setResults(data.results ?? []);
        setHighlighted(0);
        setOpen(true);
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          setResults([]);
        }
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => {
      controller.abort();
      clearTimeout(timeout);
    };
  }, [query]);

  // Close the dropdown when clicking outside
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const goToLocation = (name: string, lat: number, long: number) => {
    setOpen(false);
    router.push(`/location/${encodeURIComponent(name)}/${lat}/${long}`);
  };

  const selectResult = (result: GeoResult) => {
    setQuery(formatResult(result));
    goToLocation(result.name, result.latitude, result.longitude);
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setGeoError("Vafrinn þinn styður ekki staðsetningu.");
      return;
    }
    setGeoError(null);
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating(false);
        goToLocation(
          "Mín staðsetning",
          Number(coords.latitude.toFixed(5)),
          Number(coords.longitude.toFixed(5))
        );
      },
      (error) => {
        setLocating(false);
        setGeoError(
          error.code === error.PERMISSION_DENIED
            ? "Aðgangur að staðsetningu var ekki leyfður — athugaðu stillingar vafrans."
            : "Ekki tókst að sækja staðsetninguna þína. Reyndu aftur."
        );
      },
      { timeout: 10000 }
    );
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!open || results.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlighted((i) => (i + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlighted((i) => (i - 1 + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      selectResult(results[highlighted]);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className="space-y-3" ref={containerRef}>
      <label
        htmlFor="city-search"
        className="flex items-center space-x-2 text-white/80"
      >
        <MagnifyingGlassIcon className="h-5 w-5 text-white" />
        <span>Leitaðu að borg</span>
      </label>

      <div className="relative">
        <input
          id="city-search"
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls="city-search-results"
          aria-autocomplete="list"
          autoComplete="off"
          placeholder="t.d. Reykjavík…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          onKeyDown={handleKeyDown}
          className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-gray-400 outline-none backdrop-blur-sm transition focus:border-white/50 focus:bg-white/15"
        />

        {loading && (
          <div className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin rounded-full border-2 border-white/30 border-t-white" />
        )}

        {open && (
          <ul
            id="city-search-results"
            role="listbox"
            className="absolute z-20 mt-2 w-full overflow-hidden rounded-lg border border-gray-700 bg-[#1a2744] shadow-xl"
          >
            {results.length === 0 ? (
              <li className="px-4 py-3 text-sm text-gray-400">
                Engar niðurstöður
              </li>
            ) : (
              results.map((result, i) => (
                <li key={result.id} role="option" aria-selected={i === highlighted}>
                  <button
                    type="button"
                    onMouseEnter={() => setHighlighted(i)}
                    onClick={() => selectResult(result)}
                    className={`flex w-full items-center space-x-2 px-4 py-3 text-left text-sm text-gray-100 transition ${
                      i === highlighted ? "bg-white/10" : ""
                    }`}
                  >
                    <MapPinIcon className="h-4 w-4 shrink-0 text-gray-400" />
                    <span>{formatResult(result)}</span>
                  </button>
                </li>
              ))
            )}
          </ul>
        )}
      </div>

      <button
        type="button"
        onClick={useMyLocation}
        disabled={locating}
        className="flex items-center space-x-2 text-sm text-white/70 transition hover:text-white disabled:opacity-50"
      >
        <MapPinIcon className="h-4 w-4" />
        <span>{locating ? "Staðset…" : "Nota mína staðsetningu"}</span>
      </button>

      {geoError && <p className="text-sm text-rose-300">{geoError}</p>}
    </div>
  );
}

export default CityPicker;

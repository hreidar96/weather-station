"use client";

import { Country, City } from "country-state-city";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createFilter } from "react-select";
import { GlobeAltIcon } from "@heroicons/react/24/solid";

const Select = dynamic(() => import("react-select").then((mod) => mod.default), {
  ssr: false,
}) as typeof import("react-select").default;

const startMatchFilter = createFilter({ matchFrom: "start" });

type option = {
  value: {
    latitude: string;
    longitude: string;
    isoCode: string;
  };
  label: string;
} | null;

type cityOption = {
  value: {
    latitude: string;
    longitude: string;
    countryCode: string;
    name: string;
    stateCode: string;
  };
  label: string;
} | null;

const options = Country.getAllCountries().map((country) => ({
  value: {
    latitude: country.latitude,
    longitude: country.longitude,
    isoCode: country.isoCode,
  },
  label: country.name,
}));

function CityPicker() {
  const [selectedCountry, setSelectedCountry] = useState<option>(null);
  const [selectedCity, setSelectedCity] = useState<cityOption>(null);
  const router = useRouter();

  const handleSelectedCountry = (option: option) => {
    setSelectedCountry(option);
    setSelectedCity(null);
  };

  const handleSelectedCity = (option: cityOption) => {
    setSelectedCity(option);
    router.push(
      `/location/${option?.value.name}/${option?.value.latitude}/${option?.value.longitude}`
    );
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-white/80">
          <GlobeAltIcon className="h-5 w-5 text-white" />
          <label htmlFor="country">Land</label>
        </div>
        <Select
          instanceId="country-select"
          className="text-black"
          value={selectedCountry}
          onChange={handleSelectedCountry}
          options={options}
          filterOption={startMatchFilter}
        />
      </div>

      {selectedCountry && (
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-white/80">
            <GlobeAltIcon className="h-5 w-5 text-white" />
            <label htmlFor="country">Borg</label>
          </div>
          <Select
            instanceId="city-select"
            className="text-black"
            value={selectedCity}
            onChange={handleSelectedCity}
            filterOption={startMatchFilter}
            options={City.getCitiesOfCountry(
              selectedCountry.value.isoCode
            )?.map((state) => ({
              value: {
                latitude: state.latitude!,
                longitude: state.longitude!,
                countryCode: state.countryCode,
                name: state.name,
                stateCode: state.stateCode,
              },
              label: state.name,
            }))}
          />
        </div>
      )}
    </div>
  );
}

export default CityPicker;

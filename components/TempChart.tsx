"use client";

import ForecastChart from "./ForecastChart";

type Props = {
  results: Root;
};

function TempChart({ results }: Props) {
  const data = results.hourly.time.slice(0, 24).map((time, i) => ({
    time: Number(time.slice(11, 13)),
    "Hiti (°C)": results.hourly.temperature_2m[i],
    "UV stuðull": results.hourly.uv_index[i],
  }));

  return (
    <ForecastChart
      title="Hitastig og UV stuðull"
      data={data}
      series={[
        { key: "Hiti (°C)", color: "#3987e5" },
        { key: "UV stuðull", color: "#009e00" },
      ]}
    />
  );
}

export default TempChart;

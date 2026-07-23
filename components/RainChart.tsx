"use client";

import ForecastChart from "./ForecastChart";

type Props = {
  results: Root;
};

function RainChart({ results }: Props) {
  const data = results.hourly.time.slice(0, 24).map((time, i) => ({
    time: Number(time.slice(11, 13)),
    "Úrkomulíkur (%)": results.hourly.precipitation_probability[i],
  }));

  return (
    <ForecastChart
      title="Úrkomulíkur"
      data={data}
      series={[{ key: "Úrkomulíkur (%)", color: "#3987e5" }]}
      valueFormatter={(value) => `${value}%`}
      yDomain={[0, 100]}
    />
  );
}

export default RainChart;

"use client";

import ForecastChart from "./ForecastChart";

type Props = {
  results: Root;
};

function HumidityChart({ results }: Props) {
  const data = results.hourly.time.slice(0, 24).map((time, i) => ({
    time: Number(time.slice(11, 13)),
    "Raki (%)": results.hourly.relativehumidity_2m[i],
  }));

  return (
    <ForecastChart
      title="Rakastig"
      data={data}
      series={[{ key: "Raki (%)", color: "#009e00" }]}
      valueFormatter={(value) => `${value}%`}
      yDomain={[0, 100]}
    />
  );
}

export default HumidityChart;

"use client";

import Card from "./Card";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export type Series = {
  key: string;
  color: string;
};

type Props = {
  title: string;
  data: Record<string, number>[];
  series: Series[];
  valueFormatter?: (value: number) => string;
  yDomain?: [number, number];
};

const AXIS_TICK = { fill: "#9ca3af", fontSize: 12 };
const GRID_STROKE = "#2c3a55";

function ForecastChart({
  title,
  data,
  series,
  valueFormatter = (value) => `${value}`,
  yDomain,
}: Props) {
  // SVG gradient ids must be document-unique and free of spaces/()/% chars
  const chartId = title.toLowerCase().replace(/[^a-z0-9]/g, "");

  return (
    <Card>
      <h3 className="text-lg font-medium text-gray-100">{title}</h3>
      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
            <defs>
              {series.map(({ key, color }, i) => (
                <linearGradient
                  key={key}
                  id={`fill-${chartId}-${i}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid vertical={false} stroke={GRID_STROKE} strokeDasharray="3 3" />
            <XAxis
              dataKey="time"
              tick={AXIS_TICK}
              tickLine={false}
              axisLine={{ stroke: GRID_STROKE }}
              interval="preserveStartEnd"
            />
            <YAxis
              width={40}
              domain={yDomain ?? [0, "auto"]}
              tick={AXIS_TICK}
              tickLine={false}
              axisLine={false}
              tickFormatter={valueFormatter}
            />
            <Tooltip
              cursor={{ stroke: "#9ca3af", strokeDasharray: "3 3" }}
              formatter={(value) => valueFormatter(Number(value))}
              labelFormatter={(label) => `${label}:00`}
              contentStyle={{
                backgroundColor: "#0f1729",
                border: "1px solid #2c3a55",
                borderRadius: "0.5rem",
                color: "#f3f4f6",
              }}
              labelStyle={{ color: "#9ca3af" }}
              itemStyle={{ color: "#f3f4f6" }}
            />
            {series.length > 1 && (
              <Legend
                iconType="plainline"
                wrapperStyle={{ fontSize: 12, color: "#d1d5db" }}
              />
            )}
            {series.map(({ key, color }, i) => (
              <Area
                key={key}
                type="monotone"
                dataKey={key}
                stroke={color}
                strokeWidth={2}
                fill={`url(#fill-${chartId}-${i})`}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0 }}
                isAnimationActive={false}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export default ForecastChart;

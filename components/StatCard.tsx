"use client";

import { Card, Metric, Text, Color } from "@tremor/react";

type Props = {
  title: string;
  metric: string;
  color?: Color;
};

function StatCard({ title, metric, color }: Props) {
  return (
    <Card decoration="top" decorationColor={color} className="!bg-[#1a2744] !border-gray-700/50">
      <Text className="!text-gray-400">{title}</Text>
      <Metric className="!text-gray-100">{metric}</Metric>
    </Card>
  );
}

export default StatCard;

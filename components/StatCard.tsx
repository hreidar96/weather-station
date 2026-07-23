import Card from "./Card";

const accents = {
  yellow: "border-t-yellow-400",
  green: "border-t-green-400",
  rose: "border-t-rose-400",
  cyan: "border-t-cyan-400",
  violet: "border-t-violet-400",
} as const;

type Props = {
  title: string;
  metric: string;
  color?: keyof typeof accents;
};

function StatCard({ title, metric, color = "cyan" }: Props) {
  return (
    <Card className={`w-full border-t-4 ${accents[color]}`}>
      <p className="text-sm text-gray-400">{title}</p>
      <p className="mt-1 text-3xl font-semibold text-gray-100">{metric}</p>
    </Card>
  );
}

export default StatCard;

import {
  CheckCircleIcon,
  ExclamationCircleIcon,
} from "@heroicons/react/24/solid";

type Props = {
  message: string;
  warning?: boolean;
};

function CalloutCard({ message, warning }: Props) {
  const Icon = warning ? ExclamationCircleIcon : CheckCircleIcon;

  return (
    <div
      className={`mt-4 flex items-start space-x-3 rounded-xl border p-4 ${
        warning
          ? "border-rose-500/40 bg-rose-500/10 text-rose-200"
          : "border-teal-500/40 bg-teal-500/10 text-teal-100"
      }`}
    >
      <Icon
        className={`h-5 w-5 shrink-0 ${warning ? "text-rose-400" : "text-teal-400"}`}
      />
      <p className="text-sm leading-6">{message}</p>
    </div>
  );
}

export default CalloutCard;

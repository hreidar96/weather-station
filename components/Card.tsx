type Props = {
  children: React.ReactNode;
  className?: string;
};

function Card({ children, className = "" }: Props) {
  return (
    <div
      className={`rounded-xl border border-gray-700/50 bg-[#1a2744] p-6 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

export default Card;

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  highlight?: "none" | "purple" | "green";
}

export const MetricCard = ({
  title,
  value,
  unit,
  highlight = "none",
}: MetricCardProps) => {
  const styles = {
    none: "bg-white border-gray-200",
    purple: "bg-indigo-50 border-indigo-400",
    green: "bg-green-50 border-green-400",
  };

  const currentStyle = styles[highlight] || styles.none;

  return (
    <div
      className={`border rounded-xl p-3 2xl:p-6 text-center shadow-sm ${currentStyle}`}
    >
      <span className="block text-[10px] 2xl:text-sm font-bold uppercase text-gray-400 mb-1">
        {title}
      </span>
      <div className="flex items-baseline justify-center gap-1">
        <span className="text-xl 2xl:text-2xl font-black text-gray-800">
          {value}
        </span>
        <span className="text-[10px] 2xl:text-base text-gray-500 font-medium">
          {unit}
        </span>
      </div>
    </div>
  );
};

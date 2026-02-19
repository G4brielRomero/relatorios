interface InfoRowProps {
  label: string;
  value: string | number;
}

export const InfoRow = ({ label, value }: InfoRowProps) => (
  <div className="flex justify-between py-2 border-b border-gray-50 last:border-0 2xl:py-3">
    <span className="text-gray-500 text-sm 2xl:text-base">{label}</span>
    <span className="font-semibold text-gray-900 text-sm 2xl:text-lg text-right">
      {value}
    </span>
  </div>
);

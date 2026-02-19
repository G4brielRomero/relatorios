import { ReactNode } from "react";

interface InfoCardProps {
  icon: ReactNode;
  title: string;
  value: string | number;
  unit: string;
}

export const InfoCard = ({ icon, title, value, unit }: InfoCardProps) => {
  return (
    <div className="bg-white border rounded-lg p-4 shadow-sm w-620">
      <div className="flex items-center gap-3 mb-3">
        <div className="bg-green-700 p-2 rounded-md text-white flex items-center justify-center">
          {icon}
        </div>
        <span className="text-green-700 font-bold text-2xl leading-tight">
          {title}
        </span>
      </div>
      <div className="text-center mt-2">
        <span className="text-2xl font-bold text-gray-900">{value}</span>
        <span className="text-xl font-bold text-gray-900 ml-1">{unit}</span>
      </div>
    </div>
  );
};

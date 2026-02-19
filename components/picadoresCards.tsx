import { Fan } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface PicadoresCardsProps {
  name: string;
  description: string;
  total: number;
  progress: number;
}

export const PicadoresCards = ({
  name,
  description,
  total,
  progress,
}: PicadoresCardsProps) => {
  const percentage = total > 0 ? Math.round((progress / total) * 100) : 0;

  const getProgressColor = (perc: number) => {
    if (perc <= 25) {
      return "[&>*]:bg-red-600";
    } else if (perc <= 50) {
      return "[&>*]:bg-yellow-500";
    } else {
      return "[&>*]:bg-green-600";
    }
  };

  return (
    <div className="w-full shadow-sm rounded-xl bg-white p-4 border border-gray-100">
      <div className="flex items-center gap-3 mb-3">
        <div className="bg-green-700 p-2 rounded-md text-white flex items-center justify-center">
          <Fan size={20} />
        </div>
        <span className="text-green-700 font-bold text-2xl leading-tight">
          {name}
        </span>
      </div>

      <div className="text-sm text-gray-500 mb-6">{description}</div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm font-medium">
          <span className="text-gray-700">Progresso</span>
          <span className="text-gray-900">
            {progress} m³/ {total} m³
          </span>
        </div>

        <Progress
          value={percentage}
          className={cn("h-2 bg-gray-100", getProgressColor(percentage))}
        />

        <p className="text-xs text-right text-gray-400 mt-1">
          {percentage}% concluído
        </p>
      </div>
    </div>
  );
};

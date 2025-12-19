import React from "react";
import { cn } from "@/utils/cn";

interface ProgressProps {
  value: number;
  max?: number;
  color?: "pink" | "mint" | "lavender";
  showLabel?: boolean;
  className?: string;
}

const colorStyles = {
  pink: "from-candy-pink to-candy-pink-light",
  mint: "from-candy-mint to-candy-sky",
  lavender: "from-candy-lavender to-candy-pink",
};

export const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  color = "pink",
  showLabel = false,
  className,
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex justify-between mb-2 text-sm">
          <span className="text-text-secondary">进度</span>
          <span className="text-text-primary font-medium">
            {Math.round(percentage)}%
          </span>
        </div>
      )}
      <div className="w-full h-2 bg-text-primary/[0.08] rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full",
            "bg-gradient-to-r",
            colorStyles[color],
            "transition-all duration-300 ease-kawaii-out-soft"
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default Progress;

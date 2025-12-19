import React from "react";
import { cn } from "@/utils/cn";
import type { TagColor } from "@/types";

interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: TagColor;
  icon?: React.ReactNode;
}

const colorStyles: Record<TagColor, string> = {
  pink: "bg-candy-pink/15 text-candy-pink-dark",
  mint: "bg-candy-mint/15 text-[#3BA57A]",
  lavender: "bg-candy-lavender/15 text-[#8B6FD9]",
  lemon: "bg-candy-lemon/20 text-[#B8960A]",
  sky: "bg-candy-sky/15 text-[#0284C7]",
  peach: "bg-candy-peach/15 text-[#D84315]",
};

export const Tag: React.FC<TagProps> = ({
  children,
  color = "pink",
  icon,
  className,
  ...props
}) => {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1",
        "px-3 py-1",
        "rounded-full",
        "text-xs font-medium",
        colorStyles[color],
        className
      )}
      {...props}
    >
      {icon && <span className="w-3.5 h-3.5">{icon}</span>}
      {children}
    </span>
  );
};

export default Tag;

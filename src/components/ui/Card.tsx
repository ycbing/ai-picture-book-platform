import React from "react";
import { cn } from "@/utils/cn";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "accent" | "interactive";
  accentColor?: "pink" | "mint" | "lavender" | "peach";
  noPadding?: boolean;
}

const accentGradients = {
  pink: "from-candy-pink to-candy-pink-light",
  mint: "from-candy-mint to-candy-sky",
  lavender: "from-candy-lavender to-candy-pink",
  peach: "from-candy-peach to-candy-lemon",
};

export const Card: React.FC<CardProps> = ({
  children,
  variant = "default",
  accentColor = "pink",
  noPadding = false,
  className,
  ...props
}) => {
  const isInteractive = variant === "interactive";
  const hasAccent = variant === "accent";

  return (
    <div
      className={cn(
        "bg-white rounded-kawaii-lg",
        "border border-text-primary/[0.08]",
        "shadow-kawaii-md",
        !noPadding && "p-6",
        isInteractive && [
          "transition-all duration-250 ease-kawaii-out-soft",
          "hover:-translate-y-0.5 hover:shadow-kawaii-hover",
          "cursor-pointer",
        ],
        hasAccent && "relative overflow-hidden pt-5",
        className
      )}
      {...props}
    >
      {hasAccent && (
        <div
          className={cn(
            "absolute top-0 left-0 right-0 h-1",
            "bg-gradient-to-r",
            accentGradients[accentColor]
          )}
        />
      )}
      {children}
    </div>
  );
};

export default Card;

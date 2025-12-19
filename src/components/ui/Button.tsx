import React from "react";
import { cn } from "@/utils/cn";
import type { ButtonVariant, ButtonSize } from "@/types";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: `
    bg-gradient-to-br from-candy-pink to-candy-pink-light
    text-white font-semibold
    shadow-kawaii-pink
    hover:shadow-[0_6px_16px_rgba(255,143,171,0.4)]
    hover:-translate-y-0.5 hover:scale-[1.02]
    active:translate-y-0 active:scale-[0.98]
  `,
  secondary: `
    bg-candy-pink/10
    text-candy-pink-dark font-medium
    hover:bg-candy-pink/20
    hover:-translate-y-0.5
  `,
  ghost: `
    bg-transparent
    border-[1.5px] border-text-tertiary/30
    text-text-secondary font-medium
    hover:border-candy-pink hover:text-candy-pink
    hover:bg-candy-pink/5
  `,
  danger: `
    bg-error/10
    text-error font-medium
    hover:bg-error/20
  `,
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm min-h-[36px]",
  md: "px-6 py-3 text-[15px] min-h-[44px]",
  lg: "px-8 py-4 text-base min-h-[52px]",
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  disabled,
  ...props
}) => {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2",
        "rounded-full",
        "transition-all duration-250 ease-kawaii-bounce-soft",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-candy-pink focus-visible:ring-offset-2",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <LoadingDots />
      ) : (
        <>
          {leftIcon && <span className="w-5 h-5">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="w-5 h-5">{rightIcon}</span>}
        </>
      )}
    </button>
  );
};

const LoadingDots: React.FC = () => (
  <span className="flex gap-1">
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        className="w-2 h-2 rounded-full bg-current animate-bounce-loading"
        style={{ animationDelay: `${-0.32 + i * 0.16}s` }}
      />
    ))}
  </span>
);

export default Button;

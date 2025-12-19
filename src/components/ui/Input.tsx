import React from "react";
import { cn } from "@/utils/cn";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, leftIcon, rightIcon, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-text-secondary mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-tertiary">
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            className={cn(
              "w-full min-h-[44px] px-4 py-3",
              "bg-white border-[1.5px] border-text-primary/10",
              "rounded-kawaii-md",
              "text-[15px] text-text-primary",
              "placeholder:text-text-tertiary",
              "transition-all duration-150 ease-kawaii-out",
              "hover:border-candy-pink-light",
              "focus:outline-none focus:border-candy-pink",
              "focus:shadow-[0_0_0_3px_rgba(255,143,171,0.15)]",
              leftIcon && "pl-11",
              rightIcon && "pr-11",
              error &&
                "border-error bg-error-light focus:border-error focus:shadow-[0_0_0_3px_rgba(255,138,128,0.15)]",
              className
            )}
            {...props}
          />
          {rightIcon && (
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-text-tertiary">
              {rightIcon}
            </span>
          )}
        </div>
        {error && <p className="mt-2 text-sm text-error">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;

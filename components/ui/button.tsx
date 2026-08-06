import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "sm", isLoading = false, children, disabled, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-bold transition-all duration-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]";
    
    const variants = {
      primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-xs border border-blue-600",
      secondary: "bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200",
      outline: "border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-400 shadow-xs",
      ghost: "text-slate-600 hover:text-blue-600 hover:bg-blue-50",
      danger: "bg-slate-900 text-white hover:bg-black",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-xs gap-1.5 h-8",
      md: "px-4 py-2 text-xs font-bold gap-1.5 h-9",
      lg: "px-5 py-2.5 text-sm font-extrabold gap-2 h-10",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin -ml-1 mr-1.5 h-3.5 w-3.5 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

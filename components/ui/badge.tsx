import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "success" | "warning" | "danger" | "outline";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "bg-blue-50 text-blue-700 border-blue-200 font-bold",
    secondary: "bg-slate-100 text-slate-800 border-slate-200 font-semibold",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200 font-bold",
    warning: "bg-amber-50 text-amber-700 border-amber-200 font-semibold",
    danger: "bg-rose-50 text-rose-700 border-rose-200 font-bold",
    outline: "border border-slate-200 text-slate-700 bg-white font-medium",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] transition-colors focus:outline-none",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

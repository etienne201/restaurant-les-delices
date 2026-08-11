import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "ember" | "gold" | "outline";
  className?: string;
}

export function Badge({ children, variant = "ember", className }: BadgeProps) {
  const styles = {
    ember: "bg-ember-500 text-white",
    gold: "bg-gold-400 text-anthracite-800",
    outline: "border border-anthracite-200 text-anthracite-500 bg-white/70",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

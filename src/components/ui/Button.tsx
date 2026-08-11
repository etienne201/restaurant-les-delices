import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
  children: ReactNode;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-ember-500 text-white shadow-card hover:bg-ember-600 hover:shadow-card-hover focus-visible:ring-ember-300",
  secondary:
    "bg-anthracite-800 text-cream hover:bg-anthracite-900 focus-visible:ring-anthracite-400",
  outline:
    "border-2 border-anthracite-800 text-anthracite-800 hover:bg-anthracite-800 hover:text-cream focus-visible:ring-anthracite-400",
  ghost:
    "text-anthracite-800 hover:bg-ember-50 focus-visible:ring-ember-200",
};

const sizeStyles: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-4 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";

export function Button({
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
  className,
  children,
  ...props
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(base, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    >
      {icon && iconPosition === "left" && icon}
      {children}
      {icon && iconPosition === "right" && icon}
    </button>
  );
}

interface LinkButtonProps extends BaseProps {
  href: string;
  target?: string;
  rel?: string;
  "aria-label"?: string;
}

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
  className,
  children,
  ...props
}: LinkButtonProps) {
  const isExternal = href.startsWith("http") || href.startsWith("https://wa.me");
  const commonClass = cn(base, variantStyles[variant], sizeStyles[size], className);

  if (isExternal) {
    return (
      <a href={href} className={commonClass} {...props}>
        {icon && iconPosition === "left" && icon}
        {children}
        {icon && iconPosition === "right" && icon}
      </a>
    );
  }

  return (
    <Link href={href} className={commonClass} {...props}>
      {icon && iconPosition === "left" && icon}
      {children}
      {icon && iconPosition === "right" && icon}
    </Link>
  );
}

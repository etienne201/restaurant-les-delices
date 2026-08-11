import Image from "next/image";
import Link from "next/link";
import { restaurant } from "@/data/restaurant";
import { cn } from "@/lib/utils";

export function Logo({ className, size = 48 }: { className?: string; size?: number }) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember-300 rounded-lg", className)}
      aria-label={`${restaurant.name} — Accueil`}
    >
      <Image
        src="/logo/logo.png"
        alt={`Logo ${restaurant.name}`}
        width={size}
        height={size}
        priority
        className="h-auto w-auto object-contain drop-shadow-sm"
        style={{ height: size, width: size }}
      />
      <span className="font-display text-lg font-bold leading-none text-anthracite-800 sm:text-xl">
        Les Délices
      </span>
    </Link>
  );
}

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Fusionne intelligemment des classes Tailwind (évite les conflits). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formate un prix en FCFA avec séparateur de milliers. */
export function formatPrice(price: number): string {
  return `${price.toLocaleString("fr-FR")} FCFA`;
}

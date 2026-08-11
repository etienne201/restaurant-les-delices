"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, createGeneralWhatsAppMessage } from "@/lib/whatsapp";

/**
 * Bouton WhatsApp flottant, présent sur toutes les pages (cf. section 11
 * du cahier des charges). Positionné en bas à droite sur desktop, remonté
 * sur mobile pour ne pas gêner une éventuelle barre de navigation basse.
 */
export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl(createGeneralWhatsAppMessage())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter le restaurant sur WhatsApp"
      className="group fixed bottom-6 right-5 z-50 flex h-14 w-14 animate-pulse-soft items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
    >
      <MessageCircle className="h-7 w-7 fill-white sm:h-8 sm:w-8" aria-hidden="true" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-anthracite-800 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 md:block">
        Écrivez-nous sur WhatsApp
      </span>
    </a>
  );
}

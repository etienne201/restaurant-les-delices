import { restaurant } from "@/data/restaurant";
import { formatPrice } from "@/lib/utils";
import type { MenuItem } from "@/types";

/** Numéro WhatsApp nettoyé (chiffres uniquement), utilisé dans les liens wa.me */
export function getWhatsAppNumber(): string {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || restaurant.whatsapp;
  return raw.replace(/[^\d]/g, "");
}

/** Construit une URL wa.me avec un message pré-rempli et encodé. */
export function buildWhatsAppUrl(message: string): string {
  const number = getWhatsAppNumber();
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/**
 * Génère le message WhatsApp pour une demande d'information sur un plat.
 * Utilisée lorsqu'un visiteur clique sur un plat du menu (cf. section 10
 * du cahier des charges).
 */
export function createWhatsAppMessage(item: Pick<MenuItem, "name" | "price" | "category">, categoryLabel?: string): string {
  const base = `Bonjour ${restaurant.name}, je souhaite avoir plus d'informations concernant le ${item.name.toLowerCase()} à ${formatPrice(item.price)}.`;
  return categoryLabel ? `${base} (catégorie : ${categoryLabel})` : base;
}

/** Message générique pour le bouton WhatsApp flottant / CTA "Nous contacter". */
export function createGeneralWhatsAppMessage(): string {
  return `Bonjour ${restaurant.name}, je souhaite avoir plus d'informations sur votre restaurant.`;
}

/** Génère le message WhatsApp à partir des données du formulaire de contact. */
export function createContactWhatsAppMessage(data: {
  name: string;
  phone: string;
  subject: string;
  message: string;
}): string {
  return [
    `Bonjour ${restaurant.name},`,
    `Je m'appelle ${data.name} (${data.phone}).`,
    `Sujet : ${data.subject}`,
    `Message : ${data.message}`,
  ].join("\n");
}

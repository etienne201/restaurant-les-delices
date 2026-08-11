import type { RestaurantInfo } from "@/types";

/**
 * ────────────────────────────────────────────────────────────────
 * INFORMATIONS DU RESTAURANT — CONTENU PROVISOIRE
 * ────────────────────────────────────────────────────────────────
 * Toutes les données ci-dessous sont des contenus par défaut,
 * réalistes et professionnels, en attente de confirmation par le
 * client (cf. Cahier des charges, sections 8, 13, 25).
 *
 * ⚠️ Ne rien présenter ailleurs dans le site comme "officiel" tant
 * que ces informations n'ont pas été validées par le restaurant.
 *
 * Pour mettre à jour le site : modifiez uniquement ce fichier.
 * ────────────────────────────────────────────────────────────────
 */
export const restaurant: RestaurantInfo = {
  name: "Restaurant Les Délices",
  tagline: "Une expérience gourmande au cœur de Douala",
  shortDescription:
    "Découvrez une cuisine généreuse, savoureuse et soigneusement préparée dans un cadre chaleureux à New-Bell, Douala.",
  welcomeParagraph:
    "Restaurant Les Délices vous accueille dans un cadre chaleureux à New-Bell, Douala. Notre ambition est de proposer une expérience culinaire conviviale autour de plats savoureux, généreux et préparés avec soin.",
  history:
    "Né de la passion pour une cuisine locale généreuse et bien exécutée, Restaurant Les Délices s'est donné pour mission de faire de chaque repas un moment de partage. Entre grillades parfumées, plats mijotés et recettes traditionnelles revisitées, notre cuisine puise dans le meilleur des saveurs camerounaises pour composer une carte simple, sincère et savoureuse.",
  address: {
    line1: "Shell New Bell",
    city: "Douala",
    country: "Cameroun",
  },
  phone: "+237 657 268 355",
  whatsapp: "+237 657 268 355",
  domain: "restaurantlesdelices.com",
  openingHours: [
    { days: "Lundi – Dimanche", hours: "10h00 – 22h00", isProvisional: true },
  ],
  social: {
    // Comptes non communiqués par le client — à compléter puis à afficher dans le Footer
    facebook: undefined,
    instagram: undefined,
  },
  // Coordonnées GPS non fournies par le client : ne pas inventer (cf. section 14 du cahier des charges).
  // À renseigner dès réception de la localisation exacte.
  coordinates: null,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Restaurant+Les+Delices+New+Bell+Douala+Cameroun",
};

export const NAV_LINKS = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Galerie", href: "/#galerie" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
] as const;

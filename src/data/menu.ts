import type { MenuCategory, MenuItem } from "@/types";

/**
 * ────────────────────────────────────────────────────────────────
 * MENU — CONTENU PROVISOIRE
 * ────────────────────────────────────────────────────────────────
 * Les plats, descriptions, prix et photos ci-dessous sont des
 * contenus de démonstration (cf. Cahier des charges, section 9).
 * Ils doivent être remplacés par le menu réel et les tarifs
 * confirmés par le restaurant avant mise en production définitive.
 * ────────────────────────────────────────────────────────────────
 */

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: "entrees", label: "Entrées", description: "Pour bien commencer le repas" },
  { id: "plats", label: "Plats principaux", description: "Le cœur de notre cuisine" },
  { id: "grillades", label: "Grillades", description: "Braisées avec soin" },
  { id: "desserts", label: "Desserts", description: "Une touche gourmande" },
  { id: "boissons", label: "Boissons", description: "Fraîches et naturelles" },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "salade-fraicheur",
    name: "Salade fraîcheur tropicale",
    description: "Avocat croquant, mangue fraîche, concombres et légumes de saison, vinaigrette zeste de citron.",
    price: 2500,
    category: "entrees",
    image: "/images/salade-fraicheur.jpg",
    isPriceIndicative: true,
  },
  {
    id: "beignets-crevettes",
    name: "Beignets de crevettes du Littoral",
    description: "Crevettes sauvages croustillantes à l'extérieur, moelleuses à l'intérieur, sauce pimentée maison.",
    price: 3500,
    category: "entrees",
    image: "/images/beignets-crevettes.jpg",
    isPriceIndicative: true,
  },
  {
    id: "assiette-decouverte",
    name: "Assiette découverte Les Délices",
    description: "Sélection gourmande de mini-brochettes Suya, chips de plantain et sauces locales à partager.",
    price: 4000,
    category: "entrees",
    image: "/images/assiette-decouverte.jpg",
    isPriceIndicative: true,
  },
  {
    id: "poulet-braise",
    name: "Poulet braisé aux épices maison",
    description: "Quartier de poulet mariné aux épices locales, braisé au feu de bois, servi avec plantains frits (Dodo).",
    price: 5000,
    category: "plats",
    image: "/images/poulet-braise.jpg",
    featured: true,
    isPriceIndicative: true,
  },
  {
    id: "poisson-braise",
    name: "Poisson braisé de Kribi",
    description: "Poisson entier mariné et braisé au charbon de bois, concassé de tomates, piment frais et plantains.",
    price: 6000,
    category: "plats",
    image: "/images/poisson-braise.jpg",
    featured: true,
    isPriceIndicative: true,
  },
  {
    id: "ndole-accompagne",
    name: "Ndolé Royal garni",
    description: "Ndolé traditionnel aux crevettes géantes et viande de bœuf, servi avec Miondo et plantains mûrs.",
    price: 4500,
    category: "plats",
    image: "/images/ndole-accompagne.jpg",
    featured: true,
    isPriceIndicative: true,
  },
  {
    id: "banane-malaxee",
    name: "Banane malaxée traditionnelle",
    description: "Banane malaxée mijotée aux épices du terroir, poisson fumé et écrevisses.",
    price: 4000,
    category: "plats",
    image: "/images/banane-malaxee.jpg",
    featured: true,
    isPriceIndicative: true,
  },
  {
    id: "riz-sauce-arachide",
    name: "Riz sauce arachide & poulet",
    description: "Riz blanc parfumé généreusement nappé d'une sauce d'arachide onctueuse et cuisse de poulet.",
    price: 4500,
    category: "plats",
    image: "/images/riz-sauce-arachide-poulet.jpg",
    featured: true,
    isPriceIndicative: true,
  },
  {
    id: "taro-sauce-jaune",
    name: "Taro à la sauce jaune",
    description: "Taro pilé traditionnel servi avec la mythique sauce jaune raffinée, tripes et bœuf.",
    price: 5500,
    category: "plats",
    image: "/images/taro-sauce-jaune.jpg",
    featured: true,
    isPriceIndicative: true,
  },
  {
    id: "kondre-banane",
    name: "Kondré de banane plantain",
    description: "Plat mijoté traditionnel de plantains aux épices aromatiques et viande savoureuse.",
    price: 5000,
    category: "plats",
    image: "/images/kondre-banane.jpg",
    featured: true,
    isPriceIndicative: true,
  },
  {
    id: "brochettes-viande",
    name: "Brochettes de bœuf épicées (Suya)",
    description: "Dés de bœuf tendres enrobés d'épices Kankankan, grillés minute, accompagnés de rondelles d'oignons.",
    price: 4000,
    category: "grillades",
    image: "/images/brochettes-viande.jpg",
    isPriceIndicative: true,
  },
  {
    id: "grillade-mixte",
    name: "Grillade mixte prestige",
    description: "Plateau généreux de brochettes, ailes de poulet et saucisses grillées, idéal à partager à plusieurs.",
    price: 7500,
    category: "grillades",
    image: "/images/grillade-mixte.jpg",
    featured: true,
    isPriceIndicative: true,
  },
  {
    id: "salade-fruits",
    name: "Salade de fruits tropicaux",
    description: "Papaye, ananas, mangue et fruit de la passion fraîchement découpés.",
    price: 2000,
    category: "desserts",
    image: "/images/salade-fraicheur.jpg",
    isPriceIndicative: true,
  },
  {
    id: "dessert-maison",
    name: "Gourmandise sucrée du Chef",
    description: "La suggestion douce de la maison préparée chaque jour selon l'inspiration.",
    price: 2500,
    category: "desserts",
    image: "/images/beignets-crevettes.jpg",
    isPriceIndicative: true,
  },
  {
    id: "eau-minerale",
    name: "Eau minérale naturelle",
    description: "Bouteille fraîche 50cl.",
    price: 500,
    category: "boissons",
    image: "/images/jus-naturel.jpg",
    isPriceIndicative: true,
  },
  {
    id: "jus-naturel",
    name: "Jus naturels (Foléré & Gingembre)",
    description: "Jus artisanaux d'hibiscus (Bissap) et gingembre frais pressés maison.",
    price: 1500,
    category: "boissons",
    image: "/images/jus-naturel.jpg",
    isPriceIndicative: true,
  },
  {
    id: "boisson-gazeuse",
    name: "Boissons rafraîchissantes",
    description: "Sélection de sodas et boissons gazeuses servies très fraîches.",
    price: 1000,
    category: "boissons",
    image: "/images/jus-naturel.jpg",
    isPriceIndicative: true,
  },
];

export const FEATURED_ITEMS = MENU_ITEMS.filter((item) => item.featured);

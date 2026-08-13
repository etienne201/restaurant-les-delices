// ────────────────────────────────────────────────────────────────
// Types centralisés — Restaurant Les Délices
// Toute nouvelle donnée (plat, question FAQ, avis...) doit respecter
// ces contrats pour rester compatible avec les composants existants.
// ────────────────────────────────────────────────────────────────

export type MenuCategoryId =
  | "entrees"
  | "plats"
  | "grillades"
  | "desserts"
  | "boissons";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  description?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  nameEn?: string;
  description: string;
  descriptionEn?: string;
  price: number; // en FCFA
  category: MenuCategoryId;
  image: string;
  featured?: boolean;
  /** Contenu provisoire tant que le client n'a pas confirmé le tarif définitif */
  isPriceIndicative?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  questionEn?: string;
  answer: string;
  answerEn?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role?: string;
  roleEn?: string;
  quote: string;
  quoteEn?: string;
  rating: 1 | 2 | 3 | 4 | 5;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  altEn?: string;
  category: "plats" | "salle" | "ambiance" | "cuisine" | "grillades" | "boissons";
}

export interface OpeningHours {
  days: string;
  hours: string;
  isProvisional?: boolean;
}

export interface RestaurantInfo {
  name: string;
  tagline: string;
  shortDescription: string;
  welcomeParagraph: string;
  history: string;
  address: {
    line1: string;
    city: string;
    country: string;
  };
  phone: string;
  whatsapp: string;
  email?: string;
  domain: string;
  openingHours: OpeningHours[];
  social?: {
    facebook?: string;
    instagram?: string;
  };
  coordinates?: {
    lat: number;
    lng: number;
  } | null;
  googleMapsUrl?: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  subject: string;
  message: string;
}

import type { GalleryImage, Testimonial } from "@/types";

/**
 * Témoignages de démonstration — à remplacer par de vrais avis clients
 * dès que le restaurant en aura communiqué.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    author: "Amina T.",
    role: "Cliente régulière",
    roleEn: "Regular Customer",
    quote:
      "Un accueil chaleureux et des plats généreux. Le poulet braisé est devenu mon rendez-vous du week-end.",
    quoteEn:
      "A warm welcome and generous dishes. The wood-grilled chicken has become my favorite weekend treat.",
    rating: 5,
  },
  {
    id: "t2",
    author: "Junior K.",
    quote:
      "Ambiance conviviale, service rapide. La grillade mixte est parfaite pour partager entre amis.",
    quoteEn:
      "Friendly atmosphere and fast service. The mixed grill platter is perfect for sharing with friends.",
    rating: 5,
  },
  {
    id: "t3",
    author: "Carine M.",
    quote: "Le ndolé m'a rappelé la cuisine de ma grand-mère. On sent le soin apporté aux recettes.",
    quoteEn: "The Ndolé reminded me of my grandmother's cooking. You can truly taste the care in every recipe.",
    rating: 4,
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "g1",
    src: "/images/ndole-accompagne.jpg",
    alt: "Ndolé Royal garni aux crevettes géantes et plantains",
    altEn: "Royal Ndolé with jumbo prawns and plantains",
    category: "plats",
  },
  {
    id: "g2",
    src: "/images/about-interior.jpg",
    alt: "Salle élégante et accueillante du Restaurant Les Délices à Douala",
    altEn: "Elegant and welcoming dining room at Restaurant Les Délices in Douala",
    category: "salle",
  },
  {
    id: "g3",
    src: "/images/poulet-braise.jpg",
    alt: "Poulet braisé aux épices artisanales cuit au feu de bois",
    altEn: "Artisanal spiced wood-grilled chicken",
    category: "grillades",
  },
  {
    id: "g4",
    src: "/images/grillade-mixte.jpg",
    alt: "Plateau gourmand de grillades mixtes et accompagnements",
    altEn: "Gourmet mixed grill platter with sides",
    category: "grillades",
  },
  {
    id: "g5",
    src: "/images/poisson-braise.jpg",
    alt: "Poisson braisé de Kribi servi avec concassé de tomates et piment",
    altEn: "Kribi grilled fish served with fresh tomato salsa and chili",
    category: "plats",
  },
  {
    id: "g6",
    src: "/images/jus-naturel.jpg",
    alt: "Jus artisanaux de Foléré (Bissap) et Gingembre faits maison",
    altEn: "Homemade artisanal Foléré (Bissap) and Ginger juices",
    category: "boissons",
  },
];

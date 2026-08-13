export interface TeamMember {
  id: string;
  name: string;
  role: string;
  roleEn?: string;
  bio: string;
  bioEn?: string;
  quote?: string;
  quoteEn?: string;
  image: string;
  specialty?: string;
  specialtyEn?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "pdg",
    name: "Madame Marie-Claire Mbida",
    role: "Fondatrice & Présidente Directrice Générale",
    roleEn: "Founder & Chief Executive Officer",
    bio: "Visionnaire passionnée par le patrimoine culinaire camerounais, elle a créé Restaurant Les Délices pour proposer une expérience gastronomique haut de gamme, sincère et conviviale au cœur de New-Bell, Douala.",
    bioEn: "A visionary passionate about Cameroonian culinary heritage, she created Restaurant Les Délices to offer a premium, authentic, and welcoming dining experience in New-Bell, Douala.",
    quote: "Notre ambition est d'offrir à chaque convive l'excellence des saveurs locales dans un cadre chaleureux et digne d'une grande table.",
    quoteEn: "Our goal is to offer every guest the excellence of local flavors in a warm and elegant atmosphere.",
    image: "/images/team-pdg.jpg",
    specialty: "Direction & Stratégie Culinaire",
    specialtyEn: "Management & Culinary Strategy",
  },
  {
    id: "chef-cuisinier",
    name: "Chef Jean-Paul Tagne",
    role: "Chef Cuisinier Principal (Chef Exécutif)",
    roleEn: "Executive Head Chef",
    bio: "Maître des braises et des mijotés traditionnels (Ndolé Royal, Kondré de banane, Taro à la sauce jaune). Il marie rigueur technique et créativité pour sublimer les meilleurs produits du marché.",
    bioEn: "Master of charcoal grills and traditional stews (Royal Ndolé, Plantain Kondré, Taro in Yellow Soup). He combines culinary precision and creativity to sublimate local ingredients.",
    quote: "Chaque plat est une œuvre collective où la précision des épices rencontre le respect de nos traditions.",
    quoteEn: "Every dish is a masterpiece where precise seasoning meets rich culinary tradition.",
    image: "/images/team-chef.jpg",
    specialty: "Grillades au Feu de Bois & Plats Mijotés",
    specialtyEn: "Wood-Fire Grills & Stewed Dishes",
  },
  {
    id: "sous-chef",
    name: "Chef Sandrine Ngo Nsangou",
    role: "Chef Pâtissière & Mixologie Naturelle",
    roleEn: "Pastry & Natural Drinks Chef",
    bio: "Spécialiste des douceurs sucrées et des infusions artisanales (Foléré, Gingembre-Citron), elle élabore des boissons et des desserts rafraîchissants faits maison chaque matin.",
    bioEn: "Specialist in sweet treats and artisanal infusions (Foléré, Ginger-Lemon), she crafts refreshing homemade juices and desserts every morning.",
    quote: "La fraîcheur des ingrédients naturels est le secret d'une boisson bienfaisante et équilibrée.",
    quoteEn: "The freshness of natural ingredients is the key to healthy, balanced drinks.",
    image: "/images/team-sous-chef.jpg",
    specialty: "Desserts & Jus Naturels Artisanaux",
    specialtyEn: "Artisanal Desserts & Natural Juices",
  },
  {
    id: "maitre-hotel",
    name: "Marc-Aurèle Eboa",
    role: "Responsable de Salle & Maître d'Hôtel",
    roleEn: "Head of Service & Maître d'Hôtel",
    bio: "Garant de l'accueil chaleureux et du professionnalisme en salle. Il orchestre le service avec fluidité pour faire de chaque visite un souvenir d'exception.",
    bioEn: "Ensuring warm hospitality and professional dining room service. He orchestrates service seamlessly to make every visit memorable.",
    quote: "Accueillir nos clients avec élégance, écoute et générosité est l'essence même de notre métier.",
    quoteEn: "Welcoming our guests with elegance, care, and generosity is the heart of our craft.",
    image: "/images/team-maitre-hotel.jpg",
    specialty: "Hospitalité & Service en Salle",
    specialtyEn: "Hospitality & Dining Room Service",
  },
];

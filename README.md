# Restaurant Les Délices — Site vitrine

Site vitrine premium, moderne et responsive pour le **Restaurant Les Délices** (New-Bell, Douala, Cameroun), développé avec Next.js 14 (App Router), TypeScript et Tailwind CSS.

## Stack technique

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (palette générée à partir du logo du restaurant)
- **Framer Motion** — animations légères
- **Lucide React** — icônes
- **React Hook Form + Zod** — validation du formulaire de contact
- **next/image**, **next/font** — optimisation images & polices
- Intégration **WhatsApp** dynamique (wa.me)
- **SEO** natif Next.js + données structurées Schema.org (`Restaurant`, `LocalBusiness`)

## Démarrage rapide

```bash
npm install
cp .env.example .env.local   # puis complétez les variables si besoin
npm run dev
```

Le site est alors accessible sur [http://localhost:3000](http://localhost:3000).

Pour un build de production :

```bash
npm run build
npm run start
```

## Architecture du projet

```
src/
├── app/                  # Pages (App Router)
│   ├── layout.tsx        # Layout racine, polices, SEO global, JSON-LD
│   ├── page.tsx          # Page d'accueil
│   ├── menu/page.tsx      # Page Menu complète
│   ├── about/page.tsx     # Page À propos
│   ├── contact/page.tsx   # Page Contact
│   ├── sitemap.ts         # Sitemap dynamique
│   └── robots.ts          # robots.txt dynamique
│
├── components/
│   ├── layout/            # Navbar, Footer
│   ├── sections/          # Sections de la page d'accueil (Hero, About, Gallery…)
│   ├── ui/                 # Composants UI génériques (Button, Accordion…)
│   ├── menu/                # Composants liés au menu (MenuCard, MenuTabs)
│   ├── contact/              # Formulaire de contact
│   └── common/                # Logo, bouton WhatsApp flottant
│
├── data/                  # ⚠️ CONTENU MODIFIABLE PAR LE CLIENT
│   ├── restaurant.ts      # Coordonnées, horaires, présentation
│   ├── menu.ts             # Plats, catégories, prix
│   ├── faq.ts               # Questions / réponses
│   └── testimonials.ts      # Avis clients + galerie
│
├── lib/                   # Logique métier
│   ├── utils.ts            # Fonctions utilitaires (formatage prix, classNames)
│   ├── whatsapp.ts          # Génération des liens/messages WhatsApp
│   └── seo.ts                # Métadonnées Next.js + JSON-LD
│
└── types/                 # Types TypeScript centralisés
```

## ⚠️ Contenus provisoires à remplacer

Conformément au cahier des charges, plusieurs contenus sont **provisoires** en attendant leur confirmation par le restaurant. Ils sont clairement identifiés dans le code et centralisés pour une modification facile :

| Contenu | Fichier à modifier | Statut |
|---|---|---|
| Photos (hero, galerie, plats) | `src/data/menu.ts`, `src/data/testimonials.ts`, sections | Images de démonstration (Unsplash) |
| Menu & tarifs | `src/data/menu.ts` | Prix indicatifs (`isPriceIndicative`) |
| Horaires | `src/data/restaurant.ts` | Marqués `isProvisional: true` |
| Coordonnées GPS | `src/data/restaurant.ts` (`coordinates`) | Non renseignées (aucune coordonnée inventée) |
| Réseaux sociaux | `src/data/restaurant.ts` (`social`) | À compléter si disponibles |
| Avis clients | `src/data/testimonials.ts` | Contenu de démonstration |

**Pour remplacer une photo par une vraie photo du restaurant :**
1. Déposez l'image dans `public/images/`.
2. Remplacez l'URL Unsplash correspondante par `/images/votre-image.jpg` dans le fichier `data/` concerné.

## Intégration WhatsApp

Le numéro WhatsApp est centralisé dans `.env.local` (`NEXT_PUBLIC_WHATSAPP_NUMBER`) et dans `src/data/restaurant.ts`. Toute la logique de génération des messages passe par `src/lib/whatsapp.ts`, notamment la fonction `createWhatsAppMessage()` utilisée lorsqu'un visiteur clique sur un plat.

## SEO

Les métadonnées (titre, description, Open Graph, Twitter, canonical) sont générées via `buildMetadata()` (`src/lib/seo.ts`) et appliquées à chaque page. Les données structurées Schema.org (`Restaurant`, `PostalAddress`, `OpeningHoursSpecification`) sont injectées dans `layout.tsx` via `getRestaurantJsonLd()`.

## Accessibilité & performance

- Structure HTML sémantique, labels de formulaire, focus visibles
- Contrastes conformes (texte anthracite sur fond clair, texte crème sur fond anthracite)
- Images optimisées via `next/image` avec lazy loading natif
- Composants Server Components par défaut ; `"use client"` uniquement pour les éléments interactifs (Navbar, Accordion, MenuTabs, ContactForm, WhatsAppButton)

## Déploiement

Le projet est compatible avec tout hébergeur supportant Next.js (Vercel recommandé). Pensez à :
1. Renseigner les variables d'environnement de production (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`).
2. Remplacer les contenus provisoires listés ci-dessus.
3. Vérifier le rendu sur les résolutions cibles : 320px, 375px, 390px, 768px, 1024px, 1280px, 1440px.

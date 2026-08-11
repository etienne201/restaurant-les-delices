import type { Metadata } from "next";
import Image from "next/image";
import { ChefHat, Flame, HeartHandshake, Leaf } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { restaurant } from "@/data/restaurant";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "À propos",
  description:
    "Découvrez l'histoire, la philosophie et les valeurs du Restaurant Les Délices, situé à New-Bell, Douala.",
  path: "/about",
});

const values = [
  {
    icon: Flame,
    title: "Passion culinaire",
    text: "Chaque plat est préparé avec attention, dans le respect des saveurs locales.",
  },
  {
    icon: Leaf,
    title: "Produits frais",
    text: "Nous privilégions des ingrédients frais et de qualité, choisis avec soin.",
  },
  {
    icon: HeartHandshake,
    title: "Convivialité",
    text: "Un accueil chaleureux pour que chaque visite soit un moment de partage.",
  },
  {
    icon: ChefHat,
    title: "Savoir-faire",
    text: "Une cuisine généreuse, fidèle aux traditions culinaires camerounaises.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-anthracite-800 pb-20 pt-32 sm:pb-24 sm:pt-36">
        <div aria-hidden="true" className="absolute inset-0 bg-ember-radial opacity-50" />
        <Container className="relative z-10">
          <SectionHeading
            eyebrow="Notre histoire"
            title={`À propos de ${restaurant.name}`}
            description={restaurant.tagline}
            light
          />
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl2 shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80"
                alt="Préparation en cuisine au Restaurant Les Délices"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-6">
              <h2 className="font-display text-2xl font-semibold text-anthracite-800 sm:text-3xl">
                Notre philosophie
              </h2>
              <p className="text-base leading-relaxed text-anthracite-600 sm:text-lg">
                {restaurant.history}
              </p>
              <p className="text-sm leading-relaxed text-anthracite-500 sm:text-base">
                {restaurant.welcomeParagraph}
              </p>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="flex flex-col gap-3 rounded-xl2 border border-anthracite-100 bg-white p-6 text-center shadow-card sm:text-left"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ember-500/10 sm:mx-0">
                  <Icon className="h-6 w-6 text-ember-500" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-semibold text-anthracite-800">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-anthracite-500">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}

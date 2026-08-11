import Image from "next/image";
import { Flame, Leaf, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { restaurant } from "@/data/restaurant";

const highlights = [
  {
    icon: Flame,
    title: "Cuisine généreuse",
    text: "Des plats copieux, préparés avec des ingrédients frais et de saison.",
  },
  {
    icon: Leaf,
    title: "Recettes soignées",
    text: "Un savoir-faire local mis en valeur dans chaque assiette.",
  },
  {
    icon: Users,
    title: "Cadre chaleureux",
    text: "Un espace convivial pensé pour les repas entre proches.",
  },
];

export function About() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl2 shadow-card">
              <Image
                src="/images/about-interior.jpg"
                alt="Cadre élégant et convivial du Restaurant Les Délices à New-Bell, Douala"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden w-52 rounded-xl2 border border-gold-400/20 bg-white p-4 shadow-card sm:block">
              <p className="font-display text-3xl font-bold text-ember-500">100%</p>
              <p className="text-xs font-semibold text-anthracite-800">
                Spécialités Camerounaises
              </p>
              <p className="mt-0.5 text-[11px] text-anthracite-500">
                Ingrédients frais & recettes mijotées maison
              </p>
            </div>
          </div>

          <div className="order-1 flex flex-col gap-6 lg:order-2">
            <SectionHeading
              eyebrow="Bienvenue chez nous"
              title={restaurant.name}
              align="left"
            />
            <p className="text-base leading-relaxed text-anthracite-600 sm:text-lg">
              {restaurant.welcomeParagraph}
            </p>
            <p className="text-sm leading-relaxed text-anthracite-500 sm:text-base">
              {restaurant.history}
            </p>

            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {highlights.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex flex-col gap-2 rounded-2xl border border-anthracite-100 bg-white p-5">
                  <Icon className="h-6 w-6 text-ember-500" aria-hidden="true" />
                  <p className="font-display text-sm font-semibold text-anthracite-800">
                    {title}
                  </p>
                  <p className="text-xs leading-relaxed text-anthracite-500">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

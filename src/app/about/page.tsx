"use client";

import Image from "next/image";
import { ChefHat, Flame, HeartHandshake, Leaf } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TeamSection } from "@/components/sections/TeamSection";
import { CTASection } from "@/components/sections/CTASection";
import { restaurant } from "@/data/restaurant";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslation } from "@/lib/translations";

export default function AboutPage() {
  const { lang } = useLanguage();

  const values = [
    {
      icon: Flame,
      title: getTranslation(lang, "val_culinary_passion_title"),
      text: getTranslation(lang, "val_culinary_passion_desc"),
    },
    {
      icon: Leaf,
      title: getTranslation(lang, "val_fresh_products_title"),
      text: getTranslation(lang, "val_fresh_products_desc"),
    },
    {
      icon: HeartHandshake,
      title: getTranslation(lang, "val_warm_hospitality_title"),
      text: getTranslation(lang, "val_warm_hospitality_desc"),
    },
    {
      icon: ChefHat,
      title: getTranslation(lang, "val_know_how_title"),
      text: getTranslation(lang, "val_know_how_desc"),
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-anthracite-800 pb-20 pt-32 sm:pb-24 sm:pt-36">
        <div aria-hidden="true" className="absolute inset-0 bg-ember-radial opacity-50" />
        <Container className="relative z-10">
          <SectionHeading
            eyebrow={getTranslation(lang, "about_page_eyebrow")}
            title={`${getTranslation(lang, "about_page_title")} ${restaurant.name}`}
            description={getTranslation(lang, "hero_tagline")}
            light
          />
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl2 shadow-card">
              <Image
                src="/images/about-interior.jpg"
                alt="Cadre élégant et convivial du Restaurant Les Délices à Douala"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-6">
              <h2 className="font-display text-2xl font-semibold text-anthracite-800 sm:text-3xl">
                {getTranslation(lang, "philosophy_title")}
              </h2>
              <p className="text-base leading-relaxed text-anthracite-600 sm:text-lg">
                {getTranslation(lang, "about_history")}
              </p>
              <p className="text-sm leading-relaxed text-anthracite-500 sm:text-base">
                {getTranslation(lang, "about_welcome")}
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

      {/* Section Équipe / Staff */}
      <TeamSection />

      <CTASection />
    </>
  );
}

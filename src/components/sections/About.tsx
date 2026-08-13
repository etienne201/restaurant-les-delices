"use client";

import Image from "next/image";
import { Flame, Leaf, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { restaurant } from "@/data/restaurant";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslation } from "@/lib/translations";

export function About() {
  const { lang } = useLanguage();

  const highlights = [
    {
      icon: Flame,
      title: getTranslation(lang, "about_highlight1_title"),
      text: getTranslation(lang, "about_highlight1_desc"),
    },
    {
      icon: Leaf,
      title: getTranslation(lang, "about_highlight2_title"),
      text: getTranslation(lang, "about_highlight2_desc"),
    },
    {
      icon: Users,
      title: getTranslation(lang, "about_highlight3_title"),
      text: getTranslation(lang, "about_highlight3_desc"),
    },
  ];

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
                {getTranslation(lang, "about_badge_spec")}
              </p>
              <p className="mt-0.5 text-[11px] text-anthracite-500">
                {getTranslation(lang, "about_badge_fresh")}
              </p>
            </div>
          </div>

          <div className="order-1 flex flex-col gap-6 lg:order-2">
            <SectionHeading
              eyebrow={getTranslation(lang, "about_eyebrow")}
              title={restaurant.name}
              align="left"
            />
            <p className="text-base leading-relaxed text-anthracite-600 sm:text-lg">
              {getTranslation(lang, "about_welcome")}
            </p>
            <p className="text-sm leading-relaxed text-anthracite-500 sm:text-base">
              {getTranslation(lang, "about_history")}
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

            <div className="mt-4">
              <LinkButton href="/about#equipe" variant="outline">
                {getTranslation(lang, "about_meet_team")}
              </LinkButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

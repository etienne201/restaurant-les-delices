"use client";

import Image from "next/image";
import { ChefHat, MessageCircle, UtensilsCrossed } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { restaurant } from "@/data/restaurant";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslation } from "@/lib/translations";
import { buildWhatsAppUrl, createGeneralWhatsAppMessage } from "@/lib/whatsapp";

export function Hero() {
  const { lang } = useLanguage();

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-anthracite-800 pt-24">
      {/* Image de fond */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Grillades et spécialités camerounaises du Restaurant Les Délices"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-anthracite-900/95 via-anthracite-900/80 to-anthracite-900/40" />
        <div className="absolute inset-0 bg-ember-radial" />
      </div>

      <Container className="relative z-10">
        <div className="max-w-2xl animate-fade-up">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            <ChefHat className="h-3.5 w-3.5" />
            {getTranslation(lang, "hero_badge")}
          </span>

          <h1 className="font-display text-4xl font-bold leading-[1.08] text-cream sm:text-5xl md:text-6xl">
            {restaurant.name}
          </h1>

          <p className="mt-5 font-script text-2xl text-gold-300 sm:text-3xl">
            {getTranslation(lang, "hero_tagline")}
          </p>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-anthracite-100/85 sm:text-lg">
            {getTranslation(lang, "hero_description")}
          </p>

          {/* Badges de spécialités locales */}
          <div className="mt-6 flex flex-wrap gap-2.5 text-xs text-cream/80">
            <span className="rounded-md border border-gold-400/20 bg-anthracite-900/60 px-3 py-1 backdrop-blur-sm">
              {getTranslation(lang, "badge_wood_fire")}
            </span>
            <span className="rounded-md border border-gold-400/20 bg-anthracite-900/60 px-3 py-1 backdrop-blur-sm">
              {getTranslation(lang, "badge_ndole")}
            </span>
            <span className="rounded-md border border-gold-400/20 bg-anthracite-900/60 px-3 py-1 backdrop-blur-sm">
              {getTranslation(lang, "badge_juices")}
            </span>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <LinkButton
              href="/menu"
              size="lg"
              icon={<UtensilsCrossed className="h-5 w-5" />}
            >
              {getTranslation(lang, "btn_discover_menu")}
            </LinkButton>
            <LinkButton
              href={buildWhatsAppUrl(createGeneralWhatsAppMessage())}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="lg"
              icon={<MessageCircle className="h-5 w-5" />}
              className="border-cream/40 text-cream hover:bg-cream hover:text-anthracite-800"
            >
              {getTranslation(lang, "btn_contact")}
            </LinkButton>
          </div>
        </div>
      </Container>

      {/* Arc décoratif inspiré du logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-ember-arc opacity-20 blur-3xl sm:h-96 sm:w-96"
      />
    </section>
  );
}

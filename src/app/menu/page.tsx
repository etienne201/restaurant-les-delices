"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MenuTabs } from "@/components/menu/MenuTabs";
import { CTASection } from "@/components/sections/CTASection";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslation } from "@/lib/translations";

export default function MenuPage() {
  const { lang } = useLanguage();

  return (
    <>
      <section className="bg-anthracite-800 pb-16 pt-32 sm:pb-20 sm:pt-36">
        <Container>
          <SectionHeading
            eyebrow={getTranslation(lang, "menu_eyebrow")}
            title={getTranslation(lang, "menu_title")}
            description={getTranslation(lang, "menu_desc")}
            light
          />
        </Container>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <Container>
          <MenuTabs />
          <p className="mx-auto mt-10 max-w-2xl text-center text-xs italic text-anthracite-400">
            {getTranslation(lang, "menu_disclaimer")}
          </p>
        </Container>
      </section>

      <CTASection />
    </>
  );
}

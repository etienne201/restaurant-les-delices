"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MenuCard } from "@/components/menu/MenuCard";
import { LinkButton } from "@/components/ui/Button";
import { FEATURED_ITEMS } from "@/data/menu";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslation } from "@/lib/translations";
import { ArrowRight } from "lucide-react";

export function Specialties() {
  const { lang } = useLanguage();

  return (
    <section className="bg-gradient-to-b from-white to-ember-50/40 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={getTranslation(lang, "specialties_eyebrow")}
          title={getTranslation(lang, "specialties_title")}
          description={getTranslation(lang, "specialties_desc")}
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_ITEMS.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <LinkButton href="/menu" variant="outline" icon={<ArrowRight className="h-4 w-4" />}>
            {getTranslation(lang, "btn_full_menu")}
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}

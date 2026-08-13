"use client";

import { MessageCircle, UtensilsCrossed } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslation } from "@/lib/translations";
import { buildWhatsAppUrl, createGeneralWhatsAppMessage } from "@/lib/whatsapp";

export function CTASection() {
  const { lang } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-anthracite-800 py-16 sm:py-20">
      <div aria-hidden="true" className="absolute inset-0 bg-ember-radial opacity-60" />
      <Container className="relative z-10">
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-2xl font-display text-2xl font-semibold text-cream sm:text-3xl md:text-4xl">
            {getTranslation(lang, "cta_title")}
          </h2>
          <p className="max-w-xl text-sm text-anthracite-200 sm:text-base">
            {getTranslation(lang, "cta_desc")}
          </p>
          <div className="mt-2 flex flex-col gap-4 sm:flex-row">
            <LinkButton href="/menu" size="lg" icon={<UtensilsCrossed className="h-5 w-5" />}>
              {getTranslation(lang, "btn_view_menu")}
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
              {getTranslation(lang, "contact_whatsapp")}
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  );
}

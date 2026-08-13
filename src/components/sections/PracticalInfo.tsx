"use client";

import { MapPin, Phone, MessageCircle, Clock, Navigation } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { restaurant } from "@/data/restaurant";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslation } from "@/lib/translations";
import { buildWhatsAppUrl, createGeneralWhatsAppMessage } from "@/lib/whatsapp";

const mapQuery = encodeURIComponent(
  `${restaurant.address.line1}, ${restaurant.address.city}, ${restaurant.address.country}`
);

export function PracticalInfo() {
  const { lang } = useLanguage();

  return (
    <section id="localisation" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={getTranslation(lang, "info_eyebrow")}
          title={getTranslation(lang, "info_title")}
          description={getTranslation(lang, "info_desc")}
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Infos */}
          <div className="flex flex-col gap-5">
            <InfoRow icon={MapPin} title={getTranslation(lang, "info_address")}>
              {restaurant.address.line1}, {restaurant.address.city}, {restaurant.address.country}
            </InfoRow>
            <InfoRow icon={Phone} title={getTranslation(lang, "info_phone")}>
              <a href={`tel:${restaurant.phone.replace(/\s/g, "")}`} className="hover:text-ember-500">
                {restaurant.phone}
              </a>
            </InfoRow>
            <InfoRow icon={MessageCircle} title="WhatsApp">
              <a
                href={buildWhatsAppUrl(createGeneralWhatsAppMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ember-500"
              >
                {restaurant.whatsapp}
              </a>
            </InfoRow>
            <InfoRow icon={Clock} title={getTranslation(lang, "info_hours")}>
              <div className="flex flex-col gap-1">
                {restaurant.openingHours.map((oh) => (
                  <span key={oh.days}>
                    {oh.days} · {oh.hours}
                  </span>
                ))}
              </div>
            </InfoRow>

            <div className="mt-3">
              <LinkButton
                href={restaurant.googleMapsUrl || `https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                icon={<Navigation className="h-4 w-4" />}
              >
                {getTranslation(lang, "info_directions")}
              </LinkButton>
            </div>
          </div>

          {/* Carte */}
          <div className="overflow-hidden rounded-xl2 border border-anthracite-100 shadow-card">
            <iframe
              title="Localisation du Restaurant Les Délices"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="h-80 w-full lg:h-full lg:min-h-[380px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof MapPin;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-anthracite-100 bg-cream/60 p-5">
      <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-ember-500/10">
        <Icon className="h-5 w-5 text-ember-500" aria-hidden="true" />
      </div>
      <div>
        <p className="font-display text-sm font-semibold text-anthracite-800">{title}</p>
        <div className="mt-0.5 text-sm text-anthracite-500">{children}</div>
      </div>
    </div>
  );
}

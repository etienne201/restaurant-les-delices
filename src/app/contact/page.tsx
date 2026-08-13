"use client";

import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { restaurant } from "@/data/restaurant";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslation } from "@/lib/translations";
import { buildWhatsAppUrl, createGeneralWhatsAppMessage } from "@/lib/whatsapp";

const mapQuery = encodeURIComponent(
  `${restaurant.address.line1}, ${restaurant.address.city}, ${restaurant.address.country}`
);

export default function ContactPage() {
  const { lang } = useLanguage();

  return (
    <>
      <section className="relative overflow-hidden bg-anthracite-800 pb-20 pt-32 sm:pb-24 sm:pt-36">
        <div aria-hidden="true" className="absolute inset-0 bg-ember-radial opacity-50" />
        <Container className="relative z-10">
          <SectionHeading
            eyebrow={getTranslation(lang, "contact_page_eyebrow")}
            title={getTranslation(lang, "contact_page_title")}
            description={getTranslation(lang, "contact_page_desc")}
            light
          />
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16">
            {/* Formulaire */}
            <div className="lg:col-span-3">
              <div className="rounded-xl2 border border-anthracite-100 bg-white p-6 shadow-card sm:p-8">
                <h2 className="mb-6 font-display text-xl font-semibold text-anthracite-800">
                  {getTranslation(lang, "contact_form_title")}
                </h2>
                <ContactForm />
              </div>
            </div>

            {/* Infos + carte */}
            <div className="flex flex-col gap-6 lg:col-span-2">
              <InfoCard icon={MapPin} title={getTranslation(lang, "info_address")}>
                {restaurant.address.line1}, {restaurant.address.city},{" "}
                {restaurant.address.country}
              </InfoCard>
              <InfoCard icon={Phone} title={getTranslation(lang, "info_phone")}>
                <a href={`tel:${restaurant.phone.replace(/\s/g, "")}`} className="hover:text-ember-500">
                  {restaurant.phone}
                </a>
              </InfoCard>
              <InfoCard icon={MessageCircle} title="WhatsApp">
                <a
                  href={buildWhatsAppUrl(createGeneralWhatsAppMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ember-500"
                >
                  {restaurant.whatsapp}
                </a>
              </InfoCard>
              <InfoCard icon={Clock} title={getTranslation(lang, "info_hours")}>
                {restaurant.openingHours.map((oh) => (
                  <span key={oh.days} className="block">
                    {oh.days} · {oh.hours}
                  </span>
                ))}
              </InfoCard>

              <div className="overflow-hidden rounded-xl2 border border-anthracite-100 shadow-card">
                <iframe
                  title="Localisation du Restaurant Les Délices"
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof MapPin;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 rounded-xl2 border border-anthracite-100 bg-white p-5 shadow-card">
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

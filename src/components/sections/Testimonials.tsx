"use client";

import { Star, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/data/testimonials";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslation } from "@/lib/translations";

export function Testimonials() {
  const { lang } = useLanguage();

  return (
    <section className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={getTranslation(lang, "testimonials_eyebrow")}
          title={getTranslation(lang, "testimonials_title")}
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.id}
              className="flex flex-col gap-4 rounded-xl2 border border-anthracite-100 bg-white p-7 shadow-card"
            >
              <Quote className="h-7 w-7 text-gold-400" aria-hidden="true" />
              <blockquote className="flex-1 text-sm leading-relaxed text-anthracite-600 sm:text-base">
                {lang === "en" ? t.quoteEn || t.quote : t.quote}
              </blockquote>
              <div className="flex items-center gap-1" aria-label={`Note : ${t.rating} sur 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < t.rating ? "fill-gold-400 text-gold-400" : "text-anthracite-100"
                    }`}
                  />
                ))}
              </div>
              <figcaption className="text-sm font-semibold text-anthracite-800">
                {t.author}
                {(t.roleEn || t.role) && (
                  <span className="ml-1.5 font-normal text-anthracite-400">
                    — {lang === "en" ? t.roleEn || t.role : t.role}
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

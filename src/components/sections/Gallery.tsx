"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GALLERY_IMAGES } from "@/data/testimonials";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslation } from "@/lib/translations";

export function Gallery() {
  const { lang } = useLanguage();

  return (
    <section id="galerie" className="scroll-mt-24 bg-anthracite-800 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={getTranslation(lang, "gallery_eyebrow")}
          title={getTranslation(lang, "gallery_title")}
          description={getTranslation(lang, "gallery_desc")}
          light
        />

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {GALLERY_IMAGES.map((img, i) => (
            <div
              key={img.id}
              className={`relative overflow-hidden rounded-xl2 ${
                i === 0 ? "col-span-2 row-span-2 aspect-square sm:aspect-auto" : "aspect-square"
              }`}
            >
              <Image
                src={img.src}
                alt={lang === "en" ? img.altEn || img.alt : img.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-700 hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-anthracite-950/80 via-anthracite-950/20 to-transparent p-3 opacity-0 transition-opacity duration-300 hover:opacity-100">
                <p className="text-xs font-medium text-cream line-clamp-2">
                  {lang === "en" ? img.altEn || img.alt : img.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

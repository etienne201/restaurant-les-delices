"use client";

import Image from "next/image";
import { Quote, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TEAM_MEMBERS } from "@/data/team";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslation } from "@/lib/translations";

export function TeamSection() {
  const { lang } = useLanguage();

  return (
    <section id="equipe" className="scroll-mt-24 bg-gradient-to-b from-white via-ember-50/20 to-cream py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={getTranslation(lang, "team_eyebrow")}
          title={getTranslation(lang, "team_title")}
          description={getTranslation(lang, "team_desc")}
        />

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="group flex flex-col overflow-hidden rounded-xl2 border border-anthracite-100 bg-white shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-card-hover"
            >
              {/* Photo du membre */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-anthracite-800">
                <Image
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-anthracite-950/80 via-anthracite-950/20 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />

                {(member.specialtyEn || member.specialty) && (
                  <span className="absolute bottom-3 left-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-gold-400/30 bg-anthracite-900/80 px-3 py-1 text-[11px] font-semibold text-gold-300 backdrop-blur-md">
                    <Sparkles className="h-3 w-3 shrink-0 text-gold-400" />
                    <span className="truncate">
                      {lang === "en" ? member.specialtyEn || member.specialty : member.specialty}
                    </span>
                  </span>
                )}
              </div>

              {/* Détails et rôle */}
              <div className="flex flex-1 flex-col gap-3 p-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-ember-600">
                    {lang === "en" ? member.roleEn || member.role : member.role}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-anthracite-900">
                    {member.name}
                  </h3>
                </div>

                <p className="flex-1 text-sm leading-relaxed text-anthracite-600">
                  {lang === "en" ? member.bioEn || member.bio : member.bio}
                </p>

                {(member.quoteEn || member.quote) && (
                  <blockquote className="mt-2 flex items-start gap-2 rounded-lg bg-ember-50/60 p-3 text-xs italic leading-relaxed text-anthracite-700 border-l-2 border-ember-400">
                    <Quote className="h-4 w-4 shrink-0 text-ember-500" aria-hidden="true" />
                    <span>«&nbsp;{lang === "en" ? member.quoteEn || member.quote : member.quote}&nbsp;»</span>
                  </blockquote>
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { FAQ_ITEMS } from "@/data/faq";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslation } from "@/lib/translations";

export function FAQ() {
  const { lang } = useLanguage();

  const translatedFaqItems = FAQ_ITEMS.map((item) => ({
    id: item.id,
    question: lang === "en" ? item.questionEn || item.question : item.question,
    answer: lang === "en" ? item.answerEn || item.answer : item.answer,
  }));

  return (
    <section id="faq" className="scroll-mt-24 bg-gradient-to-b from-ember-50/40 to-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={getTranslation(lang, "faq_eyebrow")}
          title={getTranslation(lang, "faq_title")}
          description={getTranslation(lang, "faq_desc")}
        />

        <div className="mx-auto mt-14 max-w-3xl">
          <Accordion items={translatedFaqItems} />
        </div>
      </Container>
    </section>
  );
}

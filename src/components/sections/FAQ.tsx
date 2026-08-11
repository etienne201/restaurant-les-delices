import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { FAQ_ITEMS } from "@/data/faq";

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 bg-gradient-to-b from-ember-50/40 to-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Vous vous demandez"
          title="Questions fréquentes"
          description="Tout ce qu'il faut savoir avant votre visite. Une question qui n'apparaît pas ici ? Écrivez-nous sur WhatsApp."
        />

        <div className="mx-auto mt-14 max-w-3xl">
          <Accordion items={FAQ_ITEMS} />
        </div>
      </Container>
    </section>
  );
}

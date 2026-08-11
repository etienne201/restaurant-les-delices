import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MenuCard } from "@/components/menu/MenuCard";
import { LinkButton } from "@/components/ui/Button";
import { FEATURED_ITEMS } from "@/data/menu";
import { ArrowRight } from "lucide-react";

export function Specialties() {
  return (
    <section className="bg-gradient-to-b from-white to-ember-50/40 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="À ne pas manquer"
          title="Nos spécialités"
          description="Une sélection de plats appréciés par nos habitués — préparés chaque jour avec des produits frais."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_ITEMS.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <LinkButton href="/menu" variant="outline" icon={<ArrowRight className="h-4 w-4" />}>
            Voir le menu complet
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}

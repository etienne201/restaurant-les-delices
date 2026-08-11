import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MenuTabs } from "@/components/menu/MenuTabs";
import { CTASection } from "@/components/sections/CTASection";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Notre Menu",
  description:
    "Découvrez le menu du Restaurant Les Délices à New-Bell, Douala : entrées, plats principaux, grillades, desserts et boissons.",
  path: "/menu",
});

export default function MenuPage() {
  return (
    <>
      <section className="bg-anthracite-800 pb-16 pt-32 sm:pb-20 sm:pt-36">
        <Container>
          <SectionHeading
            eyebrow="La carte"
            title="Notre menu"
            description="Une sélection de plats généreux et savoureux. Cliquez sur un plat pour obtenir plus d'informations ou commander directement via WhatsApp."
            light
          />
        </Container>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <Container>
          <MenuTabs />
          <p className="mx-auto mt-10 max-w-2xl text-center text-xs italic text-anthracite-400">
            Les prix affichés sont indicatifs et seront confirmés par le restaurant avant mise en
            production définitive du site.
          </p>
        </Container>
      </section>

      <CTASection />
    </>
  );
}

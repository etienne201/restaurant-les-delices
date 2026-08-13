"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { formatPrice, cn } from "@/lib/utils";
import { buildWhatsAppUrl, createWhatsAppMessage } from "@/lib/whatsapp";
import { MENU_CATEGORIES } from "@/data/menu";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslation } from "@/lib/translations";
import { Badge } from "@/components/ui/Badge";
import type { MenuItem } from "@/types";

export function MenuCard({ item, className }: { item: MenuItem; className?: string }) {
  const { lang } = useLanguage();
  const categoryLabel = MENU_CATEGORIES.find((c) => c.id === item.category)?.label;
  const whatsappUrl = buildWhatsAppUrl(createWhatsAppMessage(item, categoryLabel));

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl2 border border-anthracite-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover",
        className
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-anthracite-800">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-anthracite-900/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {item.featured && (
          <Badge variant="gold" className="absolute left-3 top-3 shadow-sm backdrop-blur-md">
            ⭐ {lang === "en" ? "Chef's Special" : "Spécialité Phare"}
          </Badge>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold text-anthracite-800">
            {lang === "en" ? item.nameEn || item.name : item.name}
          </h3>
          <span className="whitespace-nowrap font-display text-lg font-bold text-ember-500">
            {formatPrice(item.price)}
          </span>
        </div>
        <p className="flex-1 text-sm leading-relaxed text-anthracite-500">
          {lang === "en" ? item.descriptionEn || item.description : item.description}
        </p>
        {item.isPriceIndicative && (
          <span className="text-xs italic text-anthracite-300">
            {getTranslation(lang, "menu_indicative")}
          </span>
        )}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-ember-200 bg-ember-50 px-4 py-2.5 text-sm font-semibold text-ember-600 transition-colors hover:bg-ember-500 hover:text-white"
          aria-label={`Demander des informations sur ${item.name} via WhatsApp`}
        >
          <MessageCircle className="h-4 w-4" />
          {getTranslation(lang, "order_whatsapp")}
        </a>
      </div>
    </article>
  );
}

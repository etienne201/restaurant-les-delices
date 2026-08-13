"use client";

import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-anthracite-200/80 bg-white/90 p-0.5 shadow-sm backdrop-blur-sm",
        className
      )}
      role="group"
      aria-label="Sélection de la langue / Language selection"
    >
      <button
        type="button"
        onClick={() => setLang("fr")}
        className={cn(
          "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold transition-all duration-200",
          lang === "fr"
            ? "bg-ember-500 text-white shadow-xs"
            : "text-anthracite-600 hover:text-anthracite-900 hover:bg-anthracite-100/50"
        )}
        aria-pressed={lang === "fr"}
        title="Français"
      >
        <span className="text-sm leading-none" role="img" aria-label="Drapeau Français">
          🇫🇷
        </span>
        <span>FR</span>
      </button>

      <button
        type="button"
        onClick={() => setLang("en")}
        className={cn(
          "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold transition-all duration-200",
          lang === "en"
            ? "bg-ember-500 text-white shadow-xs"
            : "text-anthracite-600 hover:text-anthracite-900 hover:bg-anthracite-100/50"
        )}
        aria-pressed={lang === "en"}
        title="English"
      >
        <span className="text-sm leading-none" role="img" aria-label="UK Flag">
          🇬🇧
        </span>
        <span>EN</span>
      </button>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslation } from "@/lib/translations";
import { LinkButton } from "@/components/ui/Button";
import { buildWhatsAppUrl, createGeneralWhatsAppMessage } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { lang } = useLanguage();

  const navLinks = [
    { label: getTranslation(lang, "home"), href: "/" },
    { label: getTranslation(lang, "about"), href: "/about" },
    { label: getTranslation(lang, "menu"), href: "/menu" },
    { label: getTranslation(lang, "gallery"), href: "/#galerie" },
    { label: getTranslation(lang, "faq"), href: "/#faq" },
    { label: getTranslation(lang, "contact"), href: "/contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled || open
          ? "bg-cream/95 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:px-10">
        <Logo size={44} />

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  "relative text-sm font-semibold tracking-wide text-anthracite-700 transition-colors hover:text-ember-500",
                  "after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-0 after:bg-ember-500 after:transition-all after:duration-300 hover:after:w-full"
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher />
          <LinkButton
            href={buildWhatsAppUrl(createGeneralWhatsAppMessage())}
            target="_blank"
            rel="noopener noreferrer"
            size="md"
            icon={<MessageCircle className="h-4 w-4" />}
          >
            {getTranslation(lang, "book_whatsapp")}
          </LinkButton>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-anthracite-800 transition-colors hover:bg-ember-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember-300"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      <div
        className={cn(
          "grid overflow-hidden bg-cream/98 backdrop-blur-md transition-[grid-template-rows] duration-300 ease-out lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-1 px-5 pb-6 pt-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block rounded-xl px-4 py-3 text-base font-semibold text-anthracite-800 transition-colors hover:bg-ember-50 hover:text-ember-600"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <LinkButton
                href={buildWhatsAppUrl(createGeneralWhatsAppMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
                icon={<MessageCircle className="h-4 w-4" />}
              >
                {getTranslation(lang, "book_whatsapp")}
              </LinkButton>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}

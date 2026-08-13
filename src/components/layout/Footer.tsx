"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, Clock, Facebook, Instagram } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { restaurant } from "@/data/restaurant";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslation } from "@/lib/translations";
import { buildWhatsAppUrl, createGeneralWhatsAppMessage } from "@/lib/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();
  const { lang } = useLanguage();

  const navLinks = [
    { label: getTranslation(lang, "home"), href: "/" },
    { label: getTranslation(lang, "about"), href: "/about" },
    { label: getTranslation(lang, "menu"), href: "/menu" },
    { label: getTranslation(lang, "gallery"), href: "/#galerie" },
    { label: getTranslation(lang, "faq"), href: "/#faq" },
    { label: getTranslation(lang, "contact"), href: "/contact" },
  ];

  return (
    <footer className="bg-anthracite-800 text-cream">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Logo + présentation */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo/logo.png"
                alt={`Logo ${restaurant.name}`}
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
              <span className="font-display text-lg font-bold">Les Délices</span>
            </div>
            <p className="text-sm leading-relaxed text-anthracite-200">
              {getTranslation(lang, "footer_tagline")}
            </p>
            {(restaurant.social?.facebook || restaurant.social?.instagram) && (
              <div className="flex gap-3 pt-1">
                {restaurant.social?.facebook && (
                  <a
                    href={restaurant.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-ember-500"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                )}
                {restaurant.social?.instagram && (
                  <a
                    href={restaurant.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-ember-500"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 font-display text-base font-semibold text-gold-300">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-anthracite-200 transition-colors hover:text-ember-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-display text-base font-semibold text-gold-300">
              Contact
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-anthracite-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-ember-400" />
                <span>
                  {restaurant.address.line1}, {restaurant.address.city},{" "}
                  {restaurant.address.country}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 flex-shrink-0 text-ember-400" />
                <a href={`tel:${restaurant.phone.replace(/\s/g, "")}`} className="hover:text-ember-400">
                  {restaurant.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 flex-shrink-0 text-ember-400" />
                <a
                  href={buildWhatsAppUrl(createGeneralWhatsAppMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ember-400"
                >
                  {restaurant.whatsapp}
                </a>
              </li>
            </ul>
          </div>

          {/* Horaires */}
          <div>
            <h3 className="mb-4 font-display text-base font-semibold text-gold-300">
              {getTranslation(lang, "footer_hours")}
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-anthracite-200">
              {restaurant.openingHours.map((oh) => (
                <li key={oh.days} className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-ember-400" />
                  <span>
                    {oh.days} · {oh.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center text-xs text-anthracite-400 sm:flex-row sm:text-left">
          <p>
            © {year} {restaurant.name}. {getTranslation(lang, "footer_rights")}
          </p>
          <p>
            {getTranslation(lang, "contact")}:{" "}
            <Link href="/contact" className="underline-offset-2 hover:text-ember-400 hover:underline">
              {getTranslation(lang, "btn_contact")}
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}

"use client";

import { useState, useMemo } from "react";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/menu";
import { MenuCard } from "@/components/menu/MenuCard";
import { cn } from "@/lib/utils";

export function MenuTabs() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Catégories du menu"
        className="mb-10 flex flex-wrap justify-center gap-2.5"
      >
        <button
          role="tab"
          aria-selected={activeCategory === "all"}
          onClick={() => setActiveCategory("all")}
          className={cn(
            "rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember-300",
            activeCategory === "all"
              ? "bg-ember-500 text-white shadow-card"
              : "bg-white text-anthracite-600 hover:bg-ember-50"
          )}
        >
          Tout le menu
        </button>
        {MENU_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            role="tab"
            aria-selected={activeCategory === cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              "rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember-300",
              activeCategory === cat.id
                ? "bg-ember-500 text-white shadow-card"
                : "bg-white text-anthracite-600 hover:bg-ember-50"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

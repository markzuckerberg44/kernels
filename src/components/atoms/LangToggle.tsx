"use client";

import { useLang } from "@/i18n";
import { Emoji } from "./Emoji";

export function LangToggle() {
  const { lang, toggle } = useLang();

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-1.5 rounded-full border border-card-border bg-card-bg px-3 py-1.5 text-xs font-bold text-coffee-warm transition-all duration-200 hover:border-coffee-medium hover:text-coffee-rich cursor-pointer"
      aria-label={lang === "es" ? "Switch to English" : "Cambiar a Español"}
    >
      <Emoji emoji={lang === "es" ? "🇪🇸" : "🇬🇧"} size={16} />
      {lang === "es" ? "ES" : "EN"}
    </button>
  );
}

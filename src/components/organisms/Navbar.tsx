"use client";

import Image from "next/image";
import { DiscordButton, LangToggle } from "@/components/atoms";
import { useLang, translations } from "@/i18n";

export function Navbar() {
  const { lang } = useLang();
  const t = translations.nav;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-card-border/60 bg-cream/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="/" className="flex items-center gap-2.5 group">
          <Image
            src="/babymonkey.png"
            alt="Kernels"
            width={32}
            height={32}
            className="transition-transform duration-300 group-hover:rotate-12"
          />
          <span className="text-xl font-extrabold tracking-tight text-coffee-rich">
            kernels
          </span>
        </a>

        <div className="hidden items-center gap-6 sm:flex">
          <a
            href="#features"
            className="text-sm font-semibold text-coffee-warm transition-colors duration-200 hover:text-coffee-rich"
          >
            {t.whatWeDo[lang]}
          </a>
          <a
            href="#community"
            className="text-sm font-semibold text-coffee-warm transition-colors duration-200 hover:text-coffee-rich"
          >
            {t.community[lang]}
          </a>
          <LangToggle />
          <DiscordButton variant="primary" size="md" />
        </div>

        <div className="flex items-center gap-3 sm:hidden">
          <LangToggle />
          <DiscordButton variant="primary" size="md" />
        </div>
      </div>
    </nav>
  );
}

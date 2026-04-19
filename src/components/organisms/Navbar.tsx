"use client";

import { useState } from "react";
import Image from "next/image";
import { DiscordButton, LangToggle } from "@/components/atoms";
import { useLang, translations } from "@/i18n";

export function Navbar() {
  const { lang } = useLang();
  const t = translations.nav;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

        {/* Desktop Menu */}
        <div className="hidden items-center gap-6 md:flex">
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

        {/* Mobile Hamburger Button */}
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex items-center justify-center rounded-md p-2 text-coffee-rich hover:bg-card-border/30 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-card-border/60 bg-cream px-6 py-4 flex flex-col gap-4 shadow-lg absolute w-full left-0 animate-fade-in-up">
          <a
            href="#features"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-base font-semibold text-coffee-warm hover:text-coffee-rich"
          >
            {t.whatWeDo[lang]}
          </a>
          <a
            href="#community"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-base font-semibold text-coffee-warm hover:text-coffee-rich"
          >
            {t.community[lang]}
          </a>
          <div className="h-px w-full bg-card-border/40 my-2" />
          <div className="flex flex-col gap-4">
            <div className="self-start">
              <LangToggle />
            </div>
            <DiscordButton variant="primary" size="md" />
          </div>
        </div>
      )}
    </nav>
  );
}

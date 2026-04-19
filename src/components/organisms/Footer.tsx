"use client";

import Image from "next/image";
import { TextWithEmoji } from "@/components/atoms";
import { useLang, translations } from "@/i18n";

export function Footer() {
  const { lang } = useLang();
  const t = translations.footer;

  return (
    <footer className="border-t border-card-border bg-cream-warm">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-8 sm:flex-row sm:justify-between">
        <a href="/" className="flex items-center gap-2">
          <Image
            src="/babymonkey.png"
            alt="Kernels"
            width={24}
            height={24}
          />
          <span className="text-sm font-bold text-coffee-rich">kernels</span>
        </a>

        <p className="text-xs text-coffee-warm/60">
          <TextWithEmoji text={t.credit[lang]} emojiSize={14} />
        </p>

        <a
          href="https://discord.gg/7g2wapxqWK"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-coffee-warm transition-colors duration-200 hover:text-coffee-rich"
        >
          Discord ↗
        </a>
      </div>
    </footer>
  );
}

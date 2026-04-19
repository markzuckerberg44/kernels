"use client";

import Image from "next/image";
import { DiscordButton, TextWithEmoji } from "@/components/atoms";
import { useLang, translations } from "@/i18n";
import { useScrollReveal } from "@/hooks";

export function CtaSection() {
  const { lang } = useLang();
  const t = translations.cta;
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section className="relative bg-cream py-20 md:py-28">
      <div
        ref={ref}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 text-center transition-all duration-700"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(24px)",
        }}
      >
        <div className="animate-float">
          <Image
            src="/babymonkey.png"
            alt="Kernels mascot waving"
            width={140}
            height={140}
            className="drop-shadow-lg"
          />
        </div>

        <h2 className="text-3xl font-extrabold tracking-tight text-coffee-rich sm:text-4xl md:text-5xl">
          {t.title[lang]}{" "}
          <span className="relative inline-block">
            <span className="relative z-10">{t.titleHighlight[lang]}</span>
            <span className="absolute bottom-1 left-0 -z-0 h-3 w-full rounded-sm bg-yellow-pastel/70" />
          </span>
          ?
        </h2>

        <p className="max-w-xl text-lg leading-relaxed text-coffee-warm">
          {t.description[lang]}
        </p>

        <DiscordButton variant="primary" size="lg" />

        <p className="text-sm text-coffee-warm/50">
          <TextWithEmoji text={t.disclaimer[lang]} />
        </p>
      </div>
    </section>
  );
}

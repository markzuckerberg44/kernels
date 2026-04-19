"use client";

import dynamic from "next/dynamic";
import {
  DiscordButton,
  SectionBadge,
  Emoji,
  TextWithEmoji,
} from "@/components/atoms";
import { useLang, translations } from "@/i18n";

const FaultyTerminal = dynamic(
  () => import("@/components/atoms/FaultyTerminal"),
  { ssr: false }
);

export function HeroSection() {
  const { lang } = useLang();
  const t = translations.hero;

  return (
    <section className="relative overflow-hidden bg-cream min-h-[90vh] flex items-center">
      <div className="absolute inset-0 z-0">
        <FaultyTerminal
          scale={1.8}
          gridMul={[2, 1]}
          digitSize={1.4}
          timeScale={0.8}
          pause={false}
          scanlineIntensity={0.6}
          glitchAmount={0.5}
          flickerAmount={0.3}
          noiseAmp={0.8}
          chromaticAberration={0}
          dither={0}
          curvature={0}
          tint="#facc15"
          mouseReact={true}
          mouseStrength={0.4}
          pageLoadAnimation={true}
          brightness={0.15}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-8 px-6 pb-28 pt-20 text-center md:pb-36 md:pt-28">
        <div className="animate-fade-in-up">
          <SectionBadge>
            <TextWithEmoji text={t.badge[lang]} />
          </SectionBadge>
        </div>

        <h1
          className="text-5xl font-extrabold leading-[1.1] tracking-tight text-coffee-rich sm:text-6xl lg:text-7xl animate-fade-in-up"
          style={{ animationDelay: "100ms" }}
        >
          {t.titleLine1[lang]}
          <br />
          <span className="relative inline-block">
            <span className="relative z-10">{t.titleLine2[lang]}</span>
            <span className="absolute bottom-2 left-0 -z-0 h-3.5 w-full rounded-sm bg-yellow-pastel/70 sm:h-4" />
          </span>
        </h1>

        <p
          className="max-w-xl text-lg leading-relaxed text-coffee-warm sm:text-xl animate-fade-in-up"
          style={{ animationDelay: "200ms" }}
        >
          {t.description[lang]}
        </p>

        <div
          className="flex flex-col gap-3 sm:flex-row sm:gap-4 animate-fade-in-up"
          style={{ animationDelay: "300ms" }}
        >
          <DiscordButton variant="primary" size="lg" />
        </div>

        <div
          className="flex items-center gap-3 pt-2 animate-fade-in-up"
          style={{ animationDelay: "400ms" }}
        >
          <div className="flex -space-x-2">
            {["🧑‍💻", "👩‍💻", "🧑‍🎨", "👨‍💻"].map((emoji, i) => (
              <span key={i} className="flex items-center justify-center">
                <Emoji emoji={emoji} size={24} />
              </span>
            ))}
          </div>
          <p className="text-sm font-medium text-coffee-warm">
            {t.socialProof[lang]}
          </p>
        </div>
      </div>
    </section>
  );
}

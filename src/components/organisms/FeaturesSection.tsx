"use client";

import { SectionBadge, TextWithEmoji } from "@/components/atoms";
import { FeatureCard } from "@/components/molecules";
import { useLang, translations } from "@/i18n";
import { useScrollReveal } from "@/hooks";

import { 
  Handshake, 
  Rocket, 
  Users, 
  PartyPopper, 
  Lightbulb, 
  Zap 
} from 'lucide-react';

const iconMapping: Record<string, React.ElementType> = {
  "🤝": Handshake,
  "🚀": Rocket,
  "👋": Users,
  "🎉": PartyPopper,
  "💡": Lightbulb,
  "⚡": Zap,
};

export function FeaturesSection() {
  const { lang } = useLang();
  const t = translations.features;
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="features" className="relative bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div
          ref={ref}
          className="mb-14 flex flex-col items-center gap-4 text-center transition-all duration-700"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <SectionBadge>
            <TextWithEmoji text={t.badge[lang]} />
          </SectionBadge>
          <h2 className="text-3xl font-extrabold tracking-tight text-coffee-rich sm:text-4xl">
            {t.title[lang]}{" "}
            <span className="text-yellow-accent">{t.titleHighlight[lang]}</span>
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-coffee-warm">
            {t.description[lang]}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((feature, i) => {
            const IconComponent = iconMapping[feature.icon] || Handshake;

            return (
              <FeatureCard
                key={feature.title[lang]}
                icon={<IconComponent size={32} color="currentColor" strokeWidth={1.5} />}
                title={feature.title[lang]}
                description={feature.description[lang]}
                index={i}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

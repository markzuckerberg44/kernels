"use client";

import { SectionBadge, Emoji, TextWithEmoji } from "@/components/atoms";
import { useLang, translations } from "@/i18n";
import { useScrollReveal } from "@/hooks";

export function CommunitySection() {
  const { lang } = useLang();
  const t = translations.community;
  const { ref: headerRef, isVisible: headerVisible } =
    useScrollReveal<HTMLDivElement>();

  return (
    <section id="community" className="relative bg-cream-warm py-20 md:py-28">
      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <div
          ref={headerRef}
          className="mb-14 flex flex-col items-center gap-4 text-center transition-all duration-700"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <SectionBadge>
            <TextWithEmoji text={t.badge[lang]} />
          </SectionBadge>
          <h2 className="text-3xl font-extrabold tracking-tight text-coffee-rich sm:text-4xl">
            {t.title[lang]}
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-coffee-warm">
            {t.description[lang]}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {t.testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.name[lang]}
              emoji={testimonial.emoji}
              name={testimonial.name[lang]}
              role={testimonial.role[lang]}
              quote={testimonial.quote[lang]}
            />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-2">
          <div className="flex gap-3">
            {["🌿", "☕", "💻", "🍌", "✨"].map((emoji, i) => (
              <span
                key={emoji}
                className="animate-float"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                <Emoji emoji={emoji} size={32} />
              </span>
            ))}
          </div>
          <p className="text-sm font-semibold text-coffee-warm/60">
            {t.vibesLabel[lang]}
          </p>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  emoji,
  name,
  role,
  quote,
}: {
  emoji: string;
  name: string;
  role: string;
  quote: string;
}) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className="group flex flex-col gap-5 rounded-3xl border border-card-border bg-card-bg p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg hover:shadow-coffee-warm/8"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
      }}
    >
      <p className="text-base leading-relaxed text-coffee-warm italic">
        &ldquo;<TextWithEmoji text={quote} />&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <span className="flex items-center justify-center">
          <Emoji emoji={emoji} size={32} />
        </span>
        <div>
          <p className="font-extrabold text-coffee-rich">{name}</p>
          <p className="text-sm text-coffee-warm/70">{role}</p>
        </div>
      </div>
    </div>
  );
}

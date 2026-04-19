"use client";

import { SectionBadge, TextWithEmoji } from "@/components/atoms";
import { useLang, translations } from "@/i18n";
import { useScrollReveal } from "@/hooks";

export function TeamSection() {
  const { lang } = useLang();
  const t = translations.team;
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="bg-cream px-6 py-24 md:py-32 transition-all duration-700"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
      }}
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <SectionBadge>
            <TextWithEmoji text={t.badge[lang]} />
          </SectionBadge>
          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-coffee-rich sm:text-5xl">
            {t.title[lang]}{" "}
            <span className="text-yellow-pastel">{t.titleHighlight[lang]}</span>
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {t.members.map((member, index) => (
            <TeamCard
              key={member.name}
              name={member.name}
              role={member.role[lang]}
              bio={member.bio[lang]}
              linkedin={member.linkedin}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface TeamCardProps {
  name: string;
  role: string;
  bio: string;
  linkedin: string;
  index: number;
}

function TeamCard({ name, role, bio, linkedin, index }: TeamCardProps) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <a
      href={linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-5 rounded-2xl border border-card-border bg-card-bg p-8 transition-all duration-300 hover:border-yellow-pastel/40 hover:-translate-y-1"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-yellow-pastel/10 text-xl font-extrabold text-yellow-pastel transition-transform duration-300 group-hover:scale-110">
          {initials}
        </div>
        <div>
          <h3 className="text-lg font-extrabold text-coffee-rich">{name}</h3>
          <p className="text-sm font-semibold text-yellow-pastel">{role}</p>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-coffee-warm">{bio}</p>

      <div className="mt-auto flex items-center gap-2 text-xs font-bold text-coffee-medium transition-colors group-hover:text-yellow-pastel">
        <LinkedInIcon />
        LinkedIn
      </div>
    </a>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

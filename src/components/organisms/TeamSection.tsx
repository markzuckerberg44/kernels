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
  const username = name.split(" ")[0].toLowerCase();

  return (
    <a
      href={linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-xl border border-card-border/50 bg-[#0d1117] shadow-xl overflow-hidden transition-all duration-300 hover:border-yellow-pastel/30 hover:-translate-y-1 hover:shadow-yellow-pastel/10 hover:shadow-2xl"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      {/* OS Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#161b22] border-b border-card-border/50">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
          <div className="h-3 w-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
          <div className="h-3 w-3 rounded-full bg-[#27C93F] border border-[#1AAB29]" />
        </div>
        <div className="flex-1 text-center text-[12px] font-mono leading-none text-coffee-warm/70">
          zsh — {username}@kernels
        </div>
        <div className="flex items-center opacity-40 group-hover:opacity-100 group-hover:text-yellow-pastel transition-all">
          <LinkedInIcon size={14} />
        </div>
      </div>

      {/* Terminal Content */}
      <div className="flex flex-col gap-5 p-6 font-mono text-[13px] md:text-sm">
        {/* Command 1: whoami */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-coffee-light">
            <span className="text-[#27C93F] font-bold">➜</span>
            <span className="text-[#3b8eea] font-medium">~</span>
            <span>whoami</span>
          </div>
          <div className="pl-[26px] text-coffee-rich">
            <span className="text-yellow-pastel font-extrabold text-base">{name}</span>
            <span className="text-coffee-warm ml-2 text-xs uppercase tracking-widest font-semibold border border-coffee-warm/30 rounded-md px-1.5 py-0.5 opacity-80">
              {role}
            </span>
          </div>
        </div>

        {/* Command 2: cat bio.txt */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-coffee-light">
            <span className="text-[#27C93F] font-bold">➜</span>
            <span className="text-[#3b8eea] font-medium">~</span>
            <span>cat bio.txt</span>
          </div>
          <div className="pl-[26px] leading-relaxed text-coffee-warm group-hover:text-coffee-light transition-colors duration-300">
            {bio}
          </div>
        </div>

        {/* Idle prompt */}
        <div className="flex items-center gap-2 text-coffee-light mt-2">
          <span className="text-[#27C93F] font-bold">➜</span>
          <span className="text-[#3b8eea] font-medium">~</span>
          <span className="w-2.5 h-4 bg-yellow-pastel/80 animate-pulse mt-0.5 rounded-sm" />
        </div>
      </div>
    </a>
  );
}

function LinkedInIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

"use client";

import { useScrollReveal } from "@/hooks";
import { ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  index?: number;
}

export function FeatureCard({
  icon,
  title,
  description,
  index = 0,
}: FeatureCardProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className="group relative flex flex-col gap-6 overflow-hidden rounded-3xl border border-card-border bg-[#101012] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-yellow-pastel/30 hover:shadow-2xl hover:shadow-yellow-pastel/10"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(24px)",
        transitionDelay: `${index * 80}ms`,
      }}
    >
      {/* Ambient background glow */}
      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-yellow-pastel/0 blur-[60px] transition-all duration-700 group-hover:bg-yellow-pastel/10" />

      {/* Icon */}
      <div className="relative transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 drop-shadow-sm group-hover:drop-shadow-[0_0_8px_rgba(250,204,21,0.3)] text-yellow-pastel">
        {icon}
      </div>

      <div className="relative z-10 flex flex-col gap-3">
        <h3 className="text-xl font-bold tracking-tight text-coffee-rich transition-colors duration-300 group-hover:text-yellow-pastel">
          {title}
        </h3>
        <p className="text-[15px] font-medium leading-relaxed text-coffee-warm transition-colors duration-300 group-hover:text-coffee-dark">
          {description}
        </p>
      </div>
    </div>
  );
}

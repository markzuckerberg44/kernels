"use client";

import { useScrollReveal } from "@/hooks";
import { Emoji } from "@/components/atoms/Emoji";

interface FeatureCardProps {
  icon: string;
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
      className="group relative flex flex-col gap-4 rounded-3xl border border-card-border bg-card-bg p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-coffee-warm/8"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(24px)",
        transitionDelay: `${index * 80}ms`,
      }}
    >
      <div className="transition-transform duration-300 group-hover:scale-110">
        <Emoji emoji={icon} size={36} />
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-extrabold text-coffee-rich">{title}</h3>
        <p className="text-sm leading-relaxed text-coffee-warm/80">
          {description}
        </p>
      </div>
    </div>
  );
}

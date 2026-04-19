interface SectionBadgeProps {
  children: React.ReactNode;
}

export function SectionBadge({ children }: SectionBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-soft px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-yellow-accent">
      {children}
    </span>
  );
}

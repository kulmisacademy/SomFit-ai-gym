"use client";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  center?: boolean;
}

export function SectionHeader({ title, subtitle, badge, center = true }: SectionHeaderProps) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      {badge && (
        <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2 block">
          {badge}
        </span>
      )}
      <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold mb-2">{title}</h2>
      {subtitle && <p className={`text-muted text-sm sm:text-base ${center ? "max-w-lg mx-auto" : "max-w-lg"}`}>{subtitle}</p>}
    </div>
  );
}

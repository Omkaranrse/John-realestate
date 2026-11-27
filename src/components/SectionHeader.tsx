interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeader({
  eyebrow,
  heading,
  description,
  align = "left",
  theme = "light",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const headingColor = theme === "dark" ? "text-ivory" : "text-charcoal";
  const descColor = theme === "dark" ? "text-ivory/75" : "text-muted";

  return (
    <div className={`max-w-2xl ${alignClass}`}>
      <p className="eyebrow mb-3.5">{eyebrow}</p>
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.15] tracking-tight ${headingColor}`}
      >
        {heading}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}

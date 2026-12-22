interface SectionLabelProps {
  children: string;
  tone?: "leaf" | "cream";
  className?: string;
}

export function SectionLabel({
  children,
  tone = "leaf",
  className = "",
}: SectionLabelProps) {
  const colorClass = tone === "cream" ? "text-cream/90" : "text-leaf";
  const dotClass = tone === "cream" ? "bg-mango" : "bg-leaf";

  return (
    <p
      className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] ${colorClass} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-1.5 w-1.5 rounded-full ${dotClass}`}
      />
      <span>{children}</span>
    </p>
  );
}

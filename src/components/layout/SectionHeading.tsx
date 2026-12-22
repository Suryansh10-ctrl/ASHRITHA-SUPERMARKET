import { SectionLabel } from "@/components/ui/SectionLabel";

interface SectionHeadingProps {
  label?: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  tone?: "default" | "cream";
  className?: string;
}

export function SectionHeading({
  label,
  heading,
  description,
  align = "left",
  tone = "default",
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "mx-auto text-center items-center" : "items-start";
  const headingColor = tone === "cream" ? "text-cream" : "text-ink";
  const bodyColor = tone === "cream" ? "text-cream/85" : "text-ink-muted";

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignClass} ${className}`}>
      {label ? (
        <SectionLabel tone={tone === "cream" ? "cream" : "leaf"}>{label}</SectionLabel>
      ) : null}
      <h2 className={`type-h2 ${headingColor}`}>{heading}</h2>
      {description ? (
        <p className={`text-base leading-relaxed sm:text-[1.0625rem] ${bodyColor}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

import Link from "next/link";
import { ArrowRight, MapPin, MessageSquare, BookOpen } from "lucide-react";
import { homeContent } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";

const icons = [MapPin, MessageSquare, BookOpen] as const;

export function CustomerAssistance() {
  const { assistance } = homeContent;

  return (
    <section className="editorial-rule bg-cream py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          label={assistance.label}
          heading={assistance.heading}
          description={assistance.intro}
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {assistance.links.map((item, index) => {
            const Icon = icons[index] ?? MapPin;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-[var(--radius)] border border-ink/12 bg-cream p-6 transition-colors duration-200 hover:border-leaf hover:bg-cream-warm/60"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius)] bg-leaf/10 text-leaf">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="type-h3 mt-5 text-ink">{item.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex min-h-[32px] items-center gap-1.5 text-sm font-semibold text-leaf">
                  <span>{item.cta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

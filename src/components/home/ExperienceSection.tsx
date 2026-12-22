import { ArrowRight } from "lucide-react";
import { homeContent } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export function ExperienceSection() {
  const { experience } = homeContent;

  return (
    <section className="on-leaf bg-leaf py-16 text-cream sm:py-20 lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <SectionLabel tone="cream" className="mb-4">
              {experience.label}
            </SectionLabel>
            <h2 className="type-h2 text-cream">{experience.heading}</h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-cream/85 sm:text-[1.0625rem]">
              {experience.intro}
            </p>
            <div className="mt-8">
              <ButtonLink href={experience.ctaHref} variant="outline-light">
                <span>{experience.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[var(--radius)] border border-cream/20 bg-leaf-deep">
              <div className="aspect-[16/9] w-full">
                <ImageWithFallback
                  src={experience.image}
                  alt={experience.imageAlt}
                  width={1280}
                  height={720}
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-8 grid gap-x-8 gap-y-6 border-t border-cream/20 pt-8 sm:grid-cols-2">
              {experience.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-heading text-lg font-bold text-cream">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-cream/80">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

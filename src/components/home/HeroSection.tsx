import { ArrowRight } from "lucide-react";
import { homeContent } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export function HeroSection() {
  const { hero } = homeContent;

  return (
    <section className="on-leaf relative overflow-hidden bg-leaf text-cream">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <SectionLabel tone="cream" className="mb-5">
              {hero.eyebrow}
            </SectionLabel>
            <h1 className="type-display text-cream">{hero.headline}</h1>
            <p className="type-lead mt-6 max-w-xl text-cream/90">
              {hero.supportingText}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={hero.primaryCta.href} variant="mango">
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={hero.secondaryCta.href} variant="outline-light">
                {hero.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[var(--radius)] border border-cream/20 bg-leaf-deep shadow-[var(--shadow-subtle)]">
              <div className="aspect-[16/10] w-full sm:aspect-[4/3] lg:aspect-[6/5]">
                <ImageWithFallback
                  src={hero.image}
                  alt={hero.imageAlt}
                  width={1280}
                  height={853}
                  priority
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

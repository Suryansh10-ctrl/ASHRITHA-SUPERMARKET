import { ArrowRight } from "lucide-react";
import { homeContent } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export function BrandIntroduction() {
  const { brandIntro } = homeContent;

  return (
    <section className="bg-cream py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[var(--radius)] border border-ink/10 bg-cream-warm">
              <div className="aspect-[4/5] w-full">
                <ImageWithFallback
                  src={brandIntro.image}
                  alt={brandIntro.imageAlt}
                  width={960}
                  height={1200}
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionLabel className="mb-4">{brandIntro.label}</SectionLabel>
            <h2 className="type-h2 max-w-xl text-ink">{brandIntro.heading}</h2>
            <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
              {brandIntro.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8">
              <ButtonLink href={brandIntro.ctaHref} variant="outline">
                <span>{brandIntro.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

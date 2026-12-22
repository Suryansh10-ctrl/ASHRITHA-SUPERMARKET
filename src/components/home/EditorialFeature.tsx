import { homeContent } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export function EditorialFeature() {
  const { editorialFeature } = homeContent;

  return (
    <section className="bg-cream py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              label={editorialFeature.label}
              heading={editorialFeature.heading}
              description={editorialFeature.intro}
            />
          </div>
          <p className="text-sm text-ink-muted lg:col-span-5 lg:text-right">
            Editorial food inspiration — illustrative photography only.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-12">
          {editorialFeature.dishes.map((dish, index) => {
            const isLead = index === 0;
            return (
              <article
                key={dish.id}
                className={`flex flex-col ${
                  isLead
                    ? "md:col-span-12 lg:col-span-6"
                    : "md:col-span-6 lg:col-span-3"
                }`}
              >
                <div className="overflow-hidden rounded-[var(--radius)] border border-ink/10 bg-cream-warm">
                  <div
                    className={`w-full ${
                      isLead
                        ? "aspect-[4/3] md:aspect-[16/9] lg:aspect-[4/3.1]"
                        : "aspect-[4/3] lg:aspect-[4/5]"
                    }`}
                  >
                    <ImageWithFallback
                      src={dish.image}
                      alt={dish.imageAlt}
                      width={isLead ? 960 : 640}
                      height={isLead ? 720 : 800}
                      sizes={
                        isLead
                          ? "(max-width: 1023px) 100vw, 50vw"
                          : "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw"
                      }
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="mt-4 border-t border-ink/12 pt-4">
                  <h3 className="type-h3 text-ink">{dish.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">
                    {dish.note}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

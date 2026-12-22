import { buildPageMetadata } from "@/lib/site";
import { experiencePageContent, homeContent } from "@/data/content";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { CTASection } from "@/components/ui/CTASection";

export const metadata = buildPageMetadata({
  title: "In-Store Experience",
  description:
    "Discover the calm atmosphere, welcoming environment, customer-first approach, and care for freshness inside Ashritha Supermarket.",
  path: "/experience/",
});

export default function ExperiencePage() {
  const { hero, environment, customerFirst, freshness, kitchenNote, cta } =
    experiencePageContent;

  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Experience" }]} />

      <section className="bg-cream py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="max-w-3xl">
            <SectionLabel className="mb-4">{hero.label}</SectionLabel>
            <h1 className="type-h1 text-ink">{hero.headline}</h1>
            <p className="type-lead mt-5 max-w-2xl text-ink-muted">{hero.intro}</p>
          </div>

          <div className="mt-10 overflow-hidden rounded-[var(--radius)] border border-ink/10 bg-cream-warm sm:mt-12">
            <div className="aspect-[16/9] w-full lg:aspect-[21/9]">
              <ImageWithFallback
                src={hero.image}
                alt={hero.imageAlt}
                width={1280}
                height={562}
                priority
                sizes="(max-width: 1279px) 100vw, 1200px"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="editorial-rule bg-cream-warm py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--radius)] border border-ink/10 bg-cream">
                <div className="aspect-[4/3] w-full">
                  <ImageWithFallback
                    src={environment.image}
                    alt={environment.imageAlt}
                    width={1280}
                    height={853}
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <SectionLabel className="mb-4">{environment.label}</SectionLabel>
              <h2 className="type-h2 text-ink">{environment.heading}</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
                {environment.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="editorial-rule bg-cream py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:order-2 lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--radius)] border border-ink/10 bg-cream-warm">
                <div className="aspect-[4/3] w-full">
                  <ImageWithFallback
                    src={customerFirst.image}
                    alt={customerFirst.imageAlt}
                    width={1280}
                    height={960}
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="lg:order-1 lg:col-span-6">
              <SectionLabel className="mb-4">{customerFirst.label}</SectionLabel>
              <h2 className="type-h2 text-ink">{customerFirst.heading}</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
                {customerFirst.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="editorial-rule bg-cream-warm py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--radius)] border border-ink/10 bg-cream">
                <div className="aspect-[16/10] w-full">
                  <ImageWithFallback
                    src={freshness.image}
                    alt={freshness.imageAlt}
                    width={1280}
                    height={853}
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <SectionLabel className="mb-4">{freshness.label}</SectionLabel>
              <h2 className="type-h2 text-ink">{freshness.heading}</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
                {freshness.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="editorial-rule bg-cream py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel className="mb-4">{kitchenNote.label}</SectionLabel>
            <h2 className="type-h2 text-ink">{kitchenNote.heading}</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
              {kitchenNote.body}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {homeContent.editorialFeature.dishes.map((dish) => (
              <article key={dish.id} className="flex flex-col">
                <div className="overflow-hidden rounded-[var(--radius)] border border-ink/10 bg-cream-warm">
                  <div className="aspect-[4/3] w-full">
                    <ImageWithFallback
                      src={dish.image}
                      alt={dish.imageAlt}
                      width={640}
                      height={480}
                      sizes="(max-width: 767px) 100vw, 33vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <h3 className="type-h3 mt-4 text-ink">{dish.title}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-muted">
                  {dish.note}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        label="Plan your visit"
        heading={cta.heading}
        body={cta.body}
        primaryLabel={cta.buttonLabel}
        primaryHref={cta.buttonHref}
      />
    </>
  );
}

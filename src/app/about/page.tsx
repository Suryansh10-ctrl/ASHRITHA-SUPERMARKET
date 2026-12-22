import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/site";
import { aboutPageContent, homeContent } from "@/data/content";
import { departments } from "@/data/departments";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { DepartmentGrid } from "@/components/departments/DepartmentGrid";
import { CTASection } from "@/components/ui/CTASection";

export const metadata = buildPageMetadata({
  title: "About",
  description:
    "Learn about Ashritha Supermarket, part of Ashritha Group — our brand purpose, six core departments, and welcoming neighbourhood experience.",
  path: "/about/",
});

export default function AboutPage() {
  const { hero, story, group, purpose, cta } = aboutPageContent;

  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <section className="bg-cream py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <SectionLabel className="mb-4">{hero.label}</SectionLabel>
              <h1 className="type-h1 text-ink">{hero.headline}</h1>
              <p className="type-lead mt-5 max-w-xl text-ink-muted">{hero.intro}</p>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--radius)] border border-ink/10 bg-cream-warm">
                <div className="aspect-[4/3] w-full">
                  <ImageWithFallback
                    src={hero.image}
                    alt={hero.imageAlt}
                    width={960}
                    height={720}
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

      <section className="editorial-rule bg-cream-warm py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <SectionLabel className="mb-4">{story.label}</SectionLabel>
              <h2 className="type-h2 text-ink">{story.heading}</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
                {story.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 lg:border-l lg:border-ink/12 lg:pl-12">
              <SectionLabel className="mb-4">{group.label}</SectionLabel>
              <h2 className="type-h2 text-ink">{group.heading}</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
                {group.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="editorial-rule bg-cream py-14 sm:py-20">
        <Container>
          <SectionHeading label={purpose.label} heading={purpose.heading} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {purpose.pillars.map((pillar, index) => (
              <div
                key={pillar.title}
                className="border-t-2 border-leaf pt-5"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="type-h3 mt-2 text-ink">{pillar.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="editorial-rule bg-cream-warm py-14 sm:py-20">
        <Container>
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              label="Departments overview"
              heading="Six core sections under one roof."
              description="Explore the everyday categories that shape Ashritha Supermarket."
            />
            <Link
              href="/departments/"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-[0.95rem] font-semibold text-leaf underline-offset-4 hover:underline"
            >
              <span>View all departments</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <DepartmentGrid departments={departments} />
        </Container>
      </section>

      <section className="editorial-rule bg-cream py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <SectionLabel className="mb-4">Customer experience</SectionLabel>
              <h2 className="type-h2 text-ink">{homeContent.experience.heading}</h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {homeContent.experience.intro}
              </p>
              <div className="mt-6">
                <Link
                  href="/experience/"
                  className="inline-flex min-h-[44px] items-center gap-2 text-[0.95rem] font-semibold text-leaf underline-offset-4 hover:underline"
                >
                  <span>Explore the in-store experience</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--radius)] border border-ink/10 bg-cream-warm">
                <div className="aspect-[16/9] w-full">
                  <ImageWithFallback
                    src={homeContent.experience.image}
                    alt={homeContent.experience.imageAlt}
                    width={1280}
                    height={720}
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        label="Connect with us"
        heading={cta.heading}
        body={cta.body}
        primaryLabel={cta.primaryLabel}
        primaryHref={cta.primaryHref}
        secondaryLabel={cta.secondaryLabel}
        secondaryHref={cta.secondaryHref}
      />
    </>
  );
}

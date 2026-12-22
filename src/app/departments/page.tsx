import { buildPageMetadata } from "@/lib/site";
import { departments } from "@/data/departments";
import { departmentsPageContent } from "@/data/content";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { DepartmentFeature } from "@/components/departments/DepartmentFeature";
import { CTASection } from "@/components/ui/CTASection";

export const metadata = buildPageMetadata({
  title: "Departments",
  description:
    "Explore the six everyday departments at Ashritha Supermarket: Produce, Rice and Pulses, Dairy, Cooking Essentials, Snacks, and Home Care.",
  path: "/departments/",
});

export default function DepartmentsPage() {
  const { hero, cta } = departmentsPageContent;

  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Departments" }]} />

      <section className="bg-cream py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <SectionLabel className="mb-4">{hero.label}</SectionLabel>
              <h1 className="type-h1 text-ink">{hero.headline}</h1>
              <p className="type-lead mt-5 max-w-xl text-ink-muted">{hero.intro}</p>

              <nav aria-label="Jump to department" className="mt-8">
                <ul className="grid max-w-lg grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {departments.map((dept) => (
                    <li key={dept.id}>
                      <a
                        href={`#${dept.id}`}
                        className="flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius)] border border-ink/18 bg-cream-warm/60 px-3 text-center text-sm font-medium text-ink transition-colors hover:border-leaf hover:bg-leaf hover:text-cream"
                      >
                        {dept.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--radius)] border border-ink/10 bg-cream-warm">
                <div className="aspect-[16/10] w-full sm:aspect-[3/2]">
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

      {departments.map((department, index) => (
        <DepartmentFeature
          key={department.id}
          department={department}
          index={index}
        />
      ))}

      <CTASection
        label="Visit a store"
        heading={cta.heading}
        body={cta.body}
        primaryLabel={cta.buttonLabel}
        primaryHref={cta.buttonHref}
      />
    </>
  );
}

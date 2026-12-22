import type { Department } from "@/data/departments";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

interface DepartmentFeatureProps {
  department: Department;
  index: number;
}

export function DepartmentFeature({ department, index }: DepartmentFeatureProps) {
  const isWarmBg = index % 2 === 1;
  const sectionBg = isWarmBg ? "bg-cream-warm" : "bg-cream";
  const numberLabel = String(index + 1).padStart(2, "0");

  if (department.layoutVariant === "band") {
    return (
      <section
        id={department.id}
        className={`editorial-rule scroll-mt-24 py-14 sm:py-20 ${sectionBg}`}
      >
        <Container>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <SectionLabel className="mb-3">{`${numberLabel} · ${department.shortLabel}`}</SectionLabel>
              <h2 className="type-h2 text-ink">{department.title}</h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
                {department.description}
              </p>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-muted">
                {department.secondaryNote}
              </p>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-[var(--radius)] border border-ink/10 bg-cream-warm sm:mt-10">
            <div className="aspect-[16/9] w-full lg:aspect-[21/9]">
              <ImageWithFallback
                src={department.image}
                alt={department.imageAlt}
                width={1280}
                height={720}
                sizes="(max-width: 1279px) 100vw, 1200px"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>
    );
  }

  const imageFirst = department.layoutVariant === "split-left";

  return (
    <section
      id={department.id}
      className={`editorial-rule scroll-mt-24 py-14 sm:py-20 lg:py-24 ${sectionBg}`}
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div
            className={`lg:col-span-7 ${imageFirst ? "lg:order-1" : "lg:order-2"}`}
          >
            <div className="overflow-hidden rounded-[var(--radius)] border border-ink/10 bg-cream-warm">
              <div className="aspect-[4/3] w-full sm:aspect-[16/10]">
                <ImageWithFallback
                  src={department.image}
                  alt={department.imageAlt}
                  width={1280}
                  height={853}
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div
            className={`lg:col-span-5 ${imageFirst ? "lg:order-2" : "lg:order-1"}`}
          >
            <SectionLabel className="mb-4">{`${numberLabel} · ${department.shortLabel}`}</SectionLabel>
            <h2 className="type-h2 text-ink">{department.title}</h2>
            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
              {department.description}
            </p>
            <p className="mt-4 border-t border-ink/12 pt-4 text-[0.95rem] leading-relaxed text-ink-muted">
              {department.secondaryNote}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

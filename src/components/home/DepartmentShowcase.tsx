import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { departments } from "@/data/departments";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

const gridSpans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-8",
  "lg:col-span-6",
  "lg:col-span-6",
] as const;

const aspectClasses = [
  "aspect-[16/10]",
  "aspect-[4/3] lg:aspect-[5/4]",
  "aspect-[4/3] lg:aspect-[4/4]",
  "aspect-[16/10] lg:aspect-[16/8.5]",
  "aspect-[16/10]",
  "aspect-[16/10]",
] as const;

export function DepartmentShowcase() {
  return (
    <section className="editorial-rule bg-cream-warm py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            label="Departments"
            heading="Six everyday aisles, thoughtfully arranged."
            description="From crisp daily produce to familiar pantry staples and household upkeep, explore what each department holds."
          />
          <Link
            href="/departments/"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-[0.95rem] font-semibold text-leaf underline-offset-4 hover:underline"
          >
            <span>Explore all departments</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-7">
          {departments.map((dept, index) => (
            <article
              key={dept.id}
              className={`group flex flex-col overflow-hidden rounded-[var(--radius)] border border-ink/12 bg-cream transition-colors duration-200 hover:border-leaf/45 ${gridSpans[index] ?? "lg:col-span-6"}`}
            >
              <Link
                href={`/departments/#${dept.id}`}
                className="flex h-full flex-col focus-visible:outline-offset-[-2px]"
              >
                <div className={`w-full overflow-hidden bg-cream-warm ${aspectClasses[index] ?? "aspect-[16/10]"}`}>
                  <ImageWithFallback
                    src={dept.image}
                    alt={dept.imageAlt}
                    width={1280}
                    height={853}
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 55vw"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                      {dept.shortLabel}
                    </p>
                    <h3 className="type-h3 mt-1.5 text-ink">{dept.title}</h3>
                    <p className="mt-2 max-w-lg text-[0.9625rem] leading-relaxed text-ink-muted">
                      {dept.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf">
                    <span>Explore {dept.title}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

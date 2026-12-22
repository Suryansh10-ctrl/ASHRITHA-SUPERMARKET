import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Department } from "@/data/departments";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

interface DepartmentCardProps {
  department: Department;
}

export function DepartmentCard({ department }: DepartmentCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[var(--radius)] border border-ink/12 bg-cream transition-colors duration-200 hover:border-leaf/45">
      <Link href={`/departments/#${department.id}`} className="flex h-full flex-col">
        <div className="aspect-[16/10] w-full overflow-hidden bg-cream-warm">
          <ImageWithFallback
            src={department.image}
            alt={department.imageAlt}
            width={960}
            height={600}
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </div>
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
              {department.shortLabel}
            </p>
            <h3 className="type-h3 mt-1.5 text-ink">{department.title}</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">
              {department.summary}
            </p>
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf">
            <span>View section</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}

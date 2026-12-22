import Link from "next/link";
import { footerNavItems } from "@/data/navigation";
import { departments } from "@/data/departments";
import { Container } from "@/components/ui/Container";
import { BrandMark } from "@/components/layout/BrandMark";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="on-leaf border-t border-cream/15 bg-leaf text-cream">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-cream transition-opacity hover:opacity-90"
            >
              <BrandMark className="h-9 w-9 shrink-0" />
              <span className="flex flex-col leading-none">
                <span className="font-heading text-xl font-extrabold tracking-[-0.02em]">
                  Ashritha Supermarket
                </span>
                <span className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-cream/80">
                  Part of Ashritha Group
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-cream/80">
              Welcoming neighbourhood stores built around fresh everyday essentials,
              calm aisles, and warm local service.
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-cream/70">
              Informational brand website. Store listings shown are sample demo
              entries pending verified branch details.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-cream/80">
              Explore
            </h2>
            <ul className="mt-4 flex flex-col gap-1">
              {footerNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[38px] items-center text-[0.95rem] text-cream/90 underline-offset-4 transition-colors hover:text-cream hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-cream/80">
              Departments
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-1 sm:grid-cols-2 md:grid-cols-1">
              {departments.map((dept) => (
                <li key={dept.id}>
                  <Link
                    href={`/departments/#${dept.id}`}
                    className="inline-flex min-h-[38px] items-center text-[0.95rem] text-cream/90 underline-offset-4 transition-colors hover:text-cream hover:underline"
                  >
                    {dept.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/15 pt-6 text-sm text-cream/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} Ashritha Supermarket. Part of Ashritha Group.
          </p>
          <p className="text-xs text-cream/70">
            Photographs are illustrative stock imagery.
          </p>
        </div>
      </Container>
    </footer>
  );
}

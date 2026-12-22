import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { stores } from "@/data/stores";
import { homeContent } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { StoreCard } from "@/components/stores/StoreCard";

export function FeaturedStores() {
  const { featuredStores } = homeContent;

  return (
    <section className="editorial-rule bg-cream-warm py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            label={featuredStores.label}
            heading={featuredStores.heading}
            description={featuredStores.intro}
          />
          <Link
            href={featuredStores.viewAllHref}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-[0.95rem] font-semibold text-leaf underline-offset-4 hover:underline"
          >
            <span>{featuredStores.viewAllLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {stores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      </Container>
    </section>
  );
}

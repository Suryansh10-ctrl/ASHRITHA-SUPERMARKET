import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { buildPageMetadata } from "@/lib/site";
import { stores } from "@/data/stores";
import { storesPageContent } from "@/data/content";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { StoreDirectory } from "@/components/stores/StoreDirectory";

export const metadata = buildPageMetadata({
  title: "Find a Store",
  description:
    "Browse the Ashritha Supermarket store directory. Search and filter sample store listings by name or area.",
  path: "/stores/",
});

export default function StoresPage() {
  const { hero, disclaimer, contactPrompt } = storesPageContent;

  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Stores" }]} />

      <section className="bg-cream py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <SectionLabel className="mb-4">{hero.label}</SectionLabel>
              <h1 className="type-h1 text-ink">{hero.headline}</h1>
              <p className="type-lead mt-5 max-w-xl text-ink-muted">{hero.intro}</p>

              <div className="mt-6 flex items-start gap-3 rounded-[var(--radius)] border border-ink/15 bg-cream-warm/80 p-4 text-sm leading-relaxed text-ink">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                <p>{disclaimer}</p>
              </div>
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

      <section className="editorial-rule bg-cream py-12 sm:py-16 lg:py-20">
        <Container>
          <StoreDirectory stores={stores} />
        </Container>
      </section>

      <section className="editorial-rule bg-cream-warm py-14 sm:py-16">
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="type-h3 text-ink">{contactPrompt.heading}</h2>
              <p className="mt-1.5 text-[0.95rem] text-ink-muted">
                {contactPrompt.body}
              </p>
            </div>
            <Link
              href={contactPrompt.linkHref}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-[var(--radius)] border border-leaf px-5 py-2.5 text-[0.95rem] font-semibold text-leaf transition-colors hover:bg-leaf hover:text-cream"
            >
              <span>{contactPrompt.linkLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = buildPageMetadata({
  title: "Page Not Found",
  description: "The requested page could not be found on Ashritha Supermarket.",
  path: "/404/",
});

export default function NotFound() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <Container size="narrow" className="text-center">
        <SectionLabel className="justify-center">Error 404</SectionLabel>
        <h1 className="type-h1 mt-4 text-ink">We couldn&rsquo;t find that page.</h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg">
          The address you visited may have moved or no longer exists. Head back to the
          homepage or browse the store directory.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/" variant="primary">
            <span>Return Home</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/stores/" variant="outline">
            Find a Store
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

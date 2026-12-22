import { buildPageMetadata } from "@/lib/site";
import { privacyPageContent } from "@/data/content";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Draft privacy policy for the Ashritha Supermarket informational static website.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  const { statusBadge, headline, intro, sections } = privacyPageContent;

  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Privacy" }]} />

      <section className="bg-cream py-12 sm:py-16 lg:py-24">
        <Container size="narrow">
          <div className="flex flex-wrap items-center gap-3">
            <SectionLabel>Legal notice</SectionLabel>
            <span className="inline-flex items-center rounded bg-mango px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-ink">
              {statusBadge}
            </span>
          </div>

          <h1 className="type-h1 mt-4 text-ink">{headline}</h1>
          <p className="type-lead mt-5 text-ink-muted">{intro}</p>

          <div className="mt-10 divide-y divide-ink/12 border-y border-ink/12">
            {sections.map((section) => (
              <div key={section.title} className="py-7">
                <h2 className="type-h3 text-ink">{section.title}</h2>
                <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

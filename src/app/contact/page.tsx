import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { buildPageMetadata } from "@/lib/site";
import { contactPageContent } from "@/data/content";
import {
  verifiedContactDetails,
  hasVerifiedContactDetails,
} from "@/data/stores";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CTASection } from "@/components/ui/CTASection";

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "General assistance and help topics for planning an in-store visit to Ashritha Supermarket.",
  path: "/contact/",
});

export default function ContactPage() {
  const { hero, helpTopics, directoryCta } = contactPageContent;
  const showVerifiedDetails = hasVerifiedContactDetails(verifiedContactDetails);

  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

      <section className="bg-cream py-12 sm:py-16 lg:py-20">
        <Container size="narrow">
          <SectionLabel className="mb-4">{hero.label}</SectionLabel>
          <h1 className="type-h1 text-ink">{hero.headline}</h1>
          <p className="type-lead mt-5 text-ink-muted">{hero.intro}</p>
        </Container>
      </section>

      {showVerifiedDetails ? (
        <section className="editorial-rule bg-cream-warm py-12 sm:py-16">
          <Container size="narrow">
            <h2 className="type-h2 text-ink">Verified contact details</h2>
            <dl className="mt-6 grid gap-5 sm:grid-cols-2">
              {verifiedContactDetails.email ? (
                <div className="rounded-[var(--radius)] border border-ink/12 bg-cream p-5">
                  <dt className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email</span>
                  </dt>
                  <dd className="mt-2 text-base text-ink">
                    <a
                      href={`mailto:${verifiedContactDetails.email}`}
                      className="underline-offset-4 hover:underline"
                    >
                      {verifiedContactDetails.email}
                    </a>
                  </dd>
                </div>
              ) : null}
              {verifiedContactDetails.phone ? (
                <div className="rounded-[var(--radius)] border border-ink/12 bg-cream p-5">
                  <dt className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Phone</span>
                  </dt>
                  <dd className="mt-2 text-base text-ink">
                    <a
                      href={`tel:${verifiedContactDetails.phone}`}
                      className="underline-offset-4 hover:underline"
                    >
                      {verifiedContactDetails.phone}
                    </a>
                  </dd>
                </div>
              ) : null}
              {verifiedContactDetails.address ? (
                <div className="rounded-[var(--radius)] border border-ink/12 bg-cream p-5">
                  <dt className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Address</span>
                  </dt>
                  <dd className="mt-2 text-base text-ink">
                    {verifiedContactDetails.address}
                  </dd>
                </div>
              ) : null}
              {verifiedContactDetails.hours ? (
                <div className="rounded-[var(--radius)] border border-ink/12 bg-cream p-5">
                  <dt className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>Hours</span>
                  </dt>
                  <dd className="mt-2 text-base text-ink">
                    {verifiedContactDetails.hours}
                  </dd>
                </div>
              ) : null}
            </dl>
          </Container>
        </section>
      ) : null}

      <section className="editorial-rule bg-cream-warm py-14 sm:py-20">
        <Container size="narrow">
          <SectionLabel className="mb-3">General assistance</SectionLabel>
          <h2 className="type-h2 text-ink">Help topics for in-store visits</h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {helpTopics.map((topic, index) => (
              <div
                key={topic.title}
                className="rounded-[var(--radius)] border border-ink/12 bg-cream p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="type-h3 mt-2 text-ink">{topic.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">
                  {topic.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        label="Store directory"
        heading={directoryCta.heading}
        body={directoryCta.body}
        primaryLabel={directoryCta.buttonLabel}
        primaryHref={directoryCta.buttonHref}
      />
    </>
  );
}

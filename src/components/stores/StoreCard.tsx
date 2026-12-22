import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import type { Store } from "@/data/stores";

interface StoreCardProps {
  store: Store;
}

export function StoreCard({ store }: StoreCardProps) {
  const hasAnyVerifiedField = Boolean(
    store.address || store.phone || store.hours || store.mapLink
  );

  return (
    <article className="flex h-full flex-col justify-between rounded-[var(--radius)] border border-ink/14 bg-cream p-6 transition-colors duration-200 hover:border-leaf/50 sm:p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded bg-mango px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.08em] text-ink">
            {store.badgeLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-leaf">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>{store.area}</span>
          </span>
        </div>

        <h3 className="type-h3 mt-4 text-ink">{store.name}</h3>
        <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-muted">
          {store.summary}
        </p>

        {hasAnyVerifiedField ? (
          <dl className="mt-5 space-y-2.5 border-t border-ink/12 pt-4 text-sm text-ink">
            {store.address ? (
              <div className="flex items-start gap-2.5">
                <dt className="sr-only">Address</dt>
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                <dd>{store.address}</dd>
              </div>
            ) : null}
            {store.phone ? (
              <div className="flex items-start gap-2.5">
                <dt className="sr-only">Phone</dt>
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                <dd>{store.phone}</dd>
              </div>
            ) : null}
            {store.hours ? (
              <div className="flex items-start gap-2.5">
                <dt className="sr-only">Opening hours</dt>
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                <dd>{store.hours}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}
      </div>

      {store.mapLink ? (
        <div className="mt-6">
          <a
            href={store.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-leaf underline-offset-4 hover:underline"
          >
            <span>Open map</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      ) : null}
    </article>
  );
}

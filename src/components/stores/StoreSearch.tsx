"use client";

import { Search, X } from "lucide-react";

interface StoreSearchProps {
  value: string;
  onChange: (value: string) => void;
  id?: string;
}

export function StoreSearch({
  value,
  onChange,
  id = "store-search",
}: StoreSearchProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        Search by store name or area
      </label>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-leaf"
          aria-hidden="true"
        />
        <input
          id={id}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g. Demo Market A or Sample Area 1"
          autoComplete="off"
          className="min-h-[46px] w-full rounded-[var(--radius)] border border-ink/25 bg-cream py-2.5 pl-10 pr-11 text-[0.95rem] text-ink placeholder:text-ink-muted/75 transition-colors focus:border-leaf focus:outline-2 focus:outline-offset-0 focus:outline-leaf"
        />
        {value ? (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear search text"
            className="absolute right-1 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded text-ink-muted transition-colors hover:bg-cream-warm hover:text-ink cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </div>
  );
}

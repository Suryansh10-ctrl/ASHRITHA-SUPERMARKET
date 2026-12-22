"use client";

import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface EmptySearchStateProps {
  query: string;
  area: string;
  onReset: () => void;
}

export function EmptySearchState({
  query,
  area,
  onReset,
}: EmptySearchStateProps) {
  const details: string[] = [];
  if (query.trim()) {
    details.push(`"${query.trim()}"`);
  }
  if (area && area !== "all") {
    details.push(`area "${area}"`);
  }

  return (
    <div className="rounded-[var(--radius)] border border-ink/15 bg-cream-warm/60 px-6 py-12 text-center sm:px-10">
      <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius)] bg-tomato/10 text-tomato">
        <SearchX className="h-6 w-6" aria-hidden="true" />
      </div>
      <h2 className="type-h3 mt-4 text-ink">No matching stores found</h2>
      <p className="mx-auto mt-2 max-w-md text-[0.95rem] leading-relaxed text-ink-muted">
        {details.length > 0
          ? `No sample store entries matched ${details.join(" in ")}. Try adjusting your search or clearing both filters.`
          : "No sample store entries matched your current selection."}
      </p>
      <div className="mt-6">
        <Button variant="primary" onClick={onReset}>
          Reset search and filter
        </Button>
      </div>
    </div>
  );
}

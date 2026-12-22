"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { Store } from "@/data/stores";
import { filterStores, getUniqueAreas } from "@/lib/stores";
import { StoreSearch } from "@/components/stores/StoreSearch";
import { StoreFilter } from "@/components/stores/StoreFilter";
import { StoreCard } from "@/components/stores/StoreCard";
import { EmptySearchState } from "@/components/stores/EmptySearchState";
import { Button } from "@/components/ui/Button";

interface StoreDirectoryProps {
  stores: readonly Store[];
}

export function StoreDirectory({ stores }: StoreDirectoryProps) {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("all");

  const areas = useMemo(() => getUniqueAreas(stores), [stores]);
  const filtered = useMemo(
    () => filterStores(stores, { query, area }),
    [stores, query, area]
  );

  const hasActiveFilter = query.trim() !== "" || area !== "all";

  const handleReset = () => {
    setQuery("");
    setArea("all");
  };

  const countLabel =
    filtered.length === 1
      ? "Showing 1 store"
      : `Showing ${filtered.length} stores`;

  return (
    <div className="space-y-8">
      <div className="rounded-[var(--radius)] border border-ink/14 bg-cream-warm/70 p-5 sm:p-6">
        <div className="grid gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <StoreSearch value={query} onChange={setQuery} />
          </div>
          <div className="md:col-span-4">
            <StoreFilter areas={areas} value={area} onChange={setArea} />
          </div>
          <div className="md:col-span-2">
            <Button
              variant="outline"
              onClick={handleReset}
              disabled={!hasActiveFilter}
              className="w-full disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-transparent disabled:hover:text-leaf"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Clear</span>
            </Button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-ink/12 pt-3.5 text-sm">
          <p role="status" aria-live="polite" className="font-medium text-ink">
            {countLabel}
          </p>
          {hasActiveFilter ? (
            <p className="text-ink-muted">
              Filtered from {stores.length} total entries
            </p>
          ) : (
            <p className="text-ink-muted">All sample entries displayed</p>
          )}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      ) : (
        <EmptySearchState query={query} area={area} onReset={handleReset} />
      )}
    </div>
  );
}

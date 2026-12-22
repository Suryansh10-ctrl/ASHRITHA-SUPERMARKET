import type { Store } from "@/data/stores";

export function normalizeQuery(input: string): string {
  return input.trim().replace(/\s+/g, " ").toLowerCase();
}

export function getUniqueAreas(stores: readonly Store[]): string[] {
  const seen = new Set<string>();
  const areas: string[] = [];
  for (const store of stores) {
    if (!seen.has(store.area)) {
      seen.add(store.area);
      areas.push(store.area);
    }
  }
  return areas;
}

export interface StoreFilterCriteria {
  query: string;
  area: string;
}

export function filterStores(
  stores: readonly Store[],
  { query, area }: StoreFilterCriteria
): Store[] {
  const normalizedQuery = normalizeQuery(query);
  const hasAreaFilter = area !== "" && area !== "all";

  return stores.filter((store) => {
    const matchesArea = !hasAreaFilter || store.area === area;
    if (!matchesArea) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = normalizeQuery(`${store.name} ${store.area}`);
    return haystack.includes(normalizedQuery);
  });
}

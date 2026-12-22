import { describe, expect, it } from "vitest";
import { stores } from "@/data/stores";
import { filterStores, getUniqueAreas, normalizeQuery } from "@/lib/stores";

describe("store filtering", () => {
  it("normalizes whitespace and case", () => {
    expect(normalizeQuery("  Demo   Market   A  ")).toBe("demo market a");
    expect(normalizeQuery("   ")).toBe("");
  });

  it("extracts unique areas in data order", () => {
    expect(getUniqueAreas(stores)).toEqual(["Sample Area 1", "Sample Area 2"]);
  });

  it("returns all stores when query is empty and area is all", () => {
    const result = filterStores(stores, { query: "", area: "all" });
    expect(result).toHaveLength(2);
  });

  it("matches by store name case-insensitively and ignores extra spaces", () => {
    const result = filterStores(stores, { query: "  DEMO   market   a ", area: "all" });
    expect(result.map((s) => s.id)).toEqual(["demo-market-a"]);
  });

  it("matches by area name case-insensitively", () => {
    const result = filterStores(stores, { query: "sample   area  2", area: "all" });
    expect(result.map((s) => s.id)).toEqual(["demo-market-b"]);
  });

  it("filters by selected area", () => {
    const result = filterStores(stores, { query: "", area: "Sample Area 1" });
    expect(result.map((s) => s.id)).toEqual(["demo-market-a"]);
  });

  it("combines search and area filter so both must match", () => {
    const matching = filterStores(stores, {
      query: "market b",
      area: "Sample Area 2",
    });
    expect(matching.map((s) => s.id)).toEqual(["demo-market-b"]);

    const conflicting = filterStores(stores, {
      query: "market a",
      area: "Sample Area 2",
    });
    expect(conflicting).toEqual([]);
  });

  it("returns an empty array when nothing matches", () => {
    const result = filterStores(stores, { query: "nonexistent", area: "all" });
    expect(result).toEqual([]);
  });

  it("restores all stores when criteria are reset", () => {
    const filtered = filterStores(stores, { query: "alpha", area: "Sample Area 1" });
    expect(filtered).toEqual([]);

    const reset = filterStores(stores, { query: "", area: "all" });
    expect(reset).toHaveLength(stores.length);
  });
});

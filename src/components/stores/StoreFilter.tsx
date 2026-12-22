"use client";

import { ChevronDown } from "lucide-react";

interface StoreFilterProps {
  areas: readonly string[];
  value: string;
  onChange: (value: string) => void;
  id?: string;
}

export function StoreFilter({
  areas,
  value,
  onChange,
  id = "store-area-filter",
}: StoreFilterProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        Filter by area
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-h-[46px] w-full appearance-none rounded-[var(--radius)] border border-ink/25 bg-cream py-2.5 pl-3.5 pr-10 text-[0.95rem] text-ink transition-colors focus:border-leaf focus:outline-2 focus:outline-offset-0 focus:outline-leaf cursor-pointer"
        >
          <option value="all">All areas</option>
          {areas.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-leaf"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

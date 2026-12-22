export interface Store {
  id: string;
  name: string;
  area: string;
  badgeLabel: string;
  summary: string;
  isDemo: boolean;
  /** Optional verified fields — rendered only when supplied. */
  address?: string;
  phone?: string;
  hours?: string;
  mapLink?: string;
}

export const stores: readonly Store[] = [
  {
    id: "demo-market-a",
    name: "Demo Market A",
    area: "Sample Area 1",
    badgeLabel: "SAMPLE / DEMO DATA",
    summary:
      "Illustrative placeholder entry for the store directory layout. Verified branch details will be added prior to launch.",
    isDemo: true,
  },
  {
    id: "demo-market-b",
    name: "Demo Market B",
    area: "Sample Area 2",
    badgeLabel: "SAMPLE / DEMO DATA",
    summary:
      "Illustrative placeholder entry for the store directory layout. Verified branch details will be added prior to launch.",
    isDemo: true,
  },
];

export interface VerifiedContactDetails {
  email?: string;
  phone?: string;
  address?: string;
  hours?: string;
}

/**
 * Intentionally empty until the client supplies verified contact information.
 * The Contact page renders this block only when at least one field is populated.
 */
export const verifiedContactDetails: VerifiedContactDetails = {};

export function hasVerifiedContactDetails(
  details: VerifiedContactDetails
): boolean {
  return Boolean(
    details.email?.trim() ||
      details.phone?.trim() ||
      details.address?.trim() ||
      details.hours?.trim()
  );
}

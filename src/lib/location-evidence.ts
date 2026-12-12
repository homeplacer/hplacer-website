import data from "../../data/location-evidence.json";

// Why a service-area page is indexable. See
// docs/operations/semrush-indexation-review.md for the policy.
//  - "project-archive": recorded sold projects in data/placed-homes.json
//    (publicProjectCount must match the archive).
//  - "local-guide": no recorded project yet, but the page carries distinct,
//    source-linked town guidance from src/lib/location-guides.ts.
export type LocationEvidenceType = "project-archive" | "local-guide";

export interface LocationEvidence {
  market: string;
  evidenceType: LocationEvidenceType;
  publicProjectCount: number;
  source: string;
  sourceCheckedAt: string;
  guide: string;
}

export function locationEvidence(slug: string): LocationEvidence | undefined {
  return (data as Record<string, LocationEvidence>)[slug];
}

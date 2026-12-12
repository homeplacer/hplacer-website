// Outbound links to The Forturro Group's website (forturro.com).
//
// Home Placer and The Forturro Group are separate businesses with the same
// owner. Buyers who want land or an existing (resale) home continue to
// forturro.com; every one of those links must carry the same attribution so a
// lead that later reaches Follow Up Boss shows it originated on hplacer.com.
//
// Convention (keep it stable; Forturro reports on these exact values):
//   utm_source=hplacer, utm_medium=referral,
//   utm_campaign=<placement family, e.g. land-search>,
//   utm_content=<specific link, optional>.
// An existing utm_campaign / utm_content on the destination is preserved, and
// any other destination query parameters (filters such as mfgTenure) are kept.
// No visitor data, page path, or identifier is ever added to the URL.

export const FORTURRO_ORIGIN = "https://forturro.com";
export const FORTURRO_UTM_SOURCE = "hplacer";
export const FORTURRO_UTM_MEDIUM = "referral";

/** Established campaign names. Add a new one here rather than inline. */
export const forturroCampaigns = {
  landSearch: "land-search",
  existingManufacturedHomes: "existing-manufactured-homes",
  manufacturedHomeAgentBlog: "manufactured-home-agent-blog",
} as const;

export type ForturroCampaign =
  (typeof forturroCampaigns)[keyof typeof forturroCampaigns];

function isForturroHost(hostname: string) {
  return hostname === "forturro.com" || hostname.endsWith(".forturro.com");
}

/**
 * Build a tracked forturro.com URL from a path ("/search?type=Manufactured")
 * or an absolute forturro.com URL.
 */
export function forturroHref(
  pathOrUrl: string,
  campaign: ForturroCampaign,
  content?: string,
): string {
  const url = new URL(pathOrUrl, FORTURRO_ORIGIN);
  if (!isForturroHost(url.hostname)) {
    throw new Error(`forturroHref only builds forturro.com links, got ${url.hostname}`);
  }
  url.searchParams.set("utm_source", FORTURRO_UTM_SOURCE);
  url.searchParams.set("utm_medium", FORTURRO_UTM_MEDIUM);
  if (!url.searchParams.get("utm_campaign")) url.searchParams.set("utm_campaign", campaign);
  if (content && !url.searchParams.get("utm_content")) url.searchParams.set("utm_content", content);
  return url.toString();
}

/** Prebuilt handoff destinations used by the public pages. */
export const forturroLinks = {
  landSearch: forturroHref("/", forturroCampaigns.landSearch, "find-land-continue"),
  manufacturedHomes: forturroHref(
    "/manufactured-homes",
    forturroCampaigns.existingManufacturedHomes,
    "land-packages-all",
  ),
  manufacturedHomesWithLand: forturroHref(
    "/manufactured-homes-with-land",
    forturroCampaigns.existingManufacturedHomes,
    "land-packages-owned-land",
  ),
  manufacturedHomesLeasedLand: forturroHref(
    "/search?mfgTenure=leased&type=Manufactured",
    forturroCampaigns.existingManufacturedHomes,
    "land-packages-leased-land",
  ),
} as const;

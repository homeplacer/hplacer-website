import type { Metadata } from "next";
import { site } from "./site";

/** Social cards use an absolute title when the page sets one, and a string title otherwise. */
function socialTitle(title: Metadata["title"]) {
  if (typeof title === "string") return title;
  if (title && "absolute" in title && title.absolute) return title.absolute;
  return site.name;
}

const fallbackSocialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name} — New Homes on Land in Horry County, SC`,
};

/** An explicit image list wins. An omitted list would otherwise drop the root social image on child routes. */
function socialImages(images: unknown) {
  if (typeof images === "string" && images.trim()) return images;
  if (Array.isArray(images) && images.length > 0) return images;
  if (images && typeof images === "object" && "url" in images) return images;
  return [fallbackSocialImage];
}

export function pageMetadata(meta: Metadata): Metadata {
  const title = socialTitle(meta.title);
  const description = meta.description || site.blurb;
  const url = String(meta.alternates?.canonical || "/");
  const graphImages = socialImages(meta.openGraph && "images" in meta.openGraph ? meta.openGraph.images : undefined);
  const twitterImages = socialImages(
    meta.twitter && "images" in meta.twitter && meta.twitter.images ? meta.twitter.images : graphImages,
  );
  // Child routes set their own Open Graph objects. Putting images back on after
  // that spread keeps a page-specific photo, and the shared card when they have none.
  return {
    ...meta,
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      title,
      description,
      url,
      ...meta.openGraph,
      images: graphImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...meta.twitter,
      images: twitterImages,
    },
  } as Metadata;
}

"use client";

import { useEffect, useRef, useState } from "react";
import { mlsPhotoProxyPath, mlsPhotoSrcSet } from "@/lib/mls-photo";

export function MlsPackagePhoto({ listingKey, photoUrl, alt, className, sizes, loading }: {
  listingKey: string; photoUrl: string; alt: string; className: string; sizes: string; loading?: "lazy" | "eager";
}) {
  const [failedSource, setFailedSource] = useState<string>();
  const imageRef = useRef<HTMLImageElement>(null);
  const candidates = mlsPhotoSrcSet(listingKey, photoUrl);
  const srcSet = failedSource === photoUrl ? undefined : candidates;
  // No-JS browsers cannot use srcSet or the error handler, and the upstream image URL is blocked for them.
  const noscriptSrc = candidates ? mlsPhotoProxyPath(listingKey, 640) : photoUrl;
  useEffect(() => {
    // A failed candidate may finish before React attaches onError during hydration.
    const image = imageRef.current;
    if (srcSet && image?.complete && image.naturalWidth === 0) setFailedSource(photoUrl);
  }, [photoUrl, srcSet]);
  return (
    <>
      <noscript>
        <style>{".mls-js-photo{display:none!important}"}</style>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={noscriptSrc} alt={alt} className={className} loading={loading} decoding="async" />
      </noscript>
      {/* The authentic upstream src is also the fallback. Errors drop ALL candidates. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={imageRef} src={photoUrl} srcSet={srcSet} sizes={srcSet ? sizes : undefined} alt={alt} className={`mls-js-photo ${className}`}
        loading={loading} decoding="async" onError={() => { if (srcSet) setFailedSource(photoUrl); }} />
    </>
  );
}

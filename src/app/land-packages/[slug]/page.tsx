import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { HomeInquiryDialog } from "@/components/home-inquiry-dialog";
import { LivePackageNavigation } from "@/components/live-package-navigation";
import { MlsPackagePhoto } from "@/components/mls-package-photo";
import { BathIcon, BedIcon, PhoneIcon, RulerIcon } from "@/components/icons";
import { JsonLd, breadcrumbLd } from "@/lib/jsonld";
import { getLivePackageBySlug, getLivePackageListings, packageSlug } from "@/lib/forturro-package-feed";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const listing = await getLivePackageBySlug((await params).slug);
  if (!listing) return { title: "Land-home package not found" };
  return pageMetadata({
    title: `${listing.address}, ${listing.city}, SC | Land-home package`,
    description: `${listing.beds}-bed, ${listing.baths}-bath land-home package in ${listing.city}, SC, currently offered at ${new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(listing.listPrice)}. Ask Home Placer for the current scope and availability.`,
    alternates: { canonical: `/land-packages/${(await params).slug}` },
    ...(listing.photoUrl
      ? { openGraph: { images: [`/api/mls-photo/${listing.listingKey}/1200`] } }
      : {}),
  });
}

export default async function LandPackageDetail({ params }: Props) {
  const { slug } = await params;
  const listings = await getLivePackageListings();
  const listing = listings.find((candidate) => packageSlug(candidate) === slug);
  if (!listing) notFound();
  const price = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(listing.listPrice);
  const url = `${site.url}/land-packages/${slug}`;
  const residence = {
    "@context": "https://schema.org",
    "@type": "SingleFamilyResidence",
    name: `${listing.address}, ${listing.city}, SC land-home package`,
    url,
    ...(listing.photoUrl ? { image: listing.photoUrl } : {}),
    numberOfBedrooms: listing.beds,
    numberOfBathroomsTotal: listing.baths,
    ...(listing.sqft ? { floorSize: { "@type": "QuantitativeValue", value: listing.sqft, unitCode: "FTK" } } : {}),
    address: { "@type": "PostalAddress", streetAddress: listing.address, addressLocality: listing.city, addressRegion: "SC", addressCountry: "US" },
    offers: { "@type": "Offer", price: listing.listPrice, priceCurrency: "USD", availability: "https://schema.org/InStock", url },
  };

  return <>
    <JsonLd data={residence} />
    <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Land Packages", path: "/land-packages" }, { name: listing.address, path: `/land-packages/${slug}` }])} />
    <section className="container-x py-8 sm:py-12">
      <Link href="/land-packages" className="text-sm font-semibold text-brand-700 hover:underline">← All land-home packages</Link>
      <div className="mt-5 grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
        <div>
          {listing.photoUrl ? (
            <MlsPackagePhoto listingKey={listing.listingKey} photoUrl={listing.photoUrl} alt={`${listing.address}, ${listing.city}, SC`} className="aspect-[3/2] w-full rounded-card object-cover shadow-sm" sizes="(min-width: 1216px) 756px, (min-width: 1024px) calc((100vw - 96px) * 0.675), (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)" />
          ) : <div className="aspect-[3/2] rounded-card bg-stone-surface" />}
        </div>
        <aside className="rounded-card border border-stone-line bg-stone-surface p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">Active MLS package</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-stone-ink">{listing.address}</h1>
          <p className="mt-1 text-stone-muted">{listing.city}, South Carolina</p>
          <p className="mt-5 font-display text-4xl font-semibold text-brand-900">{price}</p>
          <p className="mt-1 text-sm text-stone-muted">Current MLS list price. Availability and package scope should be confirmed with Home Placer.</p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 border-y border-stone-line py-5 text-sm font-semibold text-stone-ink">
            <span className="inline-flex items-center gap-1.5"><BedIcon className="size-4 text-accent-500" /> {listing.beds} beds</span>
            <span className="inline-flex items-center gap-1.5"><BathIcon className="size-4 text-accent-500" /> {listing.baths} baths</span>
            {listing.sqft ? <span className="inline-flex items-center gap-1.5"><RulerIcon className="size-4 text-accent-500" /> {listing.sqft.toLocaleString()} sq ft</span> : null}
          </div>
          <HomeInquiryDialog homeName={`${listing.address}, ${listing.city}`} label="Ask about this home" showArrow={false} className="mt-6 flex w-full items-center justify-center rounded-lg bg-brand-700 px-4 py-3 font-semibold text-white transition hover:bg-brand-800" />
          <a href={`tel:${site.phoneDial}`} className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-brand-700 px-4 py-3 font-semibold text-brand-800 transition hover:bg-brand-50"><PhoneIcon className="size-4" /> Call {site.phoneDisplay}</a>
        </aside>
      </div>
    </section>
    <section className="border-t border-stone-line bg-stone-surface py-10">
      <div className="container-x grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-semibold text-stone-ink">Plan your visit to {listing.address}</h2>
          <p className="mt-3 leading-relaxed text-stone-muted">Considering this {listing.beds}-bedroom, {listing.baths}-bath home in {listing.city}? Ask us to confirm that it is still available and arrange a visit. Tell us your preferred day, your target move-in timing, and whether you have a home to sell. We can help you work through the next steps for this specific property.</p>
          <p className="mt-3 leading-relaxed text-stone-muted">The {price} shown here is this property’s current MLS list price, not a model-only price or a general land-home estimate. Before deciding, request the current property details and a written explanation of what is included. Lot size, site work, utilities, completion status, and costs outside the purchase price need to be checked for this address.</p>
          <HomeInquiryDialog homeName={`${listing.address}, ${listing.city}`} label="Request details or a visit" showArrow={false} className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-700 px-5 py-3 font-semibold text-white hover:bg-brand-800" />
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold text-stone-ink">Five questions worth asking</h2>
          <ul className="mt-3 list-disc space-y-3 pl-5 leading-relaxed text-stone-muted">
            <li>What is included with the home and lot, and what remains to be completed?</li>
            <li>What are the lot boundaries, access arrangements, and water, sewer or septic connections?</li>
            <li>Are there property restrictions, association costs, or other ongoing expenses to review?</li>
            <li>Which financing options can my lender evaluate for this property, and what cash may be needed at closing?</li>
            <li>What must happen before closing and move-in, and which dates can be confirmed?</li>
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-stone-muted">Financing and assistance depend on the program, property, available funds, and buyer eligibility. An inquiry is a request for information, not a loan application or approval.</p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-brand-700">
            <Link href="/buyer-resources" className="underline underline-offset-4">Buyer resources</Link>
            <Link href="/down-payment-assistance" className="underline underline-offset-4">Assistance information</Link>
            <Link href="/warranty" className="underline underline-offset-4">Warranty details</Link>
          </div>
        </div>
      </div>
    </section>
    <LivePackageNavigation listings={listings} currentSlug={slug} />
  </>;
}

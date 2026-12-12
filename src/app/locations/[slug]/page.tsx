import { locationEvidence } from "@/lib/location-evidence";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import locationsManifest from "../../../../data/locations-manifest.json";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locations, getLocation, getCounty, cityGeo } from "@/lib/locations";
import { featuredHomes } from "@/lib/homes";
import { HomeCard } from "@/components/home-card";
import { JsonLd, breadcrumbLd, faqLd } from "@/lib/jsonld";
import { getLocalGuide } from "@/lib/location-guides";
import { site } from "@/lib/site";
import { asset } from "@/lib/asset";
import { CheckIcon, PhoneIcon, ArrowIcon, PinIcon } from "@/components/icons";
import { contactContextHref } from "@/lib/contact-context";

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) return { title: "Location not found" };
  const g = cityGeo[loc.slug];
  const st = getCounty(loc.countyKey)?.stateAbbr ?? "SC";
  const stateName = st === "NC" ? "North Carolina" : "South Carolina";
  return pageMetadata({
    // Title tag captures the high-volume "mobile home(s) in {city}" search while
    // keeping the accurate "manufactured" term primary; the on-page H1 stays loc.headline.
    title: `Manufactured & Mobile Homes in ${loc.name}, ${st}`,
    description: loc.intro,
    alternates: { canonical: `/locations/${loc.slug}` },
    robots: { index: Boolean(locationEvidence(loc.slug)), follow: true },
    other: g
      ? {
          "geo.region": `US-${st}`,
          "geo.placename": `${loc.name}, ${stateName}`,
          "geo.position": `${g.lat};${g.lng}`,
          ICBM: `${g.lat}, ${g.lng}`,
        }
      : {},
  });
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) notFound();
  const county = getCounty(loc.countyKey);
  const homes = featuredHomes(3);
  const evidence = locationEvidence(loc.slug);
  const localGuide = getLocalGuide(loc.slug);

  // Real Home Placer homes photographed in this town (geo-tagged from Joe's
  // photos), listed in data/locations-manifest.json. Empty if none for this town.
  const townPhotos: string[] = (
    (locationsManifest as Record<string, string[]>)[slug] ?? []
  )
    .slice()
    .sort()
    .map((f) => asset(`/locations/${slug}/${f}`));

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
          { name: loc.name, path: `/locations/${loc.slug}` },
        ])}
      />
      {localGuide && <JsonLd data={faqLd(localGuide.questions)} />}

      <section className="relative overflow-hidden bg-brand-950 text-white">
        <div className="topo absolute inset-0" aria-hidden />
        <div className="container-x relative py-16">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-300 ring-1 ring-white/15">
            <PinIcon className="size-3.5" /> {loc.county},{" "}
            {county?.stateAbbr ?? "SC"}
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            {loc.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-stone-100/80">
            {loc.intro}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {loc.slug === "myrtle-beach" && (
              <Link
                href="/land-packages"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-base font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
              >
                Browse current land-home packages <ArrowIcon className="size-4" />
              </Link>
            )}
            <Link
              href="/homes"
              className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-6 py-3 text-base font-semibold text-white transition hover:bg-accent-600"
            >
              Browse homes <ArrowIcon className="size-4" />
            </Link>
            <a
              href={`tel:${site.phoneDial}`}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-base font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
            >
              <PhoneIcon className="size-4" /> {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-14 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 leading-relaxed text-stone-ink/85">
          {loc.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <ul className="grid gap-3 pt-2 sm:grid-cols-2">
            {loc.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                  <CheckIcon className="size-3.5" strokeWidth={2.5} />
                </span>
                <span className="text-stone-ink">{h}</span>
              </li>
            ))}
          </ul>
        </div>
        <aside className="rounded-card border border-stone-line bg-stone-surface p-7">
          <h2 className="font-display text-xl font-semibold text-stone-ink">
            Placing homes in {loc.name}
          </h2>
          <p className="mt-3 text-sm text-stone-muted">
            Tell us about your lot or ask about current packages. We can discuss
            the home, agreed setup scope, and what still needs review. Prefer a
            lot without an HOA? Ask us to confirm the chosen parcel&apos;s
            association status and recorded restrictions.
          </p>
          <Link
            href={contactContextHref(loc.name + " area")}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
          >
            Start in {loc.name} <ArrowIcon className="size-4" />
          </Link>
        </aside>
      </section>

      {/* Local specifics — county-accurate facts (local SEO + AI-answer signal) */}
      {county && (
        <section className="container-x pb-4">
          <div className="rounded-card border border-stone-line bg-stone-surface p-7 sm:p-9">
            <h2 className="font-display text-2xl font-semibold text-stone-ink">
              Building a manufactured home in {loc.name}
            </h2>
            <p className="mt-1 text-sm text-stone-muted">
              {loc.name} is in {county.name}, {county.stateAbbr}.
            </p>
            <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {[
                { t: "Wind standard", d: county.windText },
                { t: "Utilities", d: county.utilitiesText },
                {
                  t: "Financing",
                  d: `Conventional, FHA, VA, or USDA options may be available; lender and property requirements apply. ${county.usdaText}.`,
                },
                { t: "Permitting", d: county.permittingText },
                {
                  t: "What's included",
                  d: "Model package estimates include full setup and assume a quarter-acre lot. The actual land, utilities, site work, options, allowances, and closing arrangement must be confirmed in the listing or written scope for your property.",
                },
                {
                  t: "Timeline",
                  d: "A completed listing and an ordered-home project have different schedules. Ask what remains for the actual home: availability, site readiness, permits, installation, utilities, inspections, and closing can affect move-in.",
                },
              ].map((f) => (
                <div key={f.t}>
                  <dt className="font-semibold text-stone-ink">{f.t}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-stone-muted">
                    {f.d}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* Town-specific, source-linked buyer guidance (see lib/location-guides) */}
      {localGuide && (
        <section className="container-x pt-10 pb-4" aria-labelledby="local-guide-heading">
          <div className="rounded-card border border-stone-line bg-stone-bg p-7 sm:p-9">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              Local buyer guide
            </p>
            <h2
              id="local-guide-heading"
              className="mt-2 font-display text-2xl font-semibold text-stone-ink"
            >
              Before you buy land for a manufactured home in {loc.name}
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-stone-ink/85">
              {localGuide.jurisdiction}
            </p>
            <dl className="mt-6 grid gap-5 md:grid-cols-3">
              {localGuide.questions.map((item) => (
                <div key={item.q} className="rounded-card border border-stone-line bg-stone-surface p-5">
                  <dt className="font-semibold text-stone-ink">{item.q}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-stone-muted">{item.a}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-7 text-sm font-semibold uppercase tracking-wider text-stone-ink">
              Official sources
            </h3>
            <ul className="mt-2 space-y-1 text-sm">
              {localGuide.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand-700 underline underline-offset-4"
                  >
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-stone-muted">
              Sources checked {localGuide.sourceCheckedAt}. Rules change; the
              responsible office&apos;s current answer for your parcel controls.{" "}
              <Link href="/guides/land-readiness-checklist" className="underline">
                Use the land-readiness checklist
              </Link>
              .
            </p>
          </div>
        </section>
      )}

      {townPhotos.length > 0 && (
        <section className="bg-stone-surface py-14">
          <div className="container-x">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              Real Home Placer homes
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-stone-ink">
              Recently placed around {loc.name}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {townPhotos.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={src}
                  alt={`Home Placer manufactured home placed near ${loc.name}, ${county?.stateAbbr ?? "SC"}`}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-card border border-stone-line object-cover shadow-sm"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-x pb-16 pt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-stone-ink">
            Homes you can place near {loc.name}
          </h2>
          <Link
            href="/homes"
            className="text-sm font-semibold text-brand-700 hover:text-brand-900"
          >
            View all
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homes.map((h) => (
            <HomeCard key={h.id} home={h} />
          ))}
        </div>
      </section>
      {evidence && evidence.publicProjectCount > 0 && (
        <section className="container-x py-10">
          <h2 className="font-display text-2xl font-semibold">
            Recorded project experience
          </h2>
          <p className="mt-3">
            Our existing archive includes{" "}
            {evidence.publicProjectCount} sold homes in{" "}
            {loc.name}. Past projects do not establish approval or availability
            for another lot.
          </p>
          <p className="mt-4">
            <Link href="/stories" className="underline">
              Explore the project archive
            </Link>{" "}
            ·{" "}
            <Link href="/guides/land-readiness-checklist" className="underline">
              Prepare for a parcel review
            </Link>
          </p>
        </section>
      )}
    </>
  );
}

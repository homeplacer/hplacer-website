import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { SoldExamples } from "@/components/sold-examples";
import { site } from "@/lib/site";
import { bestSellerHomes, BRANDS } from "@/lib/homes";
import { galleryByCategory } from "@/lib/gallery";
import { homepageWorkImageSizes } from "@/lib/curated-gallery-images";
import { CuratedGalleryImage } from "@/components/curated-gallery-image";
import { asset } from "@/lib/asset";
import { HomeCard } from "@/components/home-card";
import { Testimonials } from "@/components/testimonials";
import { ContactForm } from "@/components/contact-form";
import { ForturroLandSearch } from "@/components/forturro-land-search";
import { AnswerBlock } from "@/components/answer-block";
import { homeAnswers } from "@/lib/answer-blocks";
import { HomeInquiryDialog } from "@/components/home-inquiry-dialog";
import { DownPaymentAssistanceDialog } from "@/components/down-payment-assistance-dialog";
import { LivePackageListings } from "@/components/live-package-listings";
import { getLivePackageListings } from "@/lib/forturro-package-feed";
import { currentPackageFloorLabel } from "@/lib/package-marketing";
import {
  ArrowIcon,
  CheckIcon,
  PhoneIcon,
  PinIcon,
  HomeMark,
} from "@/components/icons";

export const metadata = pageMetadata({
  title: { absolute: "Manufactured Homes & Land, Myrtle Beach SC | Home Placer" },
  description:
    "Clayton, Cavco & Champion manufactured homes paired with land in Myrtle Beach, Conway & the Grand Strand. See live land-home packages and get a written quote.",
  alternates: { canonical: "/" },
});

export default async function HomePage() {
  const homes = bestSellerHomes().slice(0, 6);
  const work = [...galleryByCategory("homes").slice(0, 4), ...galleryByCategory("development").slice(0, 2)];
  const livePackages = await getLivePackageListings();
  // MLS is the source of truth for live package pricing. Never let a marketing
  // sentence silently drift away from the active feed.
  const packageFloorLabel = currentPackageFloorLabel(
    livePackages.map((listing) => listing.listPrice),
  );

  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <div className="topo absolute inset-0" aria-hidden />
        <div className="container-x relative grid gap-8 py-8 md:gap-10 md:py-20 lg:min-h-[650px] lg:grid-cols-[1.04fr_0.96fr] lg:items-center">
          <div className="flex flex-col">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-300 ring-1 ring-white/15">
              Manufactured home + land dealer · Horry County, SC
            </p>
            <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.02] sm:mt-5 sm:text-5xl lg:text-[4.25rem]">
              Your land. Your new home. One team to put it all together.
            </h1>
            <p className="order-3 mt-4 max-w-xl text-base leading-relaxed text-stone-100/80 md:order-0 md:mt-6 md:text-lg">
              Home Placer pairs new Clayton, Cavco, and Champion manufactured homes
              with land across Horry and Georgetown counties in SC and Brunswick and
              Columbus counties in NC.{" "}
              {packageFloorLabel
                ? `Current land-home packages from ${packageFloorLabel} — with one local team coordinating the details.`
                : "Ask our local team about current land-home package availability and pricing."}
            </p>
            <div className="order-1 mt-5 flex flex-wrap items-center gap-3 md:order-0 md:mt-8">
              <a
                href={`tel:${site.phoneDial}`}
                className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-accent-600"
              >
                <PhoneIcon className="size-4" /> Call {site.phoneDisplay}
              </a>
              <HomeInquiryDialog
                homeName="a Home Placer land-home package"
                label="Message us"
                showArrow={false}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-base font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
              />
            </div>
            <div className="order-2 mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-stone-100/75 md:order-0 md:mt-5">
              <a href={`mailto:${site.email}`} className="underline-offset-4 hover:text-white hover:underline">Email us</a>
              <Link href="/homes" className="underline-offset-4 hover:text-white hover:underline">Browse available home models</Link>
            </div>
            <ul className="order-4 mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-100/75 md:order-0 md:mt-8">
              {["Owned-land options", "Land + home bundled", "Builder + 2–10 warranties", "Licensed in SC & NC"].map((t) => (
                <li key={t} className="inline-flex items-center gap-2">
                  <CheckIcon className="size-4 text-accent-300" /> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Hero photo — real #1 best-seller home */}
          <div className="relative lg:pl-8">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-accent-500/15 blur-3xl" aria-hidden />
            <picture>
              <source
                type="image/webp"
                srcSet={`${asset("/models/ultra-flex-28-52/01-hero-640.webp")} 640w, ${asset("/models/ultra-flex-28-52/01-homepage-960.webp")} 960w, ${asset("/models/ultra-flex-28-52/01-hero-1200.webp")} 1200w`}
                // Match container-x's padding/max width and the 48% desktop
                // column minus its 2rem inset; don't size it as half a wide screen.
                sizes="(min-width: 76rem) 31.36rem, (min-width: 64rem) calc(48vw - 5.12rem), (min-width: 48rem) calc(100vw - 4rem), calc(100vw - 2.5rem)"
              />
              <img
                src={asset("/models/ultra-flex-28-52/01.jpg")}
                alt="A new Home Placer manufactured home on its land in Horry County, SC"
                width={1200} height={900} loading="eager" fetchPriority="high"
                className="aspect-[4/3] w-full rounded-[1.75rem] object-cover shadow-2xl ring-1 ring-white/15"
              />
            </picture>
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-stone-bg/95 px-3 py-1.5 text-xs font-bold text-brand-800 shadow">
              Home Placer project · Horry County
            </span>
            <div className="absolute bottom-4 left-4 rounded-2xl bg-brand-950/85 px-4 py-3 backdrop-blur-md ring-1 ring-white/10">
              <span className="block text-xs font-medium text-stone-100/70">
                {packageFloorLabel ? "Current packages from" : "Home + land packages"}
              </span>
              <span className="font-display text-2xl font-semibold text-white">
                {packageFloorLabel ?? "Ask about availability"}
              </span>
            </div>
            <div className="absolute -bottom-5 right-4 hidden rounded-2xl bg-white px-4 py-3 text-brand-950 shadow-xl sm:block">
              <span className="block text-xs font-semibold uppercase tracking-wider text-stone-muted">Built for the Carolinas</span>
              <span className="mt-1 block font-display text-lg font-semibold">Land · home · setup</span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-accent-500 text-white">
        <div className="absolute inset-0 bg-brand-950/10" aria-hidden />
        <div className="container-x relative flex flex-col gap-5 py-8 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-white">
              Down-payment assistance
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              $5,000–$50,000 may be available for your new home
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              We&apos;ll help qualifying buyers explore assistance options for a Home Placer land-home package. {" "}
              <strong className="font-semibold text-white">Restrictions apply:</strong> availability,
              program funding, property, location, and buyer eligibility can all affect what is available.
            </p>
          </div>
          <DownPaymentAssistanceDialog
            label="Find out if you may qualify"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-950 px-6 py-3.5 text-base font-semibold text-white shadow-lg transition hover:bg-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-accent-500"
          />
        </div>
      </section>

      <section className="container-x py-14 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Available now</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-stone-ink sm:text-4xl">
              Current land-home packages
            </h2>
          </div>
          <Link href="/land-packages" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900">
            See all current packages <ArrowIcon className="size-4" />
          </Link>
        </div>
        <p className="mt-3 max-w-2xl text-stone-muted">
          Live MLS availability and pricing from Forturro. Message Home Placer for the complete home-and-land scope.
        </p>
        <div className="mt-8"><LivePackageListings listings={livePackages} limit={3} /></div>
      </section>

      {/* ──────────────────── Best sellers ──────────────────── */}
      <section className="container-x py-14 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Start with a home you love</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-stone-ink sm:text-4xl">
              Six plans worth seeing first
            </h2>
          </div>
          <Link
            href="/homes"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900"
          >
            View all homes <ArrowIcon className="size-4" />
          </Link>
        </div>

        <p className="mt-3 max-w-2xl text-stone-muted">
          Explore the models our buyers ask for most, then we&apos;ll pair the right one with a real lot and a complete package price.
        </p>
        <p className="mt-2 max-w-2xl text-sm text-stone-muted">
          Package estimates include full setup and assume a quarter-acre lot.
          Land, lot size, site work, and utility costs vary. Call, text, or email
          us for a written estimate.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homes.map((h) => (
            <HomeCard key={h.id} home={h} />
          ))}
        </div>
      </section>

      <SoldExamples />

      {/* ──────────────── Get your price (inline lead capture) ──────────────── */}
      <section id="get-price" className="relative scroll-mt-24 overflow-hidden bg-brand-950 text-white">
        <div className="topo absolute inset-0" aria-hidden />
        <div className="container-x relative grid gap-10 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-300">
              Talk to a local person
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              Email us your wish list. We&apos;ll do the legwork.
            </h2>
            <p className="mt-4 max-w-md text-stone-100/80">
              Every package is a home plus land, so the price depends on the model and the
              lot. Send the basics and we&apos;ll respond with real numbers — home,
              land, setup, and an estimated payment. No pressure, no runaround.
            </p>
            <ul className="mt-7 space-y-3 text-sm text-stone-100/85">
              {[
                packageFloorLabel
                  ? `Current packages from ${packageFloorLabel} — ask for the written home + land scope`
                  : "Ask about current packages and a written home + land estimate",
                "Confirm the lot’s HOA terms and financing options with your lender",
                "A licensed SC & NC dealer — a real person, not a call center",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-accent-300" strokeWidth={2.5} /> {t}
                </li>
              ))}
            </ul>
            <p className="mt-7 text-sm text-stone-100/70">
              Prefer to skip the form?{" "}
              <a href={`tel:${site.phoneDial}`} className="font-semibold text-white underline-offset-4 hover:underline">
                Call {site.phoneDisplay}
              </a>
              {" "}or{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-white underline-offset-4 hover:underline">
                email {site.email}
              </a>
            </p>
          </div>

          <div className="rounded-2xl bg-stone-bg p-6 shadow-2xl ring-1 ring-white/10 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ──────────────────── Brands ──────────────────── */}
      <section className="bg-stone-surface py-16 sm:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">The builders we carry</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-stone-ink sm:text-4xl">
              Three trusted builders. One local team.
            </h2>
            <p className="mt-3 text-stone-muted">
              We match the right floor plan to the right piece of land and manage the package from there.
            </p>
            </div>
            <Link href="/brands" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900">
              Compare builders <ArrowIcon className="size-4" />
            </Link>
          </div>
          <div className="mt-8 grid overflow-hidden rounded-2xl border border-stone-line bg-stone-bg md:grid-cols-3 md:divide-x md:divide-stone-line">
            {BRANDS.map((b) => (
              <div key={b.brand} className="p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-lg bg-brand-700 text-white">
                    <HomeMark className="size-5" />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-stone-ink">{b.brand}</h3>
                </div>
                <Link
                  href="/brands"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900"
                >
                  Explore {b.brand} homes <ArrowIcon className="size-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────── How it works ──────────────────── */}
      <section className="container-x py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">How it works</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-stone-ink sm:text-4xl">
              From first call to front-door key
            </h2>
          </div>
          <Link
            href="/process"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900"
          >
            See the full process <ArrowIcon className="size-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: "01", t: "Pick your home", d: "Browse our floor plans or tell us what you need. We match you to a model and a budget." },
            { n: "02", t: "Pick your land", d: "Use our lots or bring your own. We confirm land costs, restrictions, and the package scope for your site." },
            { n: "03", t: "We do the setup", d: "We coordinate permits, delivery, foundation, tie-downs, and utility work according to your written project scope." },
            { n: "04", t: "Move in", d: "Walk through your new home and get your keys. Home Placer provides a one-year defect warranty; the 2–10 company separately provides two-year mechanical and ten-year structural coverage." },
          ].map((s) => (
            <div key={s.n} className="rounded-card border border-stone-line bg-stone-bg p-6">
              <span className="font-display text-3xl font-semibold text-accent-400">{s.n}</span>
              <h3 className="mt-3 font-display text-lg font-semibold text-stone-ink">{s.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-muted">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ──────────────────── Locations ──────────────────── */}
      <section className="bg-stone-surface py-16">
        <div className="container-x flex flex-col items-center text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Where we place homes</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-stone-ink">
            Four counties, two states
          </h2>
          <p className="mt-3 max-w-2xl text-stone-muted">
            We place manufactured homes on land across <strong className="font-semibold text-stone-ink">Horry</strong> and{" "}
            <strong className="font-semibold text-stone-ink">Georgetown</strong> counties in South Carolina and{" "}
            <strong className="font-semibold text-stone-ink">Brunswick</strong> and{" "}
            <strong className="font-semibold text-stone-ink">Columbus</strong> counties in North Carolina.
          </p>
          <ul className="mt-7 flex flex-wrap justify-center gap-3">
            {site.locations.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/locations/${l.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-stone-line bg-stone-bg px-4 py-2 text-sm font-medium text-stone-ink transition hover:border-brand-300 hover:text-brand-800"
                >
                  <PinIcon className="size-4 text-brand-600" /> {l.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/locations"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900"
          >
            See all 27 towns we serve <ArrowIcon className="size-4" />
          </Link>
        </div>
      </section>

      {/* ──────────────── Find land (cross-over to Forturro) ──────────────── */}
      <ForturroLandSearch />

      {/* ──────────────── Quick buyer answers (AEO + FAQPage JSON-LD) ──────────────── */}
      <AnswerBlock
        title="Manufactured homes and land on the Grand Strand, answered"
        items={homeAnswers}
        className="container-x pb-16"
      />

      {/* ──────────────────── Our work ──────────────────── */}
      {work.length > 0 && (
        <section className="bg-stone-surface py-20">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Real projects</p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-stone-ink sm:text-4xl">
                  Homes we&apos;ve placed, land we&apos;ve developed
                </h2>
                <p className="mt-3 text-stone-muted">
                  We don&apos;t just sell homes — we develop the land and set the home, start to
                  finish. Here&apos;s a look at real Home Placer homes recently placed across the Grand
                  Strand and into southeastern North Carolina.
                </p>
              </div>
              <Link
                href="/recently-placed"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900"
              >
                See homes we&apos;ve placed <ArrowIcon className="size-4" />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {work.map((img) => (
                <Link key={img.src} href="/gallery" className="group block overflow-hidden rounded-card border border-stone-line">
                  <CuratedGalleryImage
                    image={img}
                    sizes={homepageWorkImageSizes}
                    className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ──────────────────── Reviews ──────────────────── */}
      <Testimonials />

      {/* ──────────────────── Final CTA ──────────────────── */}
      <section className="container-x py-20">
        <div className="topo relative overflow-hidden rounded-3xl bg-brand-950 px-8 py-14 text-center text-white sm:px-12">
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              Ready to find your home?
            </h2>
            <p className="mt-3 text-stone-100/80">
              Tell us what you&apos;re looking for. We&apos;ll match you to a home, a lot, and a
              monthly payment that works — no pressure, no runaround.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent("Home Placer land-home package inquiry")}`}
                className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-6 py-3 text-base font-semibold text-white transition hover:bg-accent-600"
              >
                Email us <ArrowIcon className="size-4" />
              </a>
              <a
                href={`tel:${site.phoneDial}`}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-base font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
              >
                <PhoneIcon className="size-4" /> {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

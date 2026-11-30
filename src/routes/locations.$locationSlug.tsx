import { createFileRoute, notFound } from "@tanstack/react-router";
import { Check, MapPin } from "lucide-react";
import { LOCATIONS, SERVICES } from "@/lib/business-data";
import {
  altFor,
  pageHead,
  graph,
  locationBusinessSchema,
  webPageSchema,
  breadcrumbSchema,
  faqSchema,
  absoluteUrl,
  DEFAULT_OG_IMAGE,
} from "@/lib/seo";
import type { LocationDetail } from "@/lib/business-data";
import { ParallaxImage, Reveal } from "@/components/motion";
import {
  PageHero,
  CallButton,
  QuoteButton,
  Eyebrow,
  ServiceCard,
  ProcessSection,
  FinishedWorkmanshipSection,
  DedicatedCoverageSection,
  GeneralFaqSection,
  CtaBand,
} from "@/components/SharedSections";

function locationFaqs(location: LocationDetail) {
  return [
    {
      q: `How quickly can you attend a plumbing emergency in ${location.name}?`,
      a: `We are based locally in Cwmllynfell, so we can reach homes across ${location.name} quickly. Call 01639 830810 directly for priority emergency help with burst pipes, major leaks or no heating.`,
    },
    {
      q: `Do you charge travel fees to ${location.name}?`,
      a: `No. ${location.name} is within our core South Wales coverage area, so there are no travel surcharges or inflated valley callout rates.`,
    },
    {
      q: `How much is a new boiler in ${location.name}?`,
      a: `Combi boiler installations in ${location.name} start from £1,600, including the boiler, flue, magnetic filter, chemical flush and benchmark registration, with manufacturer warranties of up to 10 years.`,
    },
    {
      q: `Do you fit complete bathrooms and wetrooms in ${location.name}?`,
      a: `Yes. We manage the whole job in ${location.name}, from strip-out and tanking to stone tiling and sanitaryware fitting, so you only deal with one trusted team.`,
    },
  ];
}

export const Route = createFileRoute("/locations/$locationSlug")({
  loader: ({ params }) => {
    const location = LOCATIONS.find((l) => l.slug === params.locationSlug);
    if (!location) throw notFound();
    return { location };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.location) {
      return {
        meta: [
          { title: "Area not found | L H Plumbing & Heating" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { location } = loaderData;
    const path = `/locations/${location.slug}`;
    const districts = location.postcodes.filter((p) => /^SA\d+$/.test(p)).join(", ");
    const title = `Plumber & Gas Safe Heating Engineer in ${location.name} | L H Plumbing & Heating`;
    const description = `Local Gas Safe plumber in ${location.name} (${districts}). Boilers from £1,600, boiler repairs, CP12 certificates, bathrooms and emergency plumbing. Call 01639 830810.`;
    return pageHead({
      title,
      description,
      path,
      image: location.images[0] ?? DEFAULT_OG_IMAGE,
      jsonLd: graph(
        locationBusinessSchema(location),
        webPageSchema("WebPage", path, title, description, {
          breadcrumb: { "@id": `${absoluteUrl(path)}#breadcrumb` },
          primaryImageOfPage: location.images[0] ?? DEFAULT_OG_IMAGE,
        }),
        breadcrumbSchema(path, [
          { name: "Home", path: "/" },
          { name: location.name, path },
        ]),
        faqSchema(path, locationFaqs(location)),
      ),
    });
  },
  component: LocationDetailPage,
});

function LocationDetailPage() {
  const { location } = Route.useLoaderData();
  const images = location.images.map((src) => ({
    src,
    alt: altFor(src, `${location.name} scenery`),
  }));
  const districts = location.postcodes.filter((p) => /^SA\d+$/.test(p));

  return (
    <>
      <PageHero
        breadcrumbs={[
          { name: "Home", to: "/" },
          { name: "Areas we cover" },
          { name: location.name },
        ]}
        eyebrow={
          <>
            <MapPin className="h-4 w-4" aria-hidden /> {districts.join(" · ")} · {location.county}
          </>
        }
        title={
          <>
            Plumber &amp; heating engineer in{" "}
            <span className="italic text-copper-light">{location.name}</span>
          </>
        }
        lead={location.intro}
        images={images}
      >
        <div className="flex flex-wrap gap-3">
          <CallButton />
          <QuoteButton label="Request a local estimate" />
        </div>
      </PageHero>

      {/* Intro + common jobs */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-6">
            <Reveal className="space-y-5">
              <Eyebrow>{location.headline}</Eyebrow>
              <h2 className="font-display text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl">
                Regular plumbing &amp; heating work in {location.name}
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Whether it's low shower pressure, an annual landlord gas safety certificate (CP12)
                or a full luxury bathroom, L H Plumbing &amp; Heating gives {location.name}{" "}
                homeowners honest, punctual, skilled service without inflated travel fees.
              </p>
            </Reveal>
            <ul className="space-y-3">
              {location.commonServices.map((s, i) => (
                <Reveal
                  as="li"
                  key={s}
                  delay={i * 70}
                  className="flex items-start gap-3 rounded-xl border border-border bg-card p-5 font-semibold text-foreground"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  {s}
                </Reveal>
              ))}
            </ul>
          </div>

          {/* Parallax local photo collage */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            {location.images.slice(0, 4).map((src, i) => (
              <Reveal
                key={src}
                variant="unveil"
                delay={i * 120}
                className={i % 2 === 1 ? "mt-10" : ""}
              >
                <ParallaxImage
                  src={src}
                  alt={altFor(src, `${location.name} scenery`)}
                  strength={0.15 + (i % 2) * 0.12}
                  className="aspect-[4/5] rounded-2xl bg-secondary"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Landmarks strip */}
      <section
        className="border-y border-border bg-section-sand py-14"
        aria-labelledby="landmarks-heading"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <h2
            id="landmarks-heading"
            className="font-display text-2xl font-semibold text-foreground lg:w-80 lg:shrink-0"
          >
            Neighbourhoods we work in around {location.name}
          </h2>
          <ul className="flex flex-wrap gap-3">
            {location.localLandmarks.map((l, i) => (
              <Reveal
                as="li"
                key={l}
                variant="scale"
                delay={i * 70}
                className="rounded-full border border-border bg-card px-5 py-2.5 font-semibold text-foreground"
              >
                {l}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Services available */}
      <section className="py-24 sm:py-32" aria-labelledby="local-services-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-4">
            <Eyebrow>Services in {location.name}</Eyebrow>
            <h2
              id="local-services-heading"
              className="font-display text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl"
            >
              Everything we offer, available in {location.name}
            </h2>
          </Reveal>
          <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <li key={s.slug}>
                <ServiceCard service={s} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSection />
      <FinishedWorkmanshipSection
        title={`Finished work for homes like yours in ${location.name}`}
        lead={`Real projects completed by L H Plumbing & Heating for properties across ${location.name} and the South Wales valleys.`}
      />
      <GeneralFaqSection
        title={`Questions from ${location.name} homeowners`}
        lead={`Common questions from homeowners and landlords in ${location.name} (${districts.join(", ")}).`}
        faqs={locationFaqs(location)}
      />
      <DedicatedCoverageSection currentLocationSlug={location.slug} />

      <CtaBand
        title={`Book L H Plumbing & Heating in ${location.name}`}
        lead="Get an honest written quotation for your boiler replacement, bathroom renovation or plumbing repair, with no obligation."
        image={location.images[1] ?? location.images[0] ?? DEFAULT_OG_IMAGE}
      />
    </>
  );
}

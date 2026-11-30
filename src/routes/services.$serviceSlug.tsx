import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Phone, PoundSterling } from "lucide-react";
import { SERVICES, BUSINESS, BUSINESS_TEL } from "@/lib/business-data";
import { getServiceCarouselImages } from "@/lib/service-carousels";
import {
  altFor,
  pageHead,
  graph,
  localBusinessSchema,
  webPageSchema,
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
  absoluteUrl,
} from "@/lib/seo";
import { ParallaxImage, Reveal } from "@/components/motion";
import {
  PageHero,
  CallButton,
  QuoteButton,
  Eyebrow,
  FaqAccordion,
  ProcessSection,
  FinishedWorkmanshipSection,
  DedicatedCoverageSection,
  CoreServicesGridSection,
  CtaBand,
} from "@/components/SharedSections";

export const Route = createFileRoute("/services/$serviceSlug")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.slug === params.serviceSlug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.service) {
      return {
        meta: [
          { title: "Service not found | L H Plumbing & Heating" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { service } = loaderData;
    const path = `/services/${service.slug}`;
    const title = `${service.name} in Swansea, Neath & Ammanford | L H Plumbing & Heating`;
    const description = `${service.shortDesc} Gas Safe registered local engineers covering Swansea, Neath, Port Talbot & Ammanford. Call 01639 830810.`;
    return pageHead({
      title,
      description,
      path,
      image: service.primaryImage,
      jsonLd: graph(
        localBusinessSchema(),
        serviceSchema(service),
        webPageSchema("WebPage", path, title, description, {
          breadcrumb: { "@id": `${absoluteUrl(path)}#breadcrumb` },
          mainEntity: { "@id": `${absoluteUrl(path)}#service` },
          primaryImageOfPage: service.primaryImage,
        }),
        breadcrumbSchema(path, [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path },
        ]),
        faqSchema(path, service.faqs),
      ),
    });
  },
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { service } = Route.useLoaderData();
  const gallery = getServiceCarouselImages(service.slug, service.primaryImage);
  const heroImages = gallery.slice(0, 3).map((src) => ({ src, alt: altFor(src, service.name) }));
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { name: "Home", to: "/" },
          { name: "Services", to: "/services" },
          { name: service.name },
        ]}
        eyebrow={service.category}
        title={service.name}
        lead={service.shortDesc}
        images={heroImages}
        aside={
          service.pricingNote ? (
            <div className="rounded-2xl bg-white p-6 text-navy-dark shadow-2xl">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-copper">
                <PoundSterling className="h-5 w-5" aria-hidden />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-copper">
                Pricing guidance
              </p>
              <p className="mt-2 font-display text-xl font-semibold leading-snug">
                {service.pricingNote}
              </p>
            </div>
          ) : undefined
        }
      >
        <div className="flex flex-wrap gap-3">
          <CallButton />
          <QuoteButton label="Request a written quote" />
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-20 lg:col-span-8">
            {/* Overview */}
            <Reveal className="space-y-5">
              <Eyebrow>Overview</Eyebrow>
              <h2 className="font-display text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl">
                {service.name}: what to expect
              </h2>
              <p className="text-xl leading-relaxed text-muted-foreground first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-copper">
                {service.fullDesc}
              </p>
            </Reveal>

            {/* Included */}
            <div className="space-y-8">
              <Reveal className="space-y-3">
                <Eyebrow>What's included</Eyebrow>
                <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
                  Everything covered, nothing left to chase
                </h2>
              </Reveal>
              <ul className="grid gap-3 sm:grid-cols-2">
                {service.features.map((f, i) => (
                  <Reveal
                    as="li"
                    key={f}
                    delay={i * 60}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-5 font-semibold text-foreground"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    {f}
                  </Reveal>
                ))}
              </ul>
            </div>

            {/* Parallax photo pair */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {gallery.slice(1, 3).map((src, i) => (
                <Reveal
                  key={src + i}
                  variant="unveil"
                  delay={i * 150}
                  className={i === 1 ? "mt-12" : ""}
                >
                  <ParallaxImage
                    src={src}
                    alt={altFor(src, `${service.name} work`)}
                    strength={i === 0 ? 0.2 : 0.3}
                    className="aspect-[4/5] rounded-2xl bg-secondary"
                  />
                </Reveal>
              ))}
            </div>

            {/* FAQs */}
            <div className="space-y-8">
              <Reveal className="space-y-3">
                <Eyebrow>Frequently asked questions</Eyebrow>
                <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
                  {service.name} questions, answered
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <FaqAccordion faqs={service.faqs} />
              </Reveal>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <Reveal
                variant="right"
                className="overflow-hidden rounded-2xl bg-navy-dark text-white"
              >
                <div className="bg-blueprint p-7">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-copper-light">
                    Speak to an engineer
                  </p>
                  <p className="mt-3 font-display text-2xl font-semibold leading-snug">
                    Talk to the engineer who’ll do the job.
                  </p>
                  <a
                    href={BUSINESS_TEL}
                    className="mt-6 flex items-center justify-center gap-2 rounded-full bg-primary py-3.5 font-bold text-primary-foreground transition-colors hover:bg-copper-dark"
                  >
                    <Phone className="h-4 w-4" aria-hidden /> {BUSINESS.phoneDisplay}
                  </a>
                  <p className="mt-3 text-center text-sm text-slate-400">{BUSINESS.hours}</p>
                </div>
              </Reveal>

              <Reveal
                variant="right"
                delay={100}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Other services
                </p>
                <ul className="mt-3 divide-y divide-border">
                  {others.slice(0, 6).map((o) => (
                    <li key={o.slug}>
                      <Link
                        to="/services/$serviceSlug"
                        params={{ serviceSlug: o.slug }}
                        className="group flex items-center justify-between gap-3 py-3 text-[0.95rem] font-semibold text-foreground hover:text-copper"
                      >
                        {o.name}
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-copper"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      <ProcessSection />
      <FinishedWorkmanshipSection />
      <CoreServicesGridSection currentServiceSlug={service.slug} />
      <DedicatedCoverageSection />
      <CtaBand
        title="Ready when you are. Let’s get it booked in."
        lead="Prompt local service, transparent pricing and Gas Safe certified workmanship across South Wales."
        image={service.primaryImage}
      />
    </>
  );
}

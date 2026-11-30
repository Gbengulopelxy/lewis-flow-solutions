import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Star } from "lucide-react";
import { BUSINESS, SERVICES, REAL_IMAGES, SERVICE_CATEGORIES } from "@/lib/business-data";
import {
  altFor,
  pageHead,
  graph,
  localBusinessSchema,
  websiteSchema,
  webPageSchema,
  faqSchema,
} from "@/lib/seo";
import { HeroSlideshow, ParallaxImage, Reveal } from "@/components/motion";
import {
  CallButton,
  QuoteButton,
  Eyebrow,
  TrustBar,
  ServiceCard,
  ProcessSection,
  ParallaxStatementBand,
  FinishedWorkmanshipSection,
  DedicatedCoverageSection,
  GeneralFaqSection,
  CtaBand,
  DEFAULT_FAQS,
} from "@/components/SharedSections";

const TITLE =
  "Gas Safe Plumber & Heating Engineer in Swansea, Neath & Ammanford | L H Plumbing & Heating";
const DESCRIPTION =
  "Cwmllynfell-based Gas Safe heating engineers and bathroom fitters. Combi boilers from £1,600, boiler servicing, CP12 certificates, bathrooms, wetrooms and emergency plumbing across Swansea, Neath, Port Talbot & Ammanford. Call 01639 830810.";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      jsonLd: graph(
        localBusinessSchema(),
        websiteSchema(),
        webPageSchema("WebPage", "/", TITLE, DESCRIPTION, {
          primaryImageOfPage: REAL_IMAGES.bathroomTiled1,
        }),
        faqSchema("/", DEFAULT_FAQS),
      ),
    }),
  component: HomePage,
});

const HERO_IMAGES = [
  REAL_IMAGES.boilerInstall,
  "https://vibe.filesafe.space/1795802515574152404/assets/a757e7ba-7697-4531-ba9b-e32b2e7530ee.png",
  REAL_IMAGES.boilerService,
].map((src) => ({ src, alt: altFor(src, "Plumbing and heating work by L H Plumbing & Heating") }));

function HomePage() {
  return (
    <>
      {/* ------------------------------- HERO -------------------------------- */}
      <section className="relative isolate overflow-hidden bg-navy-dark text-white">
        <HeroSlideshow
          images={HERO_IMAGES}
          overlayClassName="bg-[linear-gradient(100deg,oklch(0.17_0.032_252/0.96)_0%,oklch(0.17_0.032_252/0.85)_42%,oklch(0.17_0.032_252/0.35)_100%)]"
        />
        <div className="bg-blueprint absolute inset-0 opacity-40" aria-hidden />

        <div className="relative mx-auto grid min-h-[calc(100svh-7rem)] max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-8 lg:col-span-7">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold backdrop-blur">
                <ShieldCheck className="h-4 w-4 text-copper-light" aria-hidden />
                Gas Safe Registered · Based in Cwmllynfell, SA9
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="font-display text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl lg:text-[5.25rem]">
                Gas Safe plumbing &amp; heating for{" "}
                <span className="italic text-copper-light">South Wales homes</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="max-w-xl text-lg leading-relaxed text-slate-200 sm:text-xl">
                New combi boilers from <strong className="text-white">£1,600</strong>, beautifully
                tiled bathrooms and dependable repairs across Swansea, Neath, Port Talbot and
                Ammanford, from a local family firm that answers the phone.
              </p>
            </Reveal>
            <Reveal delay={300} className="flex flex-wrap gap-3">
              <CallButton />
              <QuoteButton />
            </Reveal>
            <Reveal delay={400}>
              <ul className="flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-sm text-slate-300">
                <li>
                  <span className="block font-display text-2xl font-semibold text-white">
                    £1,600
                  </span>
                  Combi boilers from
                </li>
                <li>
                  <span className="block font-display text-2xl font-semibold text-white">
                    10 yrs
                  </span>
                  Warranties up to
                </li>
                <li>
                  <span className="block font-display text-2xl font-semibold text-white">
                    Mon–Sat
                  </span>
                  7:30am – 7:00pm
                </li>
              </ul>
            </Reveal>
          </div>

          {/* Real project photo card stack */}
          <div className="relative hidden lg:col-span-5 lg:block">
            <Reveal variant="unveil" delay={250}>
              <ParallaxImage
                src={REAL_IMAGES.bathroomTiled1}
                alt={altFor(REAL_IMAGES.bathroomTiled1, "Completed stone-tiled bathroom")}
                strength={0.16}
                priority
                className="ml-auto aspect-[3/4] w-[82%] rounded-[1.75rem] shadow-2xl shadow-black/40 ring-1 ring-white/10"
              />
            </Reveal>
            <Reveal variant="scale" delay={550} className="absolute -left-2 bottom-10 w-60">
              <div className="rounded-2xl bg-white p-5 text-navy-dark shadow-2xl">
                <div className="flex gap-0.5 text-copper" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-2 font-display text-lg font-semibold leading-snug">
                  Real bathroom, real customer, Cwmllynfell.
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Stripped out, tanked &amp; fully tiled.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ----------------------------- TRUST BAR ----------------------------- */}
      <div className="relative z-10 mx-auto -mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <TrustBar className="shadow-2xl shadow-navy/10 ring-1 ring-border" />
      </div>

      {/* ------------------------------ SERVICES ----------------------------- */}
      <section className="py-24 sm:py-32" aria-labelledby="services-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal className="max-w-2xl space-y-4">
              <Eyebrow>What we do</Eyebrow>
              <h2
                id="services-heading"
                className="font-display text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl"
              >
                Heating, bathrooms &amp; everyday plumbing,{" "}
                <span className="italic text-copper">done properly</span>
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Eleven core services, each backed by Gas Safe training and decades of Welsh trade
                experience.
              </p>
            </Reveal>
            <Link
              to="/services"
              className="inline-flex min-h-11 items-center gap-2 font-bold text-copper hover:underline"
            >
              View all services <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <div className="mt-16 space-y-20">
            {SERVICE_CATEGORIES.map((category) => {
              const list = SERVICES.filter((s) => s.category === category);
              return (
                <div key={category}>
                  <Reveal className="mb-8 flex items-center gap-4">
                    <h3 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
                      {category}
                    </h3>
                    <span className="h-px flex-1 bg-border" />
                    <span className="font-mono text-sm text-muted-foreground">
                      {String(list.length).padStart(2, "0")} services
                    </span>
                  </Reveal>
                  <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {list.map((s, i) => (
                      <li key={s.slug}>
                        <ServiceCard service={s} index={i} headingAs="h4" />
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --------------------------- PARALLAX BAND --------------------------- */}
      <ParallaxStatementBand />

      {/* ------------------------------ PROCESS ------------------------------ */}
      <ProcessSection />

      {/* ------------------------------- WORK -------------------------------- */}
      <FinishedWorkmanshipSection />

      {/* ------------------------------- AREAS ------------------------------- */}
      <DedicatedCoverageSection />

      {/* -------------------------------- FAQ -------------------------------- */}
      <GeneralFaqSection
        lead={`Clear answers about boilers from ${BUSINESS.startingPriceBoilers}, bathroom renovations and emergency callouts across South Wales.`}
      />

      {/* -------------------------------- CTA -------------------------------- */}
      <CtaBand />
    </>
  );
}

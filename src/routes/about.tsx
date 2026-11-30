import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Award, Wrench, Clock, MapPin } from "lucide-react";
import { BUSINESS, REAL_IMAGES } from "@/lib/business-data";
import {
  altFor,
  pageHead,
  graph,
  localBusinessSchema,
  webPageSchema,
  breadcrumbSchema,
  absoluteUrl,
} from "@/lib/seo";
import { ParallaxImage, Reveal } from "@/components/motion";
import {
  PageHero,
  CallButton,
  QuoteButton,
  Eyebrow,
  ProcessSection,
  ParallaxStatementBand,
  DedicatedCoverageSection,
  CoreServicesGridSection,
  CtaBand,
} from "@/components/SharedSections";

const PATH = "/about";
const TITLE = "About Us | Local Gas Safe Engineers in Cwmllynfell | L H Plumbing & Heating";
const DESCRIPTION =
  "Meet L H Plumbing & Heating (H Lewis Plumbing & Heating), a family-run Gas Safe registered plumbing, heating and bathroom firm based in Cwmllynfell, serving Swansea, Neath, Port Talbot and Ammanford.";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: PATH,
      image: REAL_IMAGES.bathroomTiled2,
      jsonLd: graph(
        localBusinessSchema(),
        webPageSchema("AboutPage", PATH, TITLE, DESCRIPTION, {
          breadcrumb: { "@id": `${absoluteUrl(PATH)}#breadcrumb` },
          mainEntity: { "@id": `${absoluteUrl("/")}#business` },
        }),
        breadcrumbSchema(PATH, [
          { name: "Home", path: "/" },
          { name: "About us", path: PATH },
        ]),
      ),
    }),
  component: AboutPage,
});

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Gas Safe certified",
    text: "All gas work is carried out to UK regulations and registered with building control.",
  },
  {
    icon: Award,
    title: "Transparent pricing",
    text: "Free surveys and fixed written quotes before any work starts. No surprise charges.",
  },
  {
    icon: Wrench,
    title: "One team, start to finish",
    text: "Plumbing, tiling and finishing handled by us, not passed around random subcontractors.",
  },
  {
    icon: Clock,
    title: "Punctual & reliable",
    text: "When we say we'll be there, we turn up, and we keep you updated at every stage.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Home", to: "/" }, { name: "About us" }]}
        eyebrow={`Based in ${BUSINESS.address.village} (${BUSINESS.address.postcode})`}
        title={
          <>
            Honest, local, <span className="italic text-copper-light">properly qualified</span>
          </>
        }
        lead="Known across the Swansea Valley as H Lewis Plumbing & Heating, we've built our reputation on straightforward honesty, Gas Safe engineering and immaculate bathroom tiling."
        images={[REAL_IMAGES.bathroomTiled2, REAL_IMAGES.boilerService].map((src) => ({
          src,
          alt: altFor(src, "Work by L H Plumbing & Heating"),
        }))}
      >
        <div className="flex flex-wrap gap-3">
          <CallButton />
          <QuoteButton />
        </div>
      </PageHero>

      {/* Story */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="relative lg:col-span-5">
            <Reveal variant="unveil">
              <ParallaxImage
                src={REAL_IMAGES.bathroomTiled1}
                alt={altFor(REAL_IMAGES.bathroomTiled1, "Stone-tiled bathroom")}
                strength={0.22}
                className="aspect-[3/4] rounded-[1.75rem] bg-secondary"
              />
            </Reveal>
            <Reveal
              variant="scale"
              delay={300}
              className="absolute -bottom-8 -right-4 w-40 sm:w-48"
            >
              <div className="rounded-2xl bg-black p-3 shadow-2xl ring-1 ring-copper/40">
                <img
                  src={REAL_IMAGES.logo}
                  alt={altFor(REAL_IMAGES.logo, "L H Plumbing & Heating logo")}
                  loading="lazy"
                  className="aspect-square w-full object-contain"
                />
              </div>
            </Reveal>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <Reveal className="space-y-5">
              <Eyebrow>Our story</Eyebrow>
              <h2 className="font-display text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl">
                Traditional pride, modern energy standards
              </h2>
            </Reveal>
            <Reveal delay={100} className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                Too often in the trades, homeowners get unreturned calls, vague quotes and rushed
                jobs. We work to a different standard: turn up on time, treat every home with
                respect, and leave pipework and tilework that will last for decades.
              </p>
              <p>
                From our base at {BUSINESS.address.street} in {BUSINESS.address.village}, we cover
                Swansea, Neath, Port Talbot, Ammanford and the Swansea Valley. Our work ranges from
                new Baxi and Worcester Bosch combi boilers (from {BUSINESS.startingPriceBoilers}) to
                full turnkey stone bathrooms, concealed plumbing and walk-in wetrooms.
              </p>
            </Reveal>
            <Reveal
              delay={200}
              className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-sm text-muted-foreground"
            >
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-copper" aria-hidden />
              <span>
                <strong className="text-foreground">{BUSINESS.name}</strong> (trading as{" "}
                {BUSINESS.tradingName}), {BUSINESS.address.street}, {BUSINESS.address.village},{" "}
                {BUSINESS.address.city} {BUSINESS.address.postcode} · {BUSINESS.phoneDisplay}
              </span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-section-sand py-24 sm:py-32" aria-labelledby="values-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-4">
            <Eyebrow>Our commitments</Eyebrow>
            <h2
              id="values-heading"
              className="font-display text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl"
            >
              What you can expect from us, every time
            </h2>
          </Reveal>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal
                as="li"
                key={v.title}
                delay={i * 100}
                className="rounded-2xl border border-border bg-card p-7"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-copper">
                  <v.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">
                  {v.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ParallaxStatementBand
        image="https://vibe.filesafe.space/1795802515574152404/assets/0d0e94fb-9a3b-4e82-9b0b-cd7cf94a4303.png"
        quote="We don't cut corners where you can't see."
        caption="High-spec copper · Pressure-tested joints · Secure waste routing"
      />
      <ProcessSection />
      <CoreServicesGridSection title="What we can do for you" />
      <DedicatedCoverageSection />
      <CtaBand />
    </>
  );
}

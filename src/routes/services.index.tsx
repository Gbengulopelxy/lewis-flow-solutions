import { createFileRoute } from "@tanstack/react-router";
import { BUSINESS, SERVICES, SERVICE_CATEGORIES, REAL_IMAGES } from "@/lib/business-data";
import {
  altFor,
  pageHead,
  graph,
  localBusinessSchema,
  webPageSchema,
  breadcrumbSchema,
  absoluteUrl,
} from "@/lib/seo";
import { Reveal } from "@/components/motion";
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

const PATH = "/services";
const TITLE = "Plumbing, Heating & Bathroom Services in South Wales | L H Plumbing & Heating";
const DESCRIPTION =
  "Gas Safe boiler installations from £1,600, boiler servicing, central heating, CP12 certificates, bathrooms, wetrooms, leak detection and emergency plumbing across Swansea, Neath, Port Talbot & Ammanford.";

const CATEGORY_INTRO: Record<string, string> = {
  "Gas & Heating":
    "Boiler installations, servicing, central heating and landlord gas safety certificates, all carried out by Gas Safe registered engineers.",
  Bathrooms:
    "Turnkey bathrooms and wetrooms: strip-out, tanking, first-fix plumbing and precision stone and porcelain tiling.",
  "General Plumbing":
    "Leaks, bursts, taps, toilets, radiators, showers and hot water. No job too small, and emergencies answered fast.",
};

export const Route = createFileRoute("/services/")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: PATH,
      image: REAL_IMAGES.boilerInstall,
      jsonLd: graph(
        localBusinessSchema(),
        webPageSchema("CollectionPage", PATH, TITLE, DESCRIPTION, {
          breadcrumb: { "@id": `${absoluteUrl(PATH)}#breadcrumb` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: SERVICES.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: s.name,
              url: absoluteUrl(`/services/${s.slug}`),
            })),
          },
        }),
        breadcrumbSchema(PATH, [
          { name: "Home", path: "/" },
          { name: "Services", path: PATH },
        ]),
      ),
    }),
  component: ServicesIndexPage,
});

function ServicesIndexPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Home", to: "/" }, { name: "Services" }]}
        eyebrow={`${BUSINESS.gasSafeNumber} · Local South Wales engineers`}
        title={
          <>
            Our plumbing, heating <span className="italic text-copper-light">&amp; bathroom</span>{" "}
            services
          </>
        }
        lead="From Gas Safe boiler installations and central heating to luxury stone bathrooms and everyday repairs, every service below has its own page with what's included, pricing guidance and FAQs."
        images={[
          REAL_IMAGES.boilerInstall,
          REAL_IMAGES.centralHeating,
          REAL_IMAGES.bathroomTiled2,
        ].map((src) => ({ src, alt: altFor(src, "Plumbing and heating service") }))}
      >
        <div className="flex flex-wrap gap-3">
          <CallButton />
          <QuoteButton />
        </div>
      </PageHero>

      {/* Category jump links */}
      <nav
        aria-label="Service categories"
        className="z-30 border-b border-border bg-background/90 backdrop-blur-xl md:sticky md:top-[var(--header-h,73px)]"
      >
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {SERVICE_CATEGORIES.map((c) => (
            <li key={c}>
              <a
                href={`#${c.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                onClick={(e) => {
                  // Scroll explicitly so the router doesn't swallow the in-page jump
                  const id = c.toLowerCase().replace(/[^a-z]+/g, "-");
                  const target = document.getElementById(id);
                  if (!target) return;
                  e.preventDefault();
                  const offset = window.innerWidth >= 768 ? 150 : 90; // compact header (+ chip bar on desktop)
                  window.scrollTo({
                    top: target.getBoundingClientRect().top + window.scrollY - offset,
                    behavior: "smooth",
                  });
                  history.replaceState(null, "", `#${id}`);
                }}
                className="block whitespace-nowrap rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-copper hover:text-copper"
              >
                {c}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-24 px-4 sm:px-6 lg:px-8">
          {SERVICE_CATEGORIES.map((category) => {
            const list = SERVICES.filter((s) => s.category === category);
            const id = category.toLowerCase().replace(/[^a-z]+/g, "-");
            return (
              <div key={category} id={id} className="scroll-mt-24 md:scroll-mt-40">
                <Reveal className="mb-10 grid gap-4 md:grid-cols-12 md:items-end">
                  <div className="md:col-span-7">
                    <Eyebrow>{String(list.length).padStart(2, "0")} services</Eyebrow>
                    <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl">
                      {category}
                    </h2>
                  </div>
                  <p className="text-lg leading-relaxed text-muted-foreground md:col-span-5">
                    {CATEGORY_INTRO[category]}
                  </p>
                </Reveal>
                <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {list.map((s, i) => (
                    <li key={s.slug}>
                      <ServiceCard service={s} index={i} />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <ProcessSection />
      <FinishedWorkmanshipSection />
      <GeneralFaqSection title="Plumbing, heating & bathroom FAQs" />
      <DedicatedCoverageSection />
      <CtaBand
        title="Not sure which service you need?"
        lead="Call L H Plumbing & Heating and talk it through with an engineer. Honest advice, even if the answer is a simple fix."
        image={REAL_IMAGES.boilerService}
      />
    </>
  );
}

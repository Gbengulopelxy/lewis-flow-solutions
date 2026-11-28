import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { LOCATIONS, BUSINESS, SERVICES, REAL_IMAGES } from "@/lib/business-data";
import { Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  MapPin,
  Phone,
  ArrowRight,
  CheckCircle2,
  Flame,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  FinishedWorkmanshipSection,
  DedicatedCoverageSection,
  CoreServicesGridSection,
  GeneralFaqSection,
} from "@/components/SharedSections";

export const Route = createFileRoute("/locations/$locationSlug")({
  loader: ({ params }) => {
    const location = LOCATIONS.find((l) => l.slug === params.locationSlug);
    if (!location) {
      throw notFound();
    }
    return { location };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.location) {
      return {
        meta: [
          { title: "Location Not Found | L H Plumbing & Heating" },
          { name: "description", content: "The requested service location could not be found." },
        ],
      };
    }
    const { location } = loaderData;
    return {
      meta: [
        { title: `Plumber & Heating Engineer in ${location.name} | L H Plumbing & Heating` },
        {
          name: "description",
          content: `${location.headline}. Certified Gas Safe heating engineer, boiler installations from £1,600 and bathroom repairs in ${location.name} (${location.postcodes.join(", ")}). Call 01639 830810.`,
        },
        { property: "og:title", content: `Plumber & Heating Engineer in ${location.name}` },
        {
          property: "og:description",
          content: `Local Gas Safe heating services, combi boiler upgrades and bathroom suites across ${location.name} and surrounding areas.`,
        },
        { property: "og:image", content: location.images[0] },
        { name: "twitter:image", content: location.images[0] },
      ],
    };
  },
  component: LocationDetailPage,
});

function LocationDetailPage() {
  const { location } = Route.useLoaderData();
  const slides = location.images;
  const [currentSlide, setCurrentSlide] = useState(0);

  // 4-second automatic carousel cycling of location imagery
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="bg-background">
      {/* Location Hero — full-bleed background carousel of unique local imagery */}
      <section className="relative min-h-[72vh] flex items-center overflow-hidden bg-navy-dark">
        {/* Background carousel images */}
        <div className="absolute inset-0">
          {slides.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={img}
                alt={`${location.name} local scenery`}
                className="w-full h-full object-cover object-center"
              />
              {/* Lighter overlays for brightness while keeping text legible — no glass */}
              <div className="absolute inset-0 bg-navy-dark/45" />
              <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/70 via-navy-dark/40 to-navy-dark/15" />
            </div>
          ))}
        </div>

        {/* Slide progress ticks */}
        <div className="absolute top-0 inset-x-0 z-30 flex h-1.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`flex-1 transition-all duration-300 ${
                idx === currentSlide ? "bg-copper" : "bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        {/* Carousel arrows */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 items-center justify-center bg-navy-dark/70 border border-slate-600 text-white hover:bg-copper hover:border-copper transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 items-center justify-center bg-navy-dark/70 border border-slate-600 text-white hover:bg-copper hover:border-copper transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Hero content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-amber-300 uppercase tracking-wider mb-8">
            <Link to="/" className="hover:underline text-slate-300">
              Home
            </Link>
            <span>/</span>
            <span>Areas Covered</span>
            <span>/</span>
            <span className="text-amber-300">{location.name}</span>
          </div>

          <div className="max-w-3xl space-y-7 w-full flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded bg-navy text-sm font-bold text-amber-300 border border-slate-700">
              <MapPin className="w-5 h-5 text-copper" />
              <span>
                Coverage: {location.postcodes.join(", ")} • {location.county}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[0.95]">
              Plumber & Heating Engineer in {location.name}
            </h1>

            <p className="text-2xl sm:text-3xl font-bold text-amber-300/90 font-display">
              {location.headline}
            </p>

            <p className="text-lg sm:text-xl text-slate-100 leading-relaxed max-w-2xl">
              {location.intro}
            </p>

            <div className="pt-2 flex flex-wrap gap-4 items-center justify-center">
              <a
                href={`tel:${BUSINESS.phone}`}
                className="inline-flex items-center gap-2 px-7 py-4 rounded bg-primary text-primary-foreground font-bold text-base uppercase tracking-wider hover:bg-copper-dark transition-all shadow-xl"
              >
                <Phone className="w-5 h-5" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded bg-card text-foreground font-bold text-base uppercase tracking-wider hover:bg-secondary transition-all shadow-xl"
              >
                <span>Request Local Estimate</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Active slide caption */}
        <div className="absolute bottom-0 inset-x-0 z-20 bg-navy-dark/90 border-t border-slate-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-3 min-w-0">
              <div className="inline-block px-2 py-0.5 bg-copper text-white text-[10px] font-bold uppercase tracking-wider shrink-0">
                {location.name} • Local View
              </div>
              <div className="text-[11px] font-mono font-bold text-slate-300 shrink-0">
                {currentSlide + 1} / {slides.length}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Services Detailed Section */}
      <section className="py-16 sm:py-24 bg-section-copper-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-10">
              <div className="space-y-5">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground tracking-tight">
                  Regular Plumbing & Heating Work in {location.name}
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Whether you are a homeowner experiencing low shower pressure, a landlord requiring
                  an annual Gas Safe certificate (CP12), or planning a luxury bathroom overhaul, L H
                  Plumbing & Heating provides honest, punctual, and skilled service without inflated
                  travel fees.
                </p>
              </div>

              {/* Common Services in Area */}
              <div className="bg-card border border-border p-6 sm:p-8 space-y-6">
                <h3 className="font-display font-bold text-xl text-foreground uppercase tracking-wide">
                  Top Requested Services in {location.name}:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {location.commonServices.map((serviceName, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-4 bg-secondary/50 border border-border text-base font-semibold text-foreground"
                    >
                      <CheckCircle2 className="w-5 h-5 text-copper shrink-0" />
                      <span>{serviceName}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Local Landmarks / Proximity Note */}
              <div className="p-6 sm:p-8 bg-secondary border border-border space-y-4">
                <h3 className="font-display font-bold text-lg text-foreground flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-copper" />
                  <span>Key Landmarks & Neighbourhoods We Frequent Around {location.name}</span>
                </h3>
                <p className="text-base text-muted-foreground">
                  Our vans are regularly spotted carrying out boiler replacements and bathroom
                  tiling across:
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {location.localLandmarks.map((landmark, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-card text-foreground border border-border text-sm font-semibold"
                    >
                      {landmark}
                    </span>
                  ))}
                </div>
              </div>

              {/* Our Service Links */}
              <div className="space-y-5 pt-4">
                <h3 className="font-display font-extrabold text-3xl text-foreground tracking-tight">
                  Available Services in {location.name}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {SERVICES.map((s) => (
                    <div
                      key={s.slug}
                      className="bg-card border border-border p-5 space-y-3 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-1.5 text-copper text-sm font-bold uppercase mb-1">
                          <Flame className="w-4 h-4" />
                          <span>Certified Work</span>
                        </div>
                        <h4 className="font-display font-bold text-lg text-foreground">{s.name}</h4>
                        <p className="text-sm text-muted-foreground mt-2 line-clamp-3">
                          {s.shortDesc}
                        </p>
                      </div>
                      <Link
                        to="/services/$serviceSlug"
                        params={{ serviceSlug: s.slug }}
                        className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline pt-2"
                      >
                        <span>View {s.name}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-navy text-white p-6 sm:p-7 border border-navy-dark space-y-5">
                <div className="text-sm font-bold uppercase tracking-wider text-amber-300">
                  Direct South Wales Helpline
                </div>
                <h4 className="font-display font-bold text-2xl text-white">
                  Need a Plumber in {location.name}?
                </h4>
                <p className="text-base text-slate-300 leading-relaxed">
                  Call L H Plumbing & Heating now on 01639 830810 for prompt answers, booking dates,
                  and emergency assistance.
                </p>
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="w-full py-3.5 px-4 rounded bg-primary text-primary-foreground font-bold text-base uppercase tracking-wider text-center flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors shadow-sm"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
              </div>

              {/* Other Locations */}
              <div className="bg-card border border-border p-6 space-y-4">
                <h4 className="font-display font-bold text-base uppercase tracking-wider text-foreground">
                  Explore Other Service Areas
                </h4>
                <div className="space-y-2">
                  {LOCATIONS.filter((l) => l.slug !== location.slug).map((other) => (
                    <Link
                      key={other.slug}
                      to="/locations/$locationSlug"
                      params={{ locationSlug: other.slug }}
                      className="block p-3.5 rounded border border-border hover:bg-secondary hover:border-primary transition-all text-base font-semibold text-foreground group"
                    >
                      <div className="flex items-center justify-between">
                        <span>{other.name}</span>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Finished Workmanship Standards Section */}
      <FinishedWorkmanshipSection
        title={`Finished Workmanship Standards in ${location.name}`}
        subtitle={`Take a look at actual customer projects completed by L H Plumbing & Heating for properties across ${location.name} and the South Wales valleys.`}
      />

      {/* Core Services Section */}
      <CoreServicesGridSection
        title={`Plumbing & Heating Services Available in ${location.name}`}
        subtitle={`Every service is backed by accredited Gas Safe training, guaranteed workmanship, and local dispatch to ${location.name}.`}
      />

      {/* Frequently Asked Questions Section */}
      <GeneralFaqSection
        title={`Frequently Asked Questions for ${location.name}`}
        subtitle={`Common questions from homeowners and landlords in ${location.name} (${location.postcodes.join(", ")})`}
        faqs={[
          {
            q: `How quickly can you attend an emergency in ${location.name}?`,
            a: `Because we are based locally in Cwmllynfell, we can reach customers across ${location.name} quickly. Call us directly on 01639 830810 for emergency priority assistance.`,
          },
          {
            q: `Do you charge travel fees to ${location.name}?`,
            a: `No. ${location.name} is in our core South Wales coverage area. We do not charge travel surcharges or inflated valley callout rates.`,
          },
          {
            q: `Can you supply and install a new boiler in ${location.name}?`,
            a: `Yes, we install energy-efficient combi boilers from £1,600 across ${location.name}, complete with manufacturer warranties of up to 10 years and full Gas Safe benchmark registration.`,
          },
          {
            q: `Do you fit complete bathrooms and wetrooms in ${location.name}?`,
            a: `Yes, from full rip-out to high-specification stone tiling and precision sanitaryware fitting, we manage the entire bathroom installation from start to finish.`,
          },
        ]}
      />

      {/* Other Areas Covered Section */}
      <DedicatedCoverageSection currentLocationSlug={location.slug} />

      {/* Final Local CTA */}
      <section className="bg-navy-dark text-white py-16 sm:py-20 border-t border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-navy text-sm font-bold text-amber-300 border border-slate-700">
            <Flame className="w-4 h-4 text-copper" />
            <span>Gas Safe Registered • Free Estimates for {location.name}</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white max-w-3xl mx-auto leading-tight">
            Book L H Plumbing & Heating for work in {location.name}
          </h2>

          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Get an honest, written quotation for your boiler replacement, bathroom renovation, or
            plumbing repair with no obligation.
          </p>

          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <a
              href={`tel:${BUSINESS.phone}`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-display font-bold text-base uppercase tracking-wider hover:bg-copper-dark transition-all shadow-lg"
            >
              <Phone className="w-5 h-5" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-card text-foreground font-display font-bold text-base uppercase tracking-wider hover:bg-secondary transition-all"
            >
              <span>Request Free Estimate</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  ShieldCheck,
  Phone,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Flame,
} from "lucide-react";
import { GeneralFaqSection } from "@/components/SharedSections";
import {
  BUSINESS,
  SERVICES,
  LOCATIONS,
  REAL_IMAGES,
  HERO_SLIDES,
  SERVICE_CATEGORIES,
} from "@/lib/business-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "L H Plumbing & Heating | Gas Safe Engineer Swansea, Neath & Ammanford",
      },
      {
        name: "description",
        content:
          "Cwmllynfell based Gas Safe heating engineers & luxury bathroom fitters. Boilers from £1,600, full stone tiling & general plumbing across Swansea, Neath, Ammanford. Call 01639 830810.",
      },
      {
        property: "og:title",
        content: "L H Plumbing & Heating | Gas Safe Heating & Bathrooms",
      },
      {
        property: "og:description",
        content:
          "Quality combi boilers from £1,600, precision stone bathrooms, and emergency plumbing across South Wales.",
      },
      { property: "og:image", content: REAL_IMAGES.bathroomTiled1 },
      { name: "twitter:image", content: REAL_IMAGES.bathroomTiled1 },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // 4-second automatic carousel cycling as requested
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <div className="bg-background">
      {/*
        HERO SECTION:
        Full-bleed background carousel of real photography changing every 4 seconds.
        Big confident type overlaid. NO gradient text, NO glass card.
      */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-navy-dark">
        {/* Background carousel images */}
        <div className="absolute inset-0">
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-center"
              />
              {/* Lighter overlay for brightness while keeping text legible (solid, no glass) */}
              <div className="absolute inset-0 bg-navy-dark/45" />
              <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/70 via-navy-dark/30 to-transparent" />
            </div>
          ))}
        </div>

        {/* Slide progress ticks at top */}
        <div className="absolute top-0 inset-x-0 z-30 flex h-1.5">
          {HERO_SLIDES.map((_, idx) => (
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
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full flex flex-col items-center text-center">
          <div className="max-w-3xl space-y-8 w-full flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-navy-dark/90 border border-slate-600 text-sm font-bold text-amber-300">
              <ShieldCheck className="w-5 h-5 text-copper" />
              <span>{BUSINESS.gasSafeNumber} • South Wales Specialist</span>
            </div>

            <h1 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white leading-[0.95]">
              PLUMBING & HEATING DONE RIGHT.
            </h1>

            <p className="text-xl sm:text-3xl text-slate-100 leading-relaxed font-normal max-w-2xl">
              Gas Safe heating installations from £1,600, immaculate stone bathrooms, and dependable
              general plumbing across Cwmllynfell, Swansea, Neath & Ammanford.
            </p>

            {/* Direct Actions */}
            <div className="pt-2 flex flex-wrap gap-4 items-center justify-center">
              <a
                href={`tel:${BUSINESS.phone}`}
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-display font-bold text-base uppercase tracking-wider hover:bg-copper-dark transition-all shadow-xl"
              >
                <Phone className="w-5 h-5" />
                <span>Call Huw: {BUSINESS.phoneDisplay}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-card text-foreground font-display font-bold text-base uppercase tracking-wider hover:bg-secondary transition-all shadow-xl"
              >
                <span>Request Free Quote</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Verified Trust Strip */}
            <div className="pt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl border-t border-white/20">
              <div className="space-y-1 pt-5 text-center">
                <div className="font-bold text-amber-300 text-base">Gas Safe Registered</div>
                <div className="text-slate-300 text-sm">Domestic Gas Certified</div>
              </div>
              <div className="space-y-1 pt-5 text-center">
                <div className="font-bold text-amber-300 text-base">Boilers From £1,600</div>
                <div className="text-slate-300 text-sm">Baxi & Worcester Bosch</div>
              </div>
              <div className="space-y-1 pt-5 text-center">
                <div className="font-bold text-amber-300 text-base">Cwmllynfell Base</div>
                <div className="text-slate-300 text-sm">Serving South Wales</div>
              </div>
            </div>
          </div>
        </div>

        {/* Active slide caption (bottom) */}
        <div className="absolute bottom-0 inset-x-0 z-20 bg-navy-dark/90 border-t border-slate-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="inline-block px-2 py-0.5 bg-copper text-white text-[10px] font-bold uppercase tracking-wider shrink-0">
                {HERO_SLIDES[currentSlide]?.tag}
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-sm text-white truncate">
                  {HERO_SLIDES[currentSlide]?.title}
                </div>
                <div className="text-xs text-slate-300 truncate hidden sm:block">
                  {HERO_SLIDES[currentSlide]?.subtitle}
                </div>
              </div>
            </div>
            <div className="text-[11px] font-mono font-bold text-slate-300 shrink-0">
              {currentSlide + 1} / {HERO_SLIDES.length}
            </div>
          </div>
        </div>
      </section>

      {/*
        SERVICES SECTION:
        Clean, confident editorial layout grouped by category.
        NO rows of 3 icon cards!
      */}
      <section className="py-16 sm:py-24 bg-section-copper-warm border-b border-copper/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="text-sm font-bold uppercase tracking-wider text-copper">
                Dedicated Service Expertise
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-foreground tracking-tight">
                Our Services
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground">
                Each service is backed by accredited Gas Safe training, decades of practical Welsh
                trade experience, and its own dedicated page with FAQs.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary hover:underline"
            >
              <span>View all services</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Grouped by category */}
          <div className="space-y-14">
            {SERVICE_CATEGORIES.map((category) => {
              const catServices = SERVICES.filter((s) => s.category === category);
              if (catServices.length === 0) return null;
              return (
                <div key={category} className="space-y-6">
                  <div className="flex items-center gap-3">
                    <Flame className="w-5 h-5 text-copper" />
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-foreground tracking-tight">
                      {category}
                    </h3>
                    <div className="flex-1 h-px bg-border" />
                    <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
                      {catServices.length} {catServices.length === 1 ? "service" : "services"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {catServices.map((service) => (
                      <Link
                        key={service.slug}
                        to="/services/$serviceSlug"
                        params={{ serviceSlug: service.slug }}
                        className="group bg-card border-2 border-border overflow-hidden flex flex-col hover:border-copper transition-colors"
                      >
                        <div className="relative h-56 overflow-hidden bg-slate-100">
                          <img
                            src={service.primaryImage}
                            alt={service.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-6 space-y-3 flex-1 flex flex-col">
                          <h4 className="font-display font-extrabold text-xl text-foreground tracking-tight">
                            {service.name}
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
                            {service.shortDesc}
                          </p>
                          {service.pricingNote && (
                            <div className="text-sm font-semibold text-copper">
                              {service.pricingNote}
                            </div>
                          )}
                          <div className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary pt-1">
                            <span>Explore & FAQs</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/*
        WORK GALLERY / PROOF SECTION:
        Bold real photography showcasing authentic customer installations
      */}
      <section className="py-16 sm:py-24 bg-section-navy-soft border-b border-navy/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-4">
            <div className="text-sm font-bold uppercase tracking-wider text-copper">
              Real Craftsmanship • No Stock Photography
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-foreground tracking-tight">
              Real Work Completed Across South Wales
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground">
              Take a look at actual projects completed by Huw Lewis, from high-specification natural
              stone bathroom tiling to first-fix copper plumbing preparations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card border-2 border-border overflow-hidden flex flex-col hover:border-copper transition-colors shadow-sm">
              <div className="relative h-80 sm:h-96 w-full overflow-hidden bg-slate-100">
                <img
                  src={REAL_IMAGES.bathroomTiled1}
                  alt="Full stone bathroom with vertical mosaic band"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-3 py-1 bg-navy text-white text-xs font-bold uppercase tracking-wider">
                  Cwmllynfell Installation
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-extrabold text-xl text-foreground tracking-tight">
                    Master Bath Stone Tiling & Concealed Valve
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                    Complete strip-out, tanking system, floor-to-ceiling tiling with integrated
                    mosaic focal feature and chrome shower mixer.
                  </p>
                </div>
                <div className="pt-3 border-t border-border flex items-center gap-2 text-xs font-bold text-copper uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Finished & Signed Off</span>
                </div>
              </div>
            </div>

            <div className="bg-card border-2 border-border overflow-hidden flex flex-col hover:border-copper transition-colors shadow-sm">
              <div className="relative h-80 sm:h-96 w-full overflow-hidden bg-slate-100">
                <img
                  src={REAL_IMAGES.bathroomTiled2}
                  alt="Modern WC and sink suite with tiled finish"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-3 py-1 bg-navy text-white text-xs font-bold uppercase tracking-wider">
                  Swansea Valley Project
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-extrabold text-xl text-foreground tracking-tight">
                    Complete Bathroom Suite & Neutral Stone Tiling
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                    Close-coupled dual-flush toilet, fitted bath surround, and precision cut stone
                    tiles around all window reveals and architraves.
                  </p>
                </div>
                <div className="pt-3 border-t border-border flex items-center gap-2 text-xs font-bold text-copper uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Finished & Signed Off</span>
                </div>
              </div>
            </div>

            <div className="bg-card border-2 border-border overflow-hidden flex flex-col hover:border-copper transition-colors shadow-sm">
              <div className="relative h-80 sm:h-96 w-full overflow-hidden bg-slate-100">
                <img
                  src={REAL_IMAGES.bathroomProgress}
                  alt="Pipework and plumbing layout under bath"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-3 py-1 bg-navy text-white text-xs font-bold uppercase tracking-wider">
                  First-Fix Engineering
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-extrabold text-xl text-foreground tracking-tight">
                    Behind the Walls: Solid Pipework & Waste
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                    We don’t cut corners where you can’t see. High-spec copper lines,
                    pressure-tested joints, and secure waste routing prevent future leaks.
                  </p>
                </div>
                <div className="pt-3 border-t border-border flex items-center gap-2 text-xs font-bold text-copper uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Pressure Tested 100%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 p-6 bg-card border border-border flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="space-y-1 text-center sm:text-left">
              <div className="font-display font-bold text-lg text-foreground">
                Want to see more of our regular updates and customer posts?
              </div>
              <p className="text-sm text-muted-foreground">
                Follow our official Facebook page for job updates, boiler installations, and
                bathroom before-and-afters.
              </p>
            </div>
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-white text-sm font-bold uppercase tracking-wider hover:bg-navy-dark transition-colors shrink-0"
            >
              <span>Visit Facebook Page</span>
              <ArrowRight className="w-4 h-4 text-copper" />
            </a>
          </div>
        </div>
      </section>

      {/*
        AREAS COVERED SECTION:
        Dedicated page for each location
      */}
      <section className="py-16 sm:py-24 bg-section-amber-wash border-b border-copper/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-4">
            <div className="text-sm font-bold uppercase tracking-wider text-copper">
              Local South Wales Service
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-foreground tracking-tight">
              Dedicated Coverage Across Five Major Locations
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground">
              Based at 17 Samuels Road in Cwmllynfell (SA9 2GT), we offer fast local dispatch with
              zero inflated travel surcharges. Click any location below to view local service
              details.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOCATIONS.map((loc) => (
              <div
                key={loc.slug}
                className="bg-card border-2 border-border p-6 flex flex-col justify-between space-y-4 hover:border-slate-500 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold uppercase text-copper flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      <span>{loc.county}</span>
                    </span>
                    <span className="text-sm font-mono font-semibold px-2 py-1 bg-secondary text-foreground">
                      {loc.postcodes[0]}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-2xl text-foreground">
                    {loc.name}
                  </h3>

                  <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                    {loc.intro}
                  </p>
                </div>

                <div className="pt-3 border-t border-border">
                  <Link
                    to="/locations/$locationSlug"
                    params={{ locationSlug: loc.slug }}
                    className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary hover:underline"
                  >
                    <span>View {loc.name} Page</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}

            {/* Quick Contact Card in Grid */}
            <div className="bg-navy text-white p-6 flex flex-col justify-between border-2 border-navy-dark">
              <div className="space-y-4">
                <div className="text-sm font-bold uppercase tracking-wider text-amber-300">
                  Not sure if we cover you?
                </div>
                <h3 className="font-display font-bold text-2xl text-white">
                  Give Huw a Quick Call
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  We regularly accommodate jobs across the valleys and surrounding communities. Call
                  01639 830810 for quick availability.
                </p>
              </div>

              <div className="pt-4">
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="w-full text-center py-3.5 px-4 bg-primary text-primary-foreground font-display font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated FAQ Section on Homepage */}
      <GeneralFaqSection
        title="Frequently Asked Questions"
        subtitle="Clear answers about our boiler installations from £1,600, bathroom renovations, and emergency response across South Wales."
      />

      {/*
        FINAL CTA BANNER
      */}
      <section className="bg-navy-dark text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-navy text-sm font-bold text-amber-300 border border-slate-700 mx-auto">
            <ShieldCheck className="w-5 h-5 text-copper" />
            <span>Gas Safe Registered • Free Written Quotes • Established Trade</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white max-w-3xl mx-auto leading-tight">
            Ready to replace your boiler, transform your bathroom, or fix a leak?
          </h2>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto">
            Contact Huw Lewis at L H Plumbing & Heating today. Prompt local service, transparent
            pricing, and guaranteed work.
          </p>

          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <a
              href={`tel:${BUSINESS.phone}`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-display font-bold text-base uppercase tracking-wider hover:bg-copper-dark transition-all shadow-lg"
            >
              <Phone className="w-5 h-5" />
              <span>Call Huw on {BUSINESS.phoneDisplay}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-card text-foreground font-display font-bold text-base uppercase tracking-wider hover:bg-secondary transition-all"
            >
              <span>Get Free Estimate</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

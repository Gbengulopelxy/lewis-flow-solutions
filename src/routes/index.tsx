import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  ShieldCheck,
  Phone,
  Flame,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  Sparkles,
  Award,
} from "lucide-react";
import { BUSINESS, SERVICES, LOCATIONS, REAL_IMAGES, HERO_SLIDES } from "@/lib/business-data";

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
        Bold typography, 5-picture carousel changing every 4 seconds,
        NO gradient text, NO glass card, confident real photography.
      */}
      <section className="relative bg-navy-dark text-white border-b-4 border-copper overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Hero Statement */}
            <div className="lg:col-span-7 space-y-6 z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-navy text-xs font-bold text-amber-300 border border-slate-700">
                <ShieldCheck className="w-4 h-4 text-copper" />
                <span>{BUSINESS.gasSafeNumber} • South Wales Specialist</span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight text-white leading-none">
                PLUMBING &amp; HEATING DONE RIGHT.
              </h1>

              <p className="text-lg sm:text-xl text-slate-200 leading-relaxed font-normal max-w-2xl">
                Gas Safe heating installations from £1,600, immaculate stone bathrooms, and
                dependable general plumbing across Cwmllynfell, Swansea, Neath &amp; Ammanford.
              </p>

              {/* Direct Actions */}
              <div className="pt-2 flex flex-wrap gap-4 items-center">
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded bg-primary text-primary-foreground font-display font-bold text-sm uppercase tracking-wider hover:bg-primary/90 transition-all shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call Huw: {BUSINESS.phoneDisplay}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded bg-card text-foreground font-display font-bold text-sm uppercase tracking-wider hover:bg-secondary transition-all"
                >
                  <span>Request Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Verified Trust Strip */}
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-800 text-xs">
                <div className="space-y-0.5">
                  <div className="font-bold text-amber-300">Gas Safe Registered</div>
                  <div className="text-slate-400">Domestic Gas Certified</div>
                </div>
                <div className="space-y-0.5">
                  <div className="font-bold text-amber-300">Boilers From £1,600</div>
                  <div className="text-slate-400">Baxi &amp; Worcester Bosch</div>
                </div>
                <div className="space-y-0.5 col-span-2 sm:col-span-1">
                  <div className="font-bold text-amber-300">Cwmllynfell Base</div>
                  <div className="text-slate-400">Serving South Wales</div>
                </div>
              </div>
            </div>

            {/* Right Hero: Real Photography Carousel (Every 4 seconds) */}
            <div className="lg:col-span-5 relative">
              <div className="border-4 border-slate-800 bg-black shadow-2xl relative overflow-hidden h-[420px] sm:h-[480px]">
                {HERO_SLIDES.map((slide, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      index === currentSlide
                        ? "opacity-100 z-10"
                        : "opacity-0 pointer-events-none z-0"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover object-center"
                    />

                    {/* Confident Caption Panel (Solid opaque styling, NO glass card) */}
                    <div className="absolute bottom-0 inset-x-0 bg-navy-dark/95 border-t border-slate-800 p-4 space-y-1">
                      <div className="inline-block px-2 py-0.5 bg-copper text-white text-[10px] font-bold uppercase tracking-wider">
                        {slide.tag}
                      </div>
                      <div className="font-display font-bold text-sm text-white">{slide.title}</div>
                      <div className="text-xs text-slate-300 line-clamp-2">{slide.subtitle}</div>
                    </div>
                  </div>
                ))}

                {/* Carousel Controls */}
                <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-navy-dark/90 px-2 py-1 border border-slate-700">
                  <button
                    onClick={prevSlide}
                    aria-label="Previous Slide"
                    className="p-1 hover:text-amber-300 text-white transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] font-mono font-bold text-slate-300 px-1">
                    {currentSlide + 1} / {HERO_SLIDES.length}
                  </span>
                  <button
                    onClick={nextSlide}
                    aria-label="Next Slide"
                    className="p-1 hover:text-amber-300 text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Auto slide indicator progress ticks */}
                <div className="absolute top-0 inset-x-0 z-20 flex h-1 bg-slate-900">
                  {HERO_SLIDES.map((_, idx) => (
                    <div
                      key={idx}
                      className={`flex-1 transition-all duration-300 ${
                        idx === currentSlide ? "bg-copper" : "bg-transparent"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 
        SERVICES SECTION:
        Clean, confident editorial layout.
        NO rows of 3 icon cards!
      */}
      <section className="py-16 sm:py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-copper">
                Dedicated Service Expertise
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground tracking-tight">
                Our Three Core Specialisms
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Each service is backed by accredited Gas Safe training, decades of practical Welsh
                trade experience, and our dedicated individual service pages with FAQs.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
            >
              <span>Get advice on your property</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Asymmetric alternating editorial layout (NOT icon cards) */}
          <div className="space-y-12">
            {SERVICES.map((service, index) => {
              const isEven = index % 2 === 1;
              return (
                <div
                  key={service.slug}
                  className="bg-card border-2 border-border p-6 sm:p-10 shadow-xs hover:border-slate-400 transition-colors"
                >
                  <div
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                      isEven ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Visual Preview */}
                    <div className={`lg:col-span-5 ${isEven ? "lg:order-2" : ""}`}>
                      <div className="border-2 border-border bg-slate-100 overflow-hidden relative">
                        <img
                          src={service.primaryImage}
                          alt={service.name}
                          className="w-full h-72 sm:h-80 object-cover"
                        />
                        <div className="absolute top-3 left-3 bg-navy-dark text-white px-2.5 py-1 text-xs font-bold uppercase tracking-wider">
                          Service 0{index + 1}
                        </div>
                      </div>
                    </div>

                    {/* Textual & Scope Content */}
                    <div className={`lg:col-span-7 space-y-4 ${isEven ? "lg:order-1" : ""}`}>
                      <div className="text-xs font-bold text-copper uppercase tracking-wider flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5" />
                        <span>Professional South Wales Trade</span>
                      </div>

                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-foreground tracking-tight">
                        {service.name}
                      </h3>

                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {service.fullDesc}
                      </p>

                      {/* Bullet Highlights */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                        {service.features.slice(0, 4).map((f, fIdx) => (
                          <div
                            key={fIdx}
                            className="flex items-center gap-2 text-xs font-semibold text-foreground"
                          >
                            <CheckCircle2 className="w-4 h-4 text-copper shrink-0" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>

                      {service.pricingNote && (
                        <div className="p-3 bg-secondary border border-border text-xs font-medium text-foreground">
                          {service.pricingNote}
                        </div>
                      )}

                      <div className="pt-2 flex flex-wrap gap-4 items-center">
                        <Link
                          to="/services/$serviceSlug"
                          params={{ serviceSlug: service.slug }}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded bg-primary text-primary-foreground font-display font-bold text-xs uppercase tracking-wider hover:bg-primary/90 transition-all"
                        >
                          <span>Explore {service.name} &amp; FAQs</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <a
                          href={`tel:${BUSINESS.phone}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground hover:text-primary transition-colors py-2"
                        >
                          <Phone className="w-3.5 h-3.5 text-copper" />
                          <span>Call Huw: {BUSINESS.phoneDisplay}</span>
                        </a>
                      </div>
                    </div>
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
      <section className="py-16 sm:py-24 bg-secondary/50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-copper">
              Real Craftsmanship • No Stock Photography
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground tracking-tight">
              Real Work Completed Across South Wales
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Take a look at actual projects completed by Huw Lewis, from high-specification natural
              stone bathroom tiling to first-fix copper plumbing preparations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card border-2 border-border p-4 space-y-3">
              <div className="overflow-hidden border border-border h-72">
                <img
                  src={REAL_IMAGES.bathroomTiled1}
                  alt="Full stone bathroom with vertical mosaic band"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase text-copper">
                  Cwmllynfell Installation
                </div>
                <h4 className="font-display font-bold text-base text-foreground">
                  Master Bath Stone Tiling &amp; Concealed Valve
                </h4>
                <p className="text-xs text-muted-foreground">
                  Complete strip-out, tanking system, floor-to-ceiling tiling with integrated mosaic
                  focal feature and chrome shower mixer.
                </p>
              </div>
            </div>

            <div className="bg-card border-2 border-border p-4 space-y-3">
              <div className="overflow-hidden border border-border h-72">
                <img
                  src={REAL_IMAGES.bathroomTiled2}
                  alt="Modern WC and sink suite with tiled finish"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase text-copper">
                  Swansea Valley Project
                </div>
                <h4 className="font-display font-bold text-base text-foreground">
                  Complete Bathroom Suite &amp; Neutral Stone Tiling
                </h4>
                <p className="text-xs text-muted-foreground">
                  Close-coupled dual-flush toilet, fitted bath surround, and precision cut stone
                  tiles around all window reveals and architraves.
                </p>
              </div>
            </div>

            <div className="bg-card border-2 border-border p-4 space-y-3">
              <div className="overflow-hidden border border-border h-72">
                <img
                  src={REAL_IMAGES.bathroomProgress}
                  alt="Pipework and plumbing layout under bath"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase text-copper">First-Fix Engineering</div>
                <h4 className="font-display font-bold text-base text-foreground">
                  Behind the Walls: Solid Pipework &amp; Waste
                </h4>
                <p className="text-xs text-muted-foreground">
                  We don’t cut corners where you can’t see. High-spec copper lines, pressure-tested
                  joints, and secure waste routing prevent future leaks.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 p-6 bg-card border border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <div className="font-display font-bold text-base text-foreground">
                Want to see more of our regular updates and customer posts?
              </div>
              <p className="text-xs text-muted-foreground">
                Follow our official Facebook page for job updates, boiler installations, and
                bathroom before-and-afters.
              </p>
            </div>
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-navy text-white text-xs font-bold uppercase tracking-wider hover:bg-navy-dark transition-colors shrink-0"
            >
              <span>Visit Facebook Page</span>
              <ArrowRight className="w-3.5 h-3.5 text-copper" />
            </a>
          </div>
        </div>
      </section>

      {/* 
        AREAS COVERED SECTION:
        Dedicated page for each location
      */}
      <section className="py-16 sm:py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-copper">
              Local South Wales Service
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground tracking-tight">
              Dedicated Coverage Across Five Major Locations
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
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
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase text-copper flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{loc.county}</span>
                    </span>
                    <span className="text-[11px] font-mono font-semibold px-2 py-0.5 bg-secondary text-foreground">
                      {loc.postcodes[0]}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-xl text-foreground">
                    {loc.name}
                  </h3>

                  <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                    {loc.intro}
                  </p>
                </div>

                <div className="pt-2 border-t border-border">
                  <Link
                    to="/locations/$locationSlug"
                    params={{ locationSlug: loc.slug }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
                  >
                    <span>View {loc.name} Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}

            {/* Quick Contact Card in Grid */}
            <div className="bg-navy text-white p-6 flex flex-col justify-between border-2 border-navy-dark">
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Not sure if we cover you?
                </div>
                <h3 className="font-display font-bold text-xl text-white">Give Huw a Quick Call</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  We regularly accommodate jobs across the valleys and surrounding communities. Call
                  01639 830810 for quick availability.
                </p>
              </div>

              <div className="pt-4">
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="w-full text-center py-3 px-4 rounded bg-primary text-primary-foreground font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 
        FINAL CTA BANNER
      */}
      <section className="bg-navy-dark text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-navy text-xs font-bold text-amber-300 border border-slate-700 mx-auto">
            <ShieldCheck className="w-4 h-4 text-copper" />
            <span>Gas Safe Registered • Free Written Quotes • Established Trade</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white max-w-3xl mx-auto leading-tight">
            Ready to replace your boiler, transform your bathroom, or fix a leak?
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Contact Huw Lewis at L H Plumbing &amp; Heating today. Prompt local service, transparent
            pricing, and guaranteed work.
          </p>

          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <a
              href={`tel:${BUSINESS.phone}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded bg-primary text-primary-foreground font-display font-bold text-sm uppercase tracking-wider hover:bg-primary/90 transition-all shadow-lg"
            >
              <Phone className="w-5 h-5" />
              <span>Call Huw on {BUSINESS.phoneDisplay}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded bg-card text-foreground font-display font-bold text-sm uppercase tracking-wider hover:bg-secondary transition-all"
            >
              <span>Get Free Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

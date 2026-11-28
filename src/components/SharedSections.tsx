/**
 * Reusable sections for the website:
 * 1. FinishedWorkmanshipSection: High-resolution, large finished job standards
 * 2. DedicatedCoverageSection: Areas we cover with links to all location pages
 * 3. CoreServicesGridSection: Links to all core service pages
 * 4. GeneralFaqSection: Collapsible FAQ section for any page
 */
import { Link } from "@tanstack/react-router";
import {
  MapPin,
  ArrowRight,
  ShieldCheck,
  Phone,
  Flame,
  CheckCircle2,
  HelpCircle,
} from "lucide-react";
import { REAL_IMAGES, LOCATIONS, SERVICES, BUSINESS } from "@/lib/business-data";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export function FinishedWorkmanshipSection({
  title = "Genuine Finished Installation Standards",
  subtitle = "Real photography of our completed work across South Wales. High-specification stone tilework, precision sanitaryware, and first-fix engineering.",
}: {
  title?: string;
  subtitle?: string;
}) {
  const works = [
    {
      image: REAL_IMAGES.bathroomTiled1,
      title: "Full Height Stone Wall Tiling & Bath Fitting",
      desc: "Floor-to-ceiling natural slate and porcelain tiling with custom mosaic focal band and concealed shower mixer.",
      tag: "Cwmllynfell Installation",
    },
    {
      image: REAL_IMAGES.bathroomTiled2,
      title: "Precision Sanitaryware & Natural Stone Finish",
      desc: "Close-coupled dual flush WC, contemporary vanity suite, and hand-cut stone reveals around window and sill.",
      tag: "Swansea Valley Project",
    },
    {
      image: REAL_IMAGES.bathroomProgress,
      title: "Robust First-Fix Copper & Drainage Prep",
      desc: "Pressure-tested copper pipework, solvent-weld waste falls, and solid timber bracing ensuring zero leaks.",
      tag: "Behind-The-Scenes Craftsmanship",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-section-amber-wash border-b border-copper/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 space-y-4">
          <div className="text-sm font-bold uppercase tracking-wider text-copper flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-copper" />
            <span>Verified Finished Work • Real Customer Homes</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-foreground tracking-tight">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* 3 Large, clear image showcase cards — large images, confident typography */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {works.map((work, idx) => (
            <div
              key={idx}
              className="bg-card border-2 border-border overflow-hidden flex flex-col hover:border-copper transition-colors shadow-sm"
            >
              <div className="relative h-80 sm:h-96 w-full overflow-hidden bg-slate-100">
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 px-3 py-1 bg-navy text-white text-xs font-bold uppercase tracking-wider">
                  {work.tag}
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-extrabold text-xl text-foreground tracking-tight">
                    {work.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                    {work.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-border flex items-center gap-2 text-xs font-bold text-copper uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Installed & Signed Off by Huw Lewis</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DedicatedCoverageSection({
  currentLocationSlug,
}: {
  currentLocationSlug?: string;
}) {
  const filtered = currentLocationSlug
    ? LOCATIONS.filter((l) => l.slug !== currentLocationSlug)
    : LOCATIONS;

  return (
    <section className="py-16 sm:py-24 bg-section-copper-warm border-b border-copper/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 space-y-4">
          <div className="text-sm font-bold uppercase tracking-wider text-copper flex items-center gap-2">
            <MapPin className="w-5 h-5 text-copper" />
            <span>South Wales Service Coverage</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-foreground tracking-tight">
            Areas We Cover
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            Based at 17 Samuels Road in Cwmllynfell (SA9 2GT), we offer fast local dispatch with zero
            travel surcharges across Swansea, Neath, Port Talbot, Ammanford, and the Upper Swansea Valley.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((loc) => (
            <div
              key={loc.slug}
              className="bg-card border-2 border-border p-6 flex flex-col justify-between space-y-4 hover:border-copper transition-colors shadow-xs"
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

          {/* Quick Contact Card */}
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
                className="w-full text-center py-3.5 px-4 bg-primary text-primary-foreground font-display font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-copper-dark transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CoreServicesGridSection({
  currentServiceSlug,
  title = "Our Core Plumbing, Heating & Bathroom Services",
  subtitle = "Each service has its own dedicated page with comprehensive details, real photography, pricing guidance, and FAQs.",
}: {
  currentServiceSlug?: string;
  title?: string;
  subtitle?: string;
}) {
  const filtered = currentServiceSlug
    ? SERVICES.filter((s) => s.slug !== currentServiceSlug)
    : SERVICES;

  return (
    <section className="py-16 sm:py-24 bg-section-navy-soft border-b border-navy/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-sm font-bold uppercase tracking-wider text-copper flex items-center gap-2">
              <Flame className="w-5 h-5 text-copper" />
              <span>Full Service Directory</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-foreground tracking-tight">
              {title}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground">
              {subtitle}
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary hover:underline"
          >
            <span>View All Services</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.slice(0, 6).map((service) => (
            <Link
              key={service.slug}
              to="/services/$serviceSlug"
              params={{ serviceSlug: service.slug }}
              className="group bg-card border-2 border-border overflow-hidden flex flex-col hover:border-copper transition-colors shadow-xs"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={service.primaryImage}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-2 left-2 px-2.5 py-1 bg-navy/90 text-white text-[11px] font-bold uppercase tracking-wider">
                  {service.category}
                </div>
              </div>
              <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-foreground tracking-tight group-hover:text-primary transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                    {service.shortDesc}
                  </p>
                </div>
                <div className="pt-3 border-t border-border inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <span>View Details & FAQs</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GeneralFaqSection({
  title = "Frequently Asked Questions",
  subtitle = "Common questions answered transparently by our Gas Safe registered heating engineers and bathroom fitters.",
  faqs,
}: {
  title?: string;
  subtitle?: string;
  faqs?: { q: string; a: string }[];
}) {
  const defaultFaqs = [
    {
      q: "Are you fully Gas Safe registered?",
      a: "Yes, L H Plumbing & Heating is fully Gas Safe registered for all domestic gas installations, combi boiler swaps, gas appliance repairs, and CP12 landlord certificates. We carry our official ID card on every visit.",
    },
    {
      q: "How much does a new combi boiler cost?",
      a: "Our quality combi boiler installations start from £1,600 including boiler, flue, magnetic filter, chemical flush, and benchmark registration. We provide clear, fixed-price quotes with no hidden extras.",
    },
    {
      q: "Do you supply and fit complete bathrooms including tiling?",
      a: "Yes. We carry out turnkey bathroom and wetroom refurbishments from rip-out to final polish, including all plumbing, waste prep, waterproofing tanking, luxury stone tiling, vanity fitting, and shower screens.",
    },
    {
      q: "What areas of South Wales do you cover?",
      a: "We are based in Cwmllynfell (SA9 2GT) and regularly cover Swansea, Neath, Port Talbot, Ammanford, Ystradgynlais, Pontardawe, and surrounding valley communities with zero travel surcharges.",
    },
    {
      q: "Do you offer emergency callouts for leaks and boiler breakdowns?",
      a: "Yes. For emergencies like burst pipes, major water leaks, or total loss of heating and hot water, call us directly on 01639 830810 for the fastest response.",
    },
  ];

  const items = faqs || defaultFaqs;

  return (
    <section className="py-16 sm:py-24 bg-card border-b border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 text-sm font-bold text-copper uppercase tracking-wider">
            <HelpCircle className="w-5 h-5" />
            <span>Clear, Honest Advice</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-foreground tracking-tight">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            {subtitle}
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {items.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`faq-${index}`}
              className="bg-secondary/40 border border-border px-6 py-1 rounded-md"
            >
              <AccordionTrigger className="font-display font-bold text-lg sm:text-xl text-foreground hover:no-underline hover:text-primary py-5 text-left">
                <span className="flex items-start gap-3">
                  <span className="text-copper font-mono font-bold shrink-0">
                    Q{index + 1}.
                  </span>
                  <span>{faq.q}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground leading-relaxed pb-5 pl-8">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

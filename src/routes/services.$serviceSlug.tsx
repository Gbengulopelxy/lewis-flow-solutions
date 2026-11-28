import { createFileRoute, notFound } from "@tanstack/react-router";
import { SERVICES, BUSINESS, REAL_IMAGES } from "@/lib/business-data";
import { Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  CheckCircle2,
  Phone,
  HelpCircle,
  ArrowRight,
  MapPin,
  Flame,
} from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/services/$serviceSlug")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.slug === params.serviceSlug);
    if (!service) {
      throw notFound();
    }
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.service) {
      return {
        meta: [
          { title: "Service Not Found | L H Plumbing & Heating" },
          {
            name: "description",
            content: "The requested plumbing or heating service could not be found.",
          },
        ],
      };
    }
    const { service } = loaderData;
    return {
      meta: [
        { title: `${service.name} | L H Plumbing & Heating Swansea & Neath` },
        {
          name: "description",
          content: `${service.shortDesc} Reliable, certified Gas Safe local service covering Swansea, Neath, Port Talbot & Ammanford. Call 01639 830810.`,
        },
        { property: "og:title", content: `${service.name} | L H Plumbing & Heating` },
        {
          property: "og:description",
          content: `${service.shortDesc} Qualified local engineers, transparent rates, prompt South Wales callouts.`,
        },
        { property: "og:image", content: service.primaryImage },
        { name: "twitter:image", content: service.primaryImage },
      ],
    };
  },
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { service } = Route.useLoaderData();

  return (
    <div className="bg-navy-dark">
      {/* Service Header / Hero — full-bleed background image */}
      <section className="relative min-h-[68vh] flex items-center overflow-hidden bg-navy-dark">
        {/* Full-bleed background image */}
        <div className="absolute inset-0">
          <img
            src={service.primaryImage}
            alt={`${service.name} showcase work by L H Plumbing & Heating`}
            className="w-full h-full object-cover object-center"
          />
          {/* Lighter overlays for brightness while keeping text legible — no glass */}
          <div className="absolute inset-0 bg-navy-dark/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/70 via-navy-dark/40 to-navy-dark/15" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full flex flex-col items-center text-center">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-amber-300 uppercase tracking-wider mb-8">
            <Link to="/" className="hover:underline text-slate-300">
              Home
            </Link>
            <span>/</span>
            <Link to="/services" className="hover:underline text-slate-300">
              Services
            </Link>
            <span>/</span>
            <span className="text-amber-300">{service.name}</span>
          </div>

          <div className="max-w-3xl space-y-7 w-full flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded bg-navy text-sm font-bold text-amber-300 border border-slate-700">
              <ShieldCheck className="w-5 h-5 text-copper" />
              <span>{BUSINESS.gasSafeNumber} • Local South Wales Engineers</span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[0.95]">
              {service.name}
            </h1>

            <p className="text-xl sm:text-2xl text-slate-100 leading-relaxed font-normal max-w-2xl">
              {service.shortDesc}
            </p>

            {service.pricingNote && (
              <div className="p-5 bg-navy/90 border-l-4 border-copper text-base text-slate-100 font-medium max-w-xl text-left">
                <strong>Pricing Guidance:</strong> {service.pricingNote}
              </div>
            )}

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
                <span>Request Written Quote</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content & Scope — lighter background for readability */}
      <section className="py-16 sm:py-24 bg-section-copper-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-12">
              <div className="space-y-5">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground tracking-tight">
                  Comprehensive Workmanship & What We Provide
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
                  {service.fullDesc}
                </p>
              </div>

              {/* Scope Checklist */}
              <div className="bg-section-navy-soft border border-navy/15 p-6 sm:p-8 space-y-6">
                <h3 className="font-display font-bold text-xl text-foreground uppercase tracking-wide">
                  What This Service Includes:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-4 bg-secondary/50 border border-border text-base font-semibold text-foreground"
                    >
                      <CheckCircle2 className="w-5 h-5 text-copper shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Real Project Gallery / Proof */}
              <div className="bg-section-amber-wash border border-copper/20 p-6 sm:p-8 space-y-5">
                <h3 className="font-display font-bold text-2xl text-foreground">
                  Genuine Finished Installation Standards
                </h3>
                <p className="text-base text-muted-foreground">
                  We take immense pride in straight grout lines, precision plumbing joints, and
                  respectful work in your home.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="border border-border bg-card p-2">
                    <img
                      src={REAL_IMAGES.bathroomTiled1}
                      alt="Full bathroom tiling installation"
                      className="w-full h-52 object-cover"
                    />
                    <div className="text-sm font-bold text-foreground mt-2">
                      Full Height Stone Wall Tiling & Bath Fitting
                    </div>
                  </div>
                  <div className="border border-border bg-card p-2">
                    <img
                      src={REAL_IMAGES.bathroomTiled2}
                      alt="Bathroom suite and WC installation"
                      className="w-full h-52 object-cover"
                    />
                    <div className="text-sm font-bold text-foreground mt-2">
                      Precision Sanitaryware & Natural Stone Finish
                    </div>
                  </div>
                  <div className="border border-border bg-card p-2">
                    <img
                      src={REAL_IMAGES.bathroomProgress}
                      alt="Plumbing pipework prep under bath"
                      className="w-full h-52 object-cover"
                    />
                    <div className="text-sm font-bold text-foreground mt-2">
                      Robust First-Fix Copper & Drainage Prep
                    </div>
                  </div>
                </div>
              </div>

              {/* Dedicated FAQs for this service — accordion dropdowns */}
              <div className="pt-4 space-y-6">
                <div className="border-b border-border pb-5">
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-copper uppercase tracking-wider mb-2">
                    <HelpCircle className="w-5 h-5" />
                    <span>Frequently Asked Questions</span>
                  </div>
                  <h3 className="font-display font-extrabold text-3xl text-foreground tracking-tight">
                    Questions About {service.name}
                  </h3>
                  <p className="text-base text-muted-foreground mt-2">
                    Click any question below to reveal the answer.
                  </p>
                </div>

                <Accordion type="single" collapsible className="space-y-3">
                  {service.faqs.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`faq-${index}`}
                      className="bg-card border border-border px-5 shadow-xs rounded-md border-b"
                    >
                      <AccordionTrigger className="font-display font-bold text-lg text-foreground hover:no-underline hover:text-primary py-5">
                        <span className="flex items-start gap-3 text-left">
                          <span className="text-copper font-mono font-bold shrink-0">
                            Q{index + 1}.
                          </span>
                          <span>{faq.q}</span>
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                        <span className="pl-8 block">{faq.a}</span>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>

            {/* Right Sticky Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              {/* Callout Box */}
              <div className="bg-navy text-white p-6 sm:p-7 border border-navy-dark space-y-4">
                <div className="text-sm font-bold uppercase tracking-wider text-amber-300">
                  Ready to book or need urgent advice?
                </div>
                <h4 className="font-display font-bold text-2xl text-white">
                  Speak Directly With Huw Lewis
                </h4>
                <p className="text-base text-slate-300 leading-relaxed">
                  Call our local workshop line for fast quotes, emergency repairs, and scheduled
                  boiler or bathroom estimates.
                </p>
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="w-full py-3.5 px-4 rounded bg-primary text-primary-foreground font-bold text-base uppercase tracking-wider text-center flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors shadow-sm"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
                <div className="text-sm text-slate-400 text-center">
                  Based in Cwmllynfell • Covering South Wales
                </div>
              </div>

              {/* Other Services Navigation */}
              <div className="bg-card border border-border p-6 space-y-4">
                <h4 className="font-display font-bold text-base uppercase tracking-wider text-foreground">
                  Our Other Core Services
                </h4>
                <div className="space-y-2">
                  {SERVICES.filter((s) => s.slug !== service.slug).map((other) => (
                    <Link
                      key={other.slug}
                      to="/services/$serviceSlug"
                      params={{ serviceSlug: other.slug }}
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

              {/* Local Area Service List */}
              <div className="bg-card border border-border p-6 space-y-4">
                <h4 className="font-display font-bold text-base uppercase tracking-wider text-foreground flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-copper" />
                  <span>Areas We Cover</span>
                </h4>
                <p className="text-base text-muted-foreground">
                  We provide {service.name.toLowerCase()} across:
                </p>
                <div className="flex flex-wrap gap-2 text-sm">
                  <span className="px-3 py-1.5 bg-secondary text-foreground font-medium border border-border">
                    Cwmllynfell (SA9)
                  </span>
                  <span className="px-3 py-1.5 bg-secondary text-foreground font-medium border border-border">
                    Ystradgynlais
                  </span>
                  <span className="px-3 py-1.5 bg-secondary text-foreground font-medium border border-border">
                    Swansea (SA1-SA7)
                  </span>
                  <span className="px-3 py-1.5 bg-secondary text-foreground font-medium border border-border">
                    Neath (SA10-SA11)
                  </span>
                  <span className="px-3 py-1.5 bg-secondary text-foreground font-medium border border-border">
                    Port Talbot
                  </span>
                  <span className="px-3 py-1.5 bg-secondary text-foreground font-medium border border-border">
                    Ammanford (SA18)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA band */}
      <section className="bg-navy-dark text-white py-16 sm:py-20 border-t border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-navy text-sm font-bold text-amber-300 border border-slate-700">
            <Flame className="w-4 h-4 text-copper" />
            <span>Gas Safe Registered • Free Written Quotes</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white max-w-3xl mx-auto leading-tight">
            Ready to book {service.name.toLowerCase()}?
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Contact Huw Lewis at L H Plumbing & Heating today for prompt local service and
            transparent pricing.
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

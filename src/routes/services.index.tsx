import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, ArrowRight, Flame, ShieldCheck, CheckCircle2 } from "lucide-react";
import { BUSINESS, SERVICES, SERVICE_CATEGORIES } from "@/lib/business-data";
import {
  FinishedWorkmanshipSection,
  DedicatedCoverageSection,
  GeneralFaqSection,
} from "@/components/SharedSections";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      {
        title: "Our Services | Gas Safe Heating, Bathrooms & Plumbing | L H Plumbing & Heating",
      },
      {
        name: "description",
        content:
          "Full range of Gas Safe heating, luxury bathroom, and general plumbing services across Swansea, Neath, Port Talbot & Ammanford. Boilers from £1,600. Each service has its own page with FAQs.",
      },
      { property: "og:title", content: "Our Services | L H Plumbing & Heating" },
      {
        property: "og:description",
        content:
          "Gas Safe boiler installations, central heating, bathrooms, wetrooms, emergency plumbing and more across South Wales.",
      },
    ],
  }),
  component: ServicesIndexPage,
});

function ServicesIndexPage() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-navy-dark text-white py-16 sm:py-24 border-b border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-navy text-sm font-bold text-amber-300 border border-slate-700">
              <ShieldCheck className="w-5 h-5 text-copper" />
              <span>{BUSINESS.gasSafeNumber} • Local South Wales Engineers</span>
            </div>

            <h1 className="font-display font-extrabold text-5xl sm:text-7xl tracking-tight text-white leading-[0.95]">
              Our Services
            </h1>

            <p className="text-xl text-slate-300 leading-relaxed">
              From Gas Safe boiler installations and central heating to luxury stone bathrooms and
              everyday plumbing repairs, L H Plumbing & Heating covers every aspect of domestic
              plumbing and heating across Swansea, Neath, Port Talbot, and Ammanford. Explore each
              service below for full details and frequently asked questions.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <a
                href={`tel:${BUSINESS.phone}`}
                className="inline-flex items-center gap-2 px-7 py-4 bg-primary text-primary-foreground font-bold text-base uppercase tracking-wider hover:bg-copper-dark transition-all shadow-md"
              >
                <Phone className="w-5 h-5" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-4 bg-card text-foreground font-bold text-base uppercase tracking-wider hover:bg-secondary transition-all"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services grouped by category */}
      <section className="py-16 sm:py-24 bg-section-copper-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {SERVICE_CATEGORIES.map((category) => {
            const catServices = SERVICES.filter((s) => s.category === category);
            if (catServices.length === 0) return null;
            return (
              <div key={category} className="space-y-8">
                <div className="flex items-center gap-3">
                  <Flame className="w-6 h-6 text-copper" />
                  <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-foreground tracking-tight">
                    {category}
                  </h2>
                  <div className="flex-1 h-px bg-border" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {catServices.map((service) => (
                    <Link
                      key={service.slug}
                      to="/services/$serviceSlug"
                      params={{ serviceSlug: service.slug }}
                      className="group bg-card border-2 border-border overflow-hidden flex flex-col hover:border-copper transition-colors"
                    >
                      <div className="relative h-52 overflow-hidden bg-slate-100">
                        <img
                          src={service.primaryImage}
                          alt={service.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6 space-y-3 flex-1 flex flex-col">
                        <h3 className="font-display font-extrabold text-xl text-foreground tracking-tight">
                          {service.name}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
                          {service.shortDesc}
                        </p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-copper" />
                          <span>{service.faqs.length} common questions answered</span>
                        </div>
                        <div className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary pt-1">
                          <span>View service & FAQs</span>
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
      </section>

      {/* Finished Workmanship Standards Section */}
      <FinishedWorkmanshipSection />

      {/* Dedicated FAQs Section */}
      <GeneralFaqSection
        title="Plumbing, Heating & Bathroom FAQs"
        subtitle="Common questions answered by our certified Gas Safe registered engineers."
      />

      {/* Dedicated Areas Covered Section */}
      <DedicatedCoverageSection />

      {/* CTA */}
      <section className="bg-navy-dark text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white">
            Not sure which service you need?
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Call L H Plumbing & Heating directly. We will talk you through the right solution for
            your home and give you honest, transparent advice.
          </p>
          <a
            href={`tel:${BUSINESS.phone}`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-display font-bold text-base uppercase tracking-wider hover:bg-copper-dark transition-all shadow-lg"
          >
            <Phone className="w-5 h-5" />
            <span>Call {BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </section>
    </div>
  );
}

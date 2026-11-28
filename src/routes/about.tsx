import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ShieldCheck, Phone, CheckCircle2, Award, Wrench, Clock, MapPin } from "lucide-react";
import { BUSINESS, REAL_IMAGES, SERVICES } from "@/lib/business-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Huw Lewis | L H Plumbing & Heating South Wales" },
      {
        name: "description",
        content:
          "Meet Huw Lewis, founder of L H Plumbing & Heating in Cwmllynfell. Fully certified Gas Safe engineer with decades of trusted plumbing, heating, and bathroom fitting experience across Swansea and Neath.",
      },
      { property: "og:title", content: "About Huw Lewis | L H Plumbing & Heating" },
      {
        property: "og:description",
        content:
          "Dedicated local craftsmanship, Gas Safe compliance, transparent pricing, and genuine pride in every job.",
      },
      { property: "og:image", content: REAL_IMAGES.logo },
      { name: "twitter:image", content: REAL_IMAGES.logo },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="bg-navy-dark text-white py-16 sm:py-20 border-b border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded bg-navy text-sm font-bold text-amber-300 border border-slate-700">
                <ShieldCheck className="w-5 h-5 text-copper" />
                <span>Established Welsh Craftsmanship • Based in Cwmllynfell (SA9 2GT)</span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight text-white leading-tight">
                About Huw Lewis &amp; L H Plumbing &amp; Heating
              </h1>

              <p className="text-xl text-slate-300 leading-relaxed font-normal">
                Known locally across the Swansea Valley as Huw Lewis (H Lewis Plumbing & Heating), L
                H Plumbing & Heating has built an enduring reputation on straightforward honesty,
                Gas Safe engineering excellence, and immaculate bathroom tiling.
              </p>

              <div className="pt-2 flex flex-wrap gap-4 items-center">
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded bg-primary text-primary-foreground font-bold text-base uppercase tracking-wider hover:bg-primary/90 transition-all shadow-md"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call Huw Directly: {BUSINESS.phoneDisplay}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded bg-card text-foreground font-bold text-base uppercase tracking-wider hover:bg-secondary transition-all"
                >
                  <span>Request a Free Quote</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="p-6 bg-black border-2 border-copper/60 shadow-2xl text-center space-y-4 rounded-lg">
                <img
                  src={REAL_IMAGES.logo}
                  alt="LH Plumbing & Heating Emblem"
                  className="w-64 h-64 sm:w-72 sm:h-72 object-contain mx-auto"
                />
                <div className="font-display font-extrabold text-xl text-white">
                  L H Plumbing &amp; Heating
                </div>
                <div className="text-xs text-amber-300 font-bold uppercase tracking-wider">
                  Gas Safe Registered Engineer • South Wales
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story & Principles */}
      <section className="py-16 sm:py-24 bg-section-copper-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-4">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground tracking-tight">
                  Traditional Pride Meets Modern Energy Standards
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Too often in the trades, homeowners experience unreturned calls, vague quotes, and
                  rushed jobs. At L H Plumbing & Heating, we operate with a different standard: turn
                  up on time, treat every customer’s home with total respect, and deliver pipework
                  and tilework that will stand for decades.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Headquartered at 17 Samuels Road in Cwmllynfell, we proudly cover Swansea, Neath,
                  Port Talbot, Ammanford, and the Swansea Valley. Our services range from new Baxi
                  and Worcester combi boiler replacements (starting at £1,600) to full turnkey
                  natural stone bathrooms with concealed plumbing and walk-in wetrooms.
                </p>
              </div>

              {/* Guarantees */}
              <div className="bg-card border border-border p-6 sm:p-8 space-y-6">
                <h3 className="font-display font-bold text-xl text-foreground uppercase tracking-wide">
                  Our Service Commitments:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 bg-secondary/50 border border-border space-y-2">
                    <div className="flex items-center gap-2 font-display font-bold text-lg text-foreground">
                      <ShieldCheck className="w-5 h-5 text-copper" />
                      <span>100% Gas Safe Certified</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      All gas work is conducted strictly to UK statutory codes and registered with
                      building control.
                    </p>
                  </div>

                  <div className="p-5 bg-secondary/50 border border-border space-y-2">
                    <div className="flex items-center gap-2 font-display font-bold text-lg text-foreground">
                      <Award className="w-5 h-5 text-copper" />
                      <span>Transparent Pricing</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      No surprise charges. Free surveys and written fixed quotes before work
                      commences.
                    </p>
                  </div>

                  <div className="p-5 bg-secondary/50 border border-border space-y-2">
                    <div className="flex items-center gap-2 font-display font-bold text-lg text-foreground">
                      <Wrench className="w-5 h-5 text-copper" />
                      <span>End-to-End Craftsmanship</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      We handle plumbing, tiling, carpentry, and electrics in-house. No subbing out
                      to random contractors.
                    </p>
                  </div>

                  <div className="p-5 bg-secondary/50 border border-border space-y-2">
                    <div className="flex items-center gap-2 font-display font-bold text-lg text-foreground">
                      <Clock className="w-5 h-5 text-copper" />
                      <span>Punctual &amp; Reliable</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      When we say we will be there, we turn up. Communication is kept clear at every
                      stage.
                    </p>
                  </div>
                </div>
              </div>

              {/* Real Project Showcase */}
              <div className="space-y-4">
                <h3 className="font-display font-bold text-xl text-foreground">
                  Our Real Installations Speak For Themselves
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="border border-border bg-card p-3 space-y-2">
                    <img
                      src={REAL_IMAGES.bathroomTiled1}
                      alt="Stone tiled bath with feature band"
                      className="w-full h-64 object-cover"
                    />
                    <div className="text-xs font-bold text-foreground">
                      Bespoke Bathroom with Feature Vertical Mosaic &amp; Concealed Mixer
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      Installed by Huw Lewis in South Wales
                    </div>
                  </div>

                  <div className="border border-border bg-card p-3 space-y-2">
                    <img
                      src={REAL_IMAGES.bathroomTiled2}
                      alt="Full bathroom with slate wall tiling"
                      className="w-full h-64 object-cover"
                    />
                    <div className="text-xs font-bold text-foreground">
                      Floor-to-Ceiling Tile Alignment &amp; Flush Bath Positioning
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      Seamless waste alignment and watertight tanking
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-navy text-white p-6 sm:p-7 border border-navy-dark space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Trading Information
                </div>
                <h4 className="font-display font-bold text-xl text-white">
                  L H Plumbing &amp; Heating
                </h4>
                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-copper shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white">Workshop &amp; Base:</span>
                      <div>{BUSINESS.address.street}</div>
                      <div>
                        {BUSINESS.address.village}, {BUSINESS.address.city}
                      </div>
                      <div>{BUSINESS.address.postcode}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                    <Phone className="w-4 h-4 text-copper shrink-0" />
                    <div>
                      <span className="font-semibold text-white">Telephone:</span>
                      <div>{BUSINESS.phoneDisplay}</div>
                    </div>
                  </div>
                </div>

                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="w-full py-3 px-4 rounded bg-primary text-primary-foreground font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
              </div>

              {/* Service Quick Links */}
              <div className="bg-card border border-border p-6 space-y-3">
                <h4 className="font-display font-bold text-sm uppercase tracking-wider text-foreground">
                  Our Core Services
                </h4>
                <div className="space-y-2">
                  {SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      to="/services/$serviceSlug"
                      params={{ serviceSlug: s.slug }}
                      className="block p-2.5 rounded border border-border hover:bg-secondary text-xs font-semibold text-foreground transition-colors"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

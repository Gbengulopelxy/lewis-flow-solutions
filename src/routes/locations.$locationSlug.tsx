import { createFileRoute, notFound } from "@tanstack/react-router";
import { LOCATIONS, BUSINESS, SERVICES, REAL_IMAGES } from "@/lib/business-data";
import { Link } from "@tanstack/react-router";
import { ShieldCheck, MapPin, Phone, ArrowRight, CheckCircle2, Flame } from "lucide-react";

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
        { property: "og:image", content: REAL_IMAGES.bathroomTiled1 },
        { name: "twitter:image", content: REAL_IMAGES.bathroomTiled1 },
      ],
    };
  },
  component: LocationDetailPage,
});

function LocationDetailPage() {
  const { location } = Route.useLoaderData();

  return (
    <div className="bg-background">
      {/* Location Hero */}
      <section className="bg-navy-dark text-white py-14 sm:py-20 border-b border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-300 uppercase tracking-wider mb-3">
            <Link to="/" className="hover:underline text-slate-300">
              Home
            </Link>
            <span>/</span>
            <span>Areas Covered</span>
            <span>/</span>
            <span className="text-amber-300">{location.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-navy text-xs font-bold text-amber-300 border border-slate-700">
                <MapPin className="w-4 h-4 text-copper" />
                <span>
                  Coverage: {location.postcodes.join(", ")} • {location.county}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-tight">
                Plumber & Heating Engineer in {location.name}
              </h1>

              <p className="text-xl sm:text-2xl font-bold text-amber-300/90 font-display">
                {location.headline}
              </p>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {location.intro}
              </p>

              <div className="pt-2 flex flex-wrap gap-4 items-center">
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-primary text-primary-foreground font-bold text-xs uppercase tracking-wider hover:bg-primary/90 transition-all shadow-md"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-card text-foreground font-bold text-xs uppercase tracking-wider hover:bg-secondary transition-all"
                >
                  <span>Request Local Estimate</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="p-6 bg-navy border border-slate-800 space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="p-1 rounded bg-black border border-copper/50 shrink-0">
                    <img
                      src={REAL_IMAGES.logo}
                      alt="LH Plumbing & Heating"
                      className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-display font-bold text-base sm:text-lg text-white">
                      Fast Local Dispatch
                    </div>
                    <div className="text-xs text-amber-300 font-medium">
                      Cwmllynfell Base (SA9 2GT)
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-slate-800">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Response Area:</span>
                    <span className="font-semibold text-white">{location.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Postcodes:</span>
                    <span className="font-semibold text-white">
                      {location.postcodes.join(", ")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Boilers From:</span>
                    <span className="font-semibold text-amber-300">
                      {BUSINESS.startingPriceBoilers}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Accreditation:</span>
                    <span className="font-semibold text-white">Gas Safe Registered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Services Detailed Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-10">
              <div className="space-y-4">
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-foreground tracking-tight">
                  Regular Plumbing & Heating Work in {location.name}
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Whether you are a homeowner experiencing low shower pressure, a landlord requiring
                  an annual Gas Safe certificate (CP12), or planning a luxury bathroom overhaul, L H
                  Plumbing & Heating provides honest, punctual, and skilled service without inflated
                  travel fees.
                </p>
              </div>

              {/* Common Services in Area */}
              <div className="bg-card border border-border p-6 sm:p-8 space-y-5">
                <h3 className="font-display font-bold text-lg text-foreground uppercase tracking-wide">
                  Top Requested Services in {location.name}:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {location.commonServices.map((serviceName, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 bg-secondary/50 border border-border text-xs sm:text-sm font-semibold text-foreground"
                    >
                      <CheckCircle2 className="w-4 h-4 text-copper shrink-0" />
                      <span>{serviceName}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Local Landmarks / Proximity Note */}
              <div className="p-6 bg-secondary border border-border space-y-3">
                <h3 className="font-display font-bold text-base text-foreground flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-copper" />
                  <span>Key Landmarks & Neighbourhoods We Frequent Around {location.name}</span>
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Our vans are regularly spotted carrying out boiler replacements and bathroom
                  tiling across:
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {location.localLandmarks.map((landmark, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-card text-foreground border border-border text-xs font-semibold"
                    >
                      {landmark}
                    </span>
                  ))}
                </div>
              </div>

              {/* Our 3 Service Links */}
              <div className="space-y-4 pt-4">
                <h3 className="font-display font-extrabold text-2xl text-foreground tracking-tight">
                  Available Services in {location.name}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {SERVICES.map((s) => (
                    <div
                      key={s.slug}
                      className="bg-card border border-border p-5 space-y-3 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-1.5 text-copper text-xs font-bold uppercase mb-1">
                          <Flame className="w-3.5 h-3.5" />
                          <span>Certified Work</span>
                        </div>
                        <h4 className="font-display font-bold text-base text-foreground">
                          {s.name}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-2 line-clamp-3">
                          {s.shortDesc}
                        </p>
                      </div>
                      <Link
                        to="/services/$serviceSlug"
                        params={{ serviceSlug: s.slug }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline pt-2"
                      >
                        <span>View {s.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-navy text-white p-6 sm:p-7 border border-navy-dark space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Direct South Wales Helpline
                </div>
                <h4 className="font-display font-bold text-xl text-white">
                  Need a Plumber in {location.name}?
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Call Huw Lewis now on 01639 830810 for prompt answers, booking dates, and
                  emergency assistance.
                </p>
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="w-full py-3.5 px-4 rounded bg-primary text-primary-foreground font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
              </div>

              {/* Other Locations */}
              <div className="bg-card border border-border p-6 space-y-3">
                <h4 className="font-display font-bold text-sm uppercase tracking-wider text-foreground">
                  Explore Other Service Areas
                </h4>
                <div className="space-y-2">
                  {LOCATIONS.filter((l) => l.slug !== location.slug).map((other) => (
                    <Link
                      key={other.slug}
                      to="/locations/$locationSlug"
                      params={{ locationSlug: other.slug }}
                      className="block p-3 rounded border border-border hover:bg-secondary hover:border-primary transition-all text-xs font-semibold text-foreground group"
                    >
                      <div className="flex items-center justify-between">
                        <span>{other.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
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

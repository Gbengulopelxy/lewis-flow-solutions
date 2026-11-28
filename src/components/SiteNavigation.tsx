import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, ShieldCheck, Clock, MapPin, Menu, X, Flame, ChevronDown } from "lucide-react";
import { BUSINESS, SERVICES, LOCATIONS, REAL_IMAGES } from "@/lib/business-data";

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileLocationsOpen, setMobileLocationsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card/95 border-b border-border backdrop-blur-md">
      {/* Top utility banner */}
      <div className="bg-navy text-white text-xs py-2 px-4 border-b border-navy-dark">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 font-medium">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="inline-flex items-center gap-1.5 text-amber-300">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{BUSINESS.gasSafeNumber}</span>
            </span>
            <span className="hidden sm:inline-block text-slate-400">•</span>
            <span className="hidden sm:inline-flex items-center gap-1 text-slate-200">
              <MapPin className="w-3.5 h-3.5 text-copper" />
              <span>Cwmllynfell, Swansea Valley, Neath & Ammanford</span>
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <span className="hidden md:inline-flex items-center gap-1 text-slate-300">
              <Clock className="w-3.5 h-3.5" />
              <span>Mon–Sat 7:30am – 7:00pm</span>
            </span>
            <a
              href={`tel:${BUSINESS.phone}`}
              className="inline-flex items-center gap-1.5 font-bold text-white hover:text-amber-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-copper" />
              <span>Call: {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3.5 sm:gap-4 group">
          <div className="relative p-1 rounded-lg bg-black border-2 border-copper/50 shadow-md group-hover:border-copper transition-colors shrink-0">
            <img
              src={REAL_IMAGES.logo}
              alt="L H Plumbing & Heating Logo"
              className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain rounded"
            />
          </div>
          <div>
            <div className="font-display font-extrabold text-xl sm:text-2xl lg:text-3xl tracking-tight text-foreground flex items-center gap-2 leading-none">
              <span>LH Plumbing & Heating</span>
              <Flame className="w-5 h-5 text-copper shrink-0 hidden sm:inline-block" />
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground mt-1 tracking-wide font-medium">
              H Lewis • Gas Safe & Bathroom Specialists
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-foreground">
          <Link
            to="/"
            activeProps={{ className: "text-primary font-bold" }}
            className="hover:text-primary transition-colors py-1"
          >
            Home
          </Link>

          {/* Services dropdown/links */}
          <div className="relative group py-2">
            <Link
              to="/services"
              activeProps={{ className: "text-primary font-bold" }}
              className="cursor-pointer hover:text-primary transition-colors inline-flex items-center gap-1"
            >
              Services
              <span className="text-[10px] opacity-70">▼</span>
            </Link>
            <div className="absolute left-0 top-full pt-1 hidden group-hover:block w-72 z-50">
              <div className="bg-card border border-border shadow-xl rounded-md p-2 space-y-1">
                {SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    to="/services/$serviceSlug"
                    params={{ serviceSlug: s.slug }}
                    className="block px-3 py-2 text-xs font-semibold rounded hover:bg-secondary transition-colors"
                  >
                    <div className="text-foreground">{s.name}</div>
                    <div className="text-muted-foreground font-normal text-[11px] truncate">
                      {s.shortDesc}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Locations dropdown */}
          <div className="relative group py-2">
            <span className="cursor-pointer hover:text-primary transition-colors inline-flex items-center gap-1">
              Areas Covered
              <span className="text-[10px] opacity-70">▼</span>
            </span>
            <div className="absolute left-0 top-full pt-1 hidden group-hover:block w-64 z-50">
              <div className="bg-card border border-border shadow-xl rounded-md p-2 space-y-1">
                {LOCATIONS.map((loc) => (
                  <Link
                    key={loc.slug}
                    to="/locations/$locationSlug"
                    params={{ locationSlug: loc.slug }}
                    className="block px-3 py-2 text-xs font-semibold rounded hover:bg-secondary transition-colors text-foreground"
                  >
                    {loc.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            to="/about"
            activeProps={{ className: "text-primary font-bold" }}
            className="hover:text-primary transition-colors py-1"
          >
            About Huw
          </Link>

          <Link
            to="/contact"
            activeProps={{ className: "text-primary font-bold" }}
            className="hover:text-primary transition-colors py-1"
          >
            Contact & Quote
          </Link>
        </nav>

        {/* Action Button */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-sm"
          >
            Free Quote
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-md border border-border text-foreground hover:bg-secondary"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-card border-b border-border px-4 py-4 space-y-4">
          <div className="space-y-1">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-foreground rounded hover:bg-secondary"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-foreground rounded hover:bg-secondary"
            >
              About Huw Lewis
            </Link>
            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-foreground rounded hover:bg-secondary"
            >
              All Services
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-foreground rounded hover:bg-secondary"
            >
              Contact & Quote
            </Link>
          </div>

          {/* Services Dropdown Button Accordion */}
          <div className="border border-border/80 rounded-lg overflow-hidden bg-background/60">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              aria-expanded={mobileServicesOpen}
              className="w-full px-3.5 py-3 flex items-center justify-between text-left hover:bg-secondary/60 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-copper" />
                <span className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Our Services
                </span>
                <span className="text-[11px] font-semibold text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
                  {SERVICES.length}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${
                  mobileServicesOpen ? "rotate-180 text-primary" : ""
                }`}
              />
            </button>

            {mobileServicesOpen && (
              <div className="border-t border-border/80 bg-card/80 p-2 space-y-1">
                <Link
                  to="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs font-bold text-primary uppercase tracking-wider rounded hover:bg-secondary border-b border-border/50 mb-1"
                >
                  View All Services Overview →
                </Link>
                {SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    to="/services/$serviceSlug"
                    params={{ serviceSlug: s.slug }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 text-xs text-foreground font-medium rounded hover:bg-secondary hover:text-primary transition-colors"
                  >
                    <div className="font-semibold">{s.name}</div>
                    <div className="text-[11px] text-muted-foreground truncate font-normal">
                      {s.shortDesc}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Areas Covered Dropdown Button Accordion */}
          <div className="border border-border/80 rounded-lg overflow-hidden bg-background/60">
            <button
              type="button"
              onClick={() => setMobileLocationsOpen((prev) => !prev)}
              aria-expanded={mobileLocationsOpen}
              className="w-full px-3.5 py-3 flex items-center justify-between text-left hover:bg-secondary/60 transition-colors"
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-copper" />
                <span className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Areas Covered
                </span>
                <span className="text-[11px] font-semibold text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
                  {LOCATIONS.length}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${
                  mobileLocationsOpen ? "rotate-180 text-primary" : ""
                }`}
              />
            </button>

            {mobileLocationsOpen && (
              <div className="border-t border-border/80 bg-card/80 p-2 space-y-1">
                {LOCATIONS.map((loc) => (
                  <Link
                    key={loc.slug}
                    to="/locations/$locationSlug"
                    params={{ locationSlug: loc.slug }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 text-xs text-foreground font-semibold rounded hover:bg-secondary hover:text-primary transition-colors flex items-center justify-between"
                  >
                    <span>{loc.name}</span>
                    <span className="text-[10px] font-mono text-muted-foreground bg-secondary px-1.5 py-0.5 rounded">
                      {loc.postcodes[0]}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-border flex flex-col gap-2">
            <a
              href={`tel:${BUSINESS.phone}`}
              className="w-full text-center py-2.5 px-4 text-xs font-bold rounded bg-navy text-white flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-copper" />
              <span>Call Huw: {BUSINESS.phoneDisplay}</span>
            </a>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 px-4 text-xs font-bold rounded bg-primary text-primary-foreground uppercase tracking-wider"
            >
              Request Free Estimate
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-navy-dark text-white border-t border-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="p-1.5 rounded-lg bg-black border-2 border-copper/50 shadow-md shrink-0">
                <img
                  src={REAL_IMAGES.logo}
                  alt="L H Plumbing & Heating Emblem"
                  className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded"
                />
              </div>
              <div>
                <div className="font-display font-bold text-lg sm:text-xl text-white">
                  L H Plumbing & Heating
                </div>
                <div className="text-xs text-amber-300 font-semibold mt-0.5">
                  {BUSINESS.gasSafeNumber}
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Family-run Gas Safe plumbing and heating specialist based in Cwmllynfell. Fully
              insured, transparent pricing, and quality craftsmanship with real customer pride.
            </p>

            <div className="pt-1 text-sm text-slate-400">
              <div className="font-semibold text-slate-200">Registered Trading Address:</div>
              <div>
                {BUSINESS.address.street}, {BUSINESS.address.village}
              </div>
              <div>
                {BUSINESS.address.city}, {BUSINESS.address.postcode}
              </div>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-base tracking-wider uppercase text-amber-300">
              Our Core Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services/$serviceSlug"
                    params={{ serviceSlug: s.slug }}
                    className="text-slate-300 hover:text-white hover:underline transition-colors block"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="text-slate-300 hover:text-white hover:underline transition-colors block"
                >
                  View all services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Areas Covered */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-base tracking-wider uppercase text-amber-300">
              Areas Covered
            </h3>
            <ul className="space-y-2.5 text-sm">
              {LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    to="/locations/$locationSlug"
                    params={{ locationSlug: loc.slug }}
                    className="text-slate-300 hover:text-white hover:underline transition-colors block"
                  >
                    {loc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Verification */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-base tracking-wider uppercase text-amber-300">
              Direct Contact
            </h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div>
                <span className="block text-slate-400 text-sm">Call Huw Direct:</span>
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="text-lg font-bold text-white hover:text-amber-300 transition-colors inline-flex items-center gap-1.5 mt-1"
                >
                  <Phone className="w-5 h-5 text-copper" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </div>
              <div className="pt-1">
                <span className="block text-slate-400 text-sm">Operating Hours:</span>
                <span className="text-slate-200">{BUSINESS.hours}</span>
              </div>
              <div className="pt-2 flex flex-col gap-2">
                <a
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded bg-navy text-sm font-semibold text-white hover:bg-navy-dark border border-slate-700 transition-colors"
                >
                  <span>View Our Facebook Work</span>
                </a>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded bg-slate-800 text-sm font-semibold text-white hover:bg-slate-700 transition-colors"
                >
                  <span>Google Business Profile (SA9 2GT)</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-sm text-slate-400 gap-4">
          <div>
            © {new Date().getFullYear()} {BUSINESS.name} (Trading as {BUSINESS.tradingName}). All
            rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-amber-300/80">Gas Safe Registered</span>
            <span>•</span>
            <span>South Wales Domestic Heating & Bathrooms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

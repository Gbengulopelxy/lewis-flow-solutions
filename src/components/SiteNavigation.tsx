import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Phone,
  ShieldCheck,
  Clock,
  MapPin,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Mail,
  Facebook,
} from "lucide-react";
import {
  BUSINESS,
  BUSINESS_TEL,
  SERVICES,
  LOCATIONS,
  REAL_IMAGES,
  SERVICE_CATEGORIES,
} from "@/lib/business-data";
import { altFor } from "@/lib/seo";
import { cn } from "@/lib/utils";

const navLink =
  "relative whitespace-nowrap py-2 text-[0.94rem] font-semibold text-foreground/85 transition-colors hover:text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:scale-x-0 after:rounded-full after:bg-copper after:transition-transform after:duration-300 hover:after:scale-x-100";
const navLinkActive = "text-foreground after:scale-x-100";

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      to="/"
      className="group flex items-center gap-3"
      aria-label="L H Plumbing & Heating – home"
    >
      <span
        className={cn(
          "relative shrink-0 overflow-hidden rounded-xl bg-black ring-1 ring-copper/40 transition-all duration-300 group-hover:ring-copper",
          compact ? "h-11 w-11" : "h-12 w-12 sm:h-14 sm:w-14",
        )}
      >
        <img
          src={REAL_IMAGES.logo}
          alt={altFor(REAL_IMAGES.logo, "L H Plumbing & Heating logo")}
          width={56}
          height={56}
          className="h-full w-full object-contain p-0.5"
        />
      </span>
      <span className="leading-none">
        <span className="block whitespace-nowrap font-display text-[1.1rem] font-semibold tracking-tight text-foreground min-[400px]:text-[1.3rem] sm:text-2xl">
          L H Plumbing <span className="italic text-copper">&amp;</span> Heating
        </span>
        <span className="mt-1 hidden whitespace-nowrap text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground sm:block lg:hidden xl:block">
          Gas Safe · Bathrooms · Cwmllynfell
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  // Publish the live header height so other sticky bars can sit flush beneath it
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = headerRef.current;
    if (!el || !("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(() =>
      document.documentElement.style.setProperty("--header-h", `${el.offsetHeight}px`),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50">
      {/* Utility bar */}
      <div
        className={cn(
          "overflow-hidden bg-navy-dark text-[0.8rem] text-slate-300 transition-[max-height] duration-300",
          scrolled ? "max-h-0" : "max-h-12",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-2 font-semibold text-white">
              <span className="live-dot relative inline-block h-2 w-2 rounded-full bg-emerald-400" />
              Emergency callouts available
            </span>
            <span className="hidden items-center gap-1.5 md:inline-flex">
              <ShieldCheck className="h-4 w-4 text-copper-light" aria-hidden />
              Gas Safe Registered
            </span>
          </div>
          <div className="flex items-center gap-5">
            <span className="hidden items-center gap-1.5 lg:inline-flex">
              <Clock className="h-4 w-4 text-copper-light" aria-hidden />
              Mon–Sat 7:30am – 7:00pm
            </span>
            <a
              href={BUSINESS_TEL}
              className="-my-2 inline-flex items-center gap-1.5 py-2 font-bold text-white transition-colors hover:text-copper-light"
            >
              <Phone className="h-4 w-4 text-copper-light" aria-hidden />
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          "border-b transition-all duration-300",
          scrolled
            ? "border-border bg-background/90 shadow-[0_8px_30px_-12px_rgb(15_23_42/0.18)] backdrop-blur-xl"
            : "border-transparent bg-background",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 transition-all duration-300 sm:px-6 lg:px-8",
            scrolled ? "py-2.5" : "py-4",
          )}
        >
          <Logo compact={scrolled} />

          <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-8">
            <Link
              to="/"
              className={navLink}
              activeProps={{ className: navLinkActive }}
              activeOptions={{ exact: true }}
            >
              Home
            </Link>

            {/* Services mega menu */}
            <div className="group relative">
              <Link
                to="/services"
                className={cn(navLink, "inline-flex items-center gap-1")}
                activeProps={{ className: navLinkActive }}
              >
                Services
                <ChevronDown
                  className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180"
                  aria-hidden
                />
              </Link>
              <div className="invisible absolute left-1/2 top-full w-[760px] -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <div className="grid grid-cols-3 gap-6 rounded-2xl border border-border bg-card p-6 shadow-2xl shadow-navy/10">
                  {SERVICE_CATEGORIES.map((cat) => (
                    <div key={cat}>
                      <p className="eyebrow mb-3">{cat}</p>
                      <ul className="space-y-1">
                        {SERVICES.filter((s) => s.category === cat).map((s) => (
                          <li key={s.slug}>
                            <Link
                              to="/services/$serviceSlug"
                              params={{ serviceSlug: s.slug }}
                              className="group/item flex items-start justify-between gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                            >
                              <span>{s.name}</span>
                              <ArrowRight
                                className="mt-0.5 h-4 w-4 shrink-0 -translate-x-1 text-copper opacity-0 transition-all group-hover/item:translate-x-0 group-hover/item:opacity-100"
                                aria-hidden
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div className="col-span-3 flex items-center justify-between rounded-xl bg-navy px-5 py-4 text-white">
                    <span className="text-sm">
                      <span className="font-bold">Boilers from £1,600</span>
                      <span className="text-slate-300"> — fitted, flushed &amp; registered.</span>
                    </span>
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-copper-light hover:text-white"
                    >
                      All services <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Areas dropdown */}
            <div className="group relative">
              <button
                type="button"
                className={cn(navLink, "inline-flex items-center gap-1")}
                aria-haspopup="true"
              >
                Areas we cover
                <ChevronDown
                  className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180"
                  aria-hidden
                />
              </button>
              <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <ul className="rounded-2xl border border-border bg-card p-2 shadow-2xl shadow-navy/10">
                  {LOCATIONS.map((loc) => (
                    <li key={loc.slug}>
                      <Link
                        to="/locations/$locationSlug"
                        params={{ locationSlug: loc.slug }}
                        className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                      >
                        <span>{loc.name}</span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {loc.postcodes[0]}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Link to="/about" className={navLink} activeProps={{ className: navLinkActive }}>
              About
            </Link>
            <Link to="/contact" className={navLink} activeProps={{ className: navLinkActive }}>
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-copper-dark sm:inline-flex"
            >
              Free quote
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[60] lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
        inert={!open}
      >
        <div
          className={cn(
            "absolute inset-0 bg-navy-dark/60 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setOpen(false)}
        />
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={cn(
            "absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-background shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <Logo compact />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="space-y-1 font-display text-2xl font-semibold">
              {[
                { to: "/", label: "Home" },
                { to: "/services", label: "All services" },
                { to: "/about", label: "About us" },
                { to: "/contact", label: "Contact & quote" },
              ].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="block py-2 text-foreground hover:text-copper">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <details className="group mt-6 border-t border-border pt-4">
              <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">
                Services
                <ChevronDown
                  className="h-4 w-4 transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <ul className="mt-2 space-y-1">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to="/services/$serviceSlug"
                      params={{ serviceSlug: s.slug }}
                      className="block rounded-lg px-2 py-2 text-[0.95rem] font-semibold text-foreground hover:bg-secondary"
                    >
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>

            <details className="group border-t border-border pt-4">
              <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">
                Areas we cover
                <ChevronDown
                  className="h-4 w-4 transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <ul className="mt-2 space-y-1">
                {LOCATIONS.map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      to="/locations/$locationSlug"
                      params={{ locationSlug: loc.slug }}
                      className="flex items-center justify-between rounded-lg px-2 py-2 text-[0.95rem] font-semibold text-foreground hover:bg-secondary"
                    >
                      {loc.name}
                      <span className="font-mono text-xs text-muted-foreground">
                        {loc.postcodes[0]}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </nav>
          <div className="space-y-2 border-t border-border p-5">
            <a
              href={BUSINESS_TEL}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-navy py-3.5 font-bold text-white"
            >
              <Phone className="h-4 w-4 text-copper-light" aria-hidden />
              Call {BUSINESS.phoneDisplay}
            </a>
            <Link
              to="/contact"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 font-bold text-primary-foreground"
            >
              Request a free quote
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

/** Thumb-reach Call / Quote bar shown on phones. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={BUSINESS_TEL}
          className="flex items-center justify-center gap-2 rounded-full bg-navy py-3 text-sm font-bold text-white"
        >
          <Phone className="h-4 w-4 text-copper-light" aria-hidden />
          Call now
        </a>
        <Link
          to="/contact"
          className="flex items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-bold text-primary-foreground"
        >
          Free quote
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy-dark pb-24 text-slate-300 md:pb-0">
      <div className="bg-blueprint absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <div className="flex items-center gap-4">
              <span className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-black ring-1 ring-copper/40">
                <img
                  src={REAL_IMAGES.logo}
                  alt={altFor(REAL_IMAGES.logo, "L H Plumbing & Heating logo")}
                  width={64}
                  height={64}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </span>
              <p className="font-display text-2xl font-semibold leading-tight text-white">
                L H Plumbing <span className="italic text-copper-light">&amp;</span> Heating
              </p>
            </div>
            <p className="max-w-sm leading-relaxed">
              Family-run, Gas Safe registered plumbing and heating engineers based in Cwmllynfell.
              Fully insured, honestly priced and proud of every job.
            </p>
            <address className="not-italic text-sm leading-relaxed">
              <span className="font-semibold text-white">{BUSINESS.name}</span>
              <br />
              {BUSINESS.address.street}, {BUSINESS.address.village}
              <br />
              {BUSINESS.address.city} {BUSINESS.address.postcode}
            </address>
          </div>

          <div className="lg:col-span-3">
            <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-copper-light">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services/$serviceSlug"
                    params={{ serviceSlug: s.slug }}
                    className="transition-colors hover:text-white"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-copper-light">
              Areas
            </h2>
            <ul className="space-y-2.5 text-sm">
              {LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    to="/locations/$locationSlug"
                    params={{ locationSlug: loc.slug }}
                    className="transition-colors hover:text-white"
                  >
                    {loc.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link to="/about" className="transition-colors hover:text-white">
                  About us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-5 lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-copper-light">
              Get in touch
            </h2>
            <a
              href={BUSINESS_TEL}
              className="group flex items-center gap-3 font-display text-3xl font-semibold text-white"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary transition-transform group-hover:scale-110">
                <Phone className="h-5 w-5" aria-hidden />
              </span>
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={`mailto:${BUSINESS.email}`}
              className="flex items-center gap-2 text-sm hover:text-white"
            >
              <Mail className="h-4 w-4 text-copper-light" aria-hidden />
              {BUSINESS.email}
            </a>
            <p className="flex items-start gap-2 text-sm">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-copper-light" aria-hidden />
              {BUSINESS.hours}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-copper-light"
              >
                <Facebook className="h-4 w-4" aria-hidden /> Facebook
              </a>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-copper-light"
              >
                <MapPin className="h-4 w-4" aria-hidden /> Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name} (trading as {BUSINESS.tradingName}). All
            rights reserved.
          </p>
          <p className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-copper-light" aria-hidden />
            Gas Safe Registered · South Wales
          </p>
        </div>
      </div>
    </footer>
  );
}

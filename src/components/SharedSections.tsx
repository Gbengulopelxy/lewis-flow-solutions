/**
 * Reusable page sections shared across the site.
 * Heading rule: every page owns exactly one <h1> (in PageHero or the home hero);
 * sections use <h2>, items inside sections use <h3>.
 */
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  ShieldCheck,
  MapPin,
  Plus,
  PhoneCall,
  ClipboardCheck,
  HardHat,
  BadgeCheck,
  PoundSterling,
  Clock,
} from "lucide-react";
import { REAL_IMAGES, LOCATIONS, SERVICES, BUSINESS, BUSINESS_TEL } from "@/lib/business-data";
import type { ServiceDetail } from "@/lib/business-data";
import { altFor } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { HeroSlideshow, ParallaxImage, PipeRun, Reveal } from "@/components/motion";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

/* ------------------------------- Primitives -------------------------------- */

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={cn("eyebrow", light && "text-copper-light")}>
      <span className="rule-copper" aria-hidden />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  light = false,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl space-y-4",
        align === "center" && "mx-auto text-center [&_.eyebrow]:justify-center",
        className,
      )}
    >
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          "font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl",
          light ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "text-lg leading-relaxed",
            light ? "text-slate-300" : "text-muted-foreground",
          )}
        >
          {lead}
        </p>
      )}
    </Reveal>
  );
}

export function PrimaryButton({
  children,
  to,
  href,
  variant = "copper",
  className,
}: {
  children: ReactNode;
  to?: string | undefined;
  href?: string | undefined;
  variant?: "copper" | "light" | "outline-light" | "navy";
  className?: string | undefined;
}) {
  const styles = {
    copper: "bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:bg-copper-dark",
    light: "bg-white text-navy-dark hover:bg-copper-light",
    "outline-light": "border border-white/30 text-white hover:border-white hover:bg-white/10",
    navy: "bg-navy text-white hover:bg-navy-dark",
  }[variant];
  const cls = cn(
    "group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-[0.95rem] font-bold transition-all duration-300 hover:-translate-y-0.5",
    styles,
    className,
  );
  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to ?? "/contact"} className={cls}>
      {children}
    </Link>
  );
}

export function CallButton({
  variant = "copper" as const,
  className,
}: {
  variant?: "copper" | "light" | "outline-light" | "navy";
  className?: string;
}) {
  return (
    <PrimaryButton href={BUSINESS_TEL} variant={variant} className={className}>
      <Phone className="h-[18px] w-[18px]" aria-hidden />
      Call {BUSINESS.phoneDisplay}
    </PrimaryButton>
  );
}

export function QuoteButton({
  variant = "light" as const,
  label = "Get a free quote",
}: {
  variant?: "copper" | "light" | "outline-light" | "navy";
  label?: string;
}) {
  return (
    <PrimaryButton to="/contact" variant={variant}>
      {label}
      <ArrowRight
        className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1"
        aria-hidden
      />
    </PrimaryButton>
  );
}

/* -------------------------------- Breadcrumbs ------------------------------ */

export type Crumb = { name: string; to?: string; params?: Record<string, string> };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-300">
        {items.map((c, i) => (
          <li key={c.name} className="flex items-center gap-2">
            {c.to ? (
              <Link
                to={c.to}
                {...(c.params ? { params: c.params as never } : {})}
                className="transition-colors hover:text-white"
              >
                {c.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-copper-light">
                {c.name}
              </span>
            )}
            {i < items.length - 1 && (
              <span aria-hidden className="text-slate-500">
                /
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* --------------------------------- PageHero -------------------------------- */

export function PageHero({
  eyebrow,
  title,
  lead,
  images,
  breadcrumbs,
  children,
  aside,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  images: { src: string; alt: string }[];
  breadcrumbs?: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative isolate flex min-h-[78vh] items-end overflow-hidden bg-navy-dark text-white">
      <HeroSlideshow
        images={images}
        overlayClassName="bg-[linear-gradient(100deg,oklch(0.17_0.032_252/0.94)_0%,oklch(0.17_0.032_252/0.78)_45%,oklch(0.17_0.032_252/0.25)_100%)]"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-dark/80 to-transparent"
        aria-hidden
      />
      <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-12 lg:items-end lg:px-8 lg:pb-20">
        <div className="space-y-7 lg:col-span-8">
          {breadcrumbs && (
            <Reveal>
              <Breadcrumbs items={breadcrumbs} />
            </Reveal>
          )}
          {eyebrow && (
            <Reveal delay={80}>
              <Eyebrow light>{eyebrow}</Eyebrow>
            </Reveal>
          )}
          <Reveal delay={140}>
            <h1 className="font-display text-5xl font-semibold leading-[1] tracking-tight sm:text-6xl lg:text-7xl">
              {title}
            </h1>
          </Reveal>
          {lead && (
            <Reveal delay={220}>
              <p className="max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">{lead}</p>
            </Reveal>
          )}
          {children && <Reveal delay={300}>{children}</Reveal>}
        </div>
        {aside && (
          <Reveal variant="right" delay={360} className="lg:col-span-4">
            {aside}
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* --------------------------------- TrustBar -------------------------------- */

export function TrustBar({ className }: { className?: string }) {
  const items = [
    { icon: ShieldCheck, title: "Gas Safe Registered", text: "Every gas job certified" },
    { icon: PoundSterling, title: "Boilers from £1,600", text: "Fixed, written quotes" },
    { icon: BadgeCheck, title: "Up to 10-year warranty", text: "Registered for you" },
    { icon: Clock, title: "Mon–Sat 7:30–7pm", text: "Emergency callouts" },
  ];
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-border lg:grid-cols-4",
        className,
      )}
    >
      {items.map((it, i) => (
        <Reveal
          key={it.title}
          delay={i * 90}
          className="flex flex-col items-start gap-3 bg-card p-5 sm:flex-row sm:items-center sm:gap-4 sm:p-6"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-copper sm:h-12 sm:w-12">
            <it.icon className="h-6 w-6" aria-hidden />
          </span>
          <span>
            <span className="block font-bold leading-tight text-foreground">{it.title}</span>
            <span className="text-sm text-muted-foreground">{it.text}</span>
          </span>
        </Reveal>
      ))}
    </div>
  );
}

/* -------------------------------- ServiceCard ------------------------------ */

export function ServiceCard({
  service,
  index = 0,
  headingAs: Heading = "h3",
}: {
  service: ServiceDetail;
  index?: number;
  headingAs?: "h3" | "h4";
}) {
  return (
    <Reveal delay={(index % 3) * 100} className="h-full">
      <Link
        to="/services/$serviceSlug"
        params={{ serviceSlug: service.slug }}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-copper/50 hover:shadow-2xl hover:shadow-navy/10"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
          <img
            src={service.primaryImage}
            alt={altFor(service.primaryImage, service.name)}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
          />
          <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-foreground backdrop-blur">
            {service.category}
          </span>
          <span className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-5 w-5" aria-hidden />
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <Heading className="font-display text-2xl font-semibold leading-tight text-foreground">
            {service.name}
          </Heading>
          <p className="flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
            {service.shortDesc}
          </p>
          <span className="inline-flex items-center gap-2 pt-2 text-sm font-bold text-copper">
            Learn more
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

/* ----------------------------- ProcessSection ------------------------------ */

export function ProcessSection() {
  const steps = [
    {
      icon: PhoneCall,
      title: "Tell us what you need",
      text: "Call 01639 830810 or send a quote request. Describe the fault or project and we'll give honest first advice on the phone.",
    },
    {
      icon: ClipboardCheck,
      title: "Free survey & fixed quote",
      text: "We visit, measure and check your system, then send a clear written price. No hidden extras, no pressure.",
    },
    {
      icon: HardHat,
      title: "Tidy, certified workmanship",
      text: "Dust sheets down, Gas Safe procedures followed, every joint pressure-tested. Water and heating restored each evening wherever possible.",
    },
    {
      icon: BadgeCheck,
      title: "Sign-off & aftercare",
      text: "Benchmark, building control and manufacturer warranty registration handled for you, plus a reminder when your service is due.",
    },
  ];

  return (
    <section
      className="relative overflow-hidden bg-navy-dark py-24 text-white sm:py-32"
      aria-labelledby="process-heading"
    >
      <div className="bg-blueprint absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
          <Reveal className="space-y-5">
            <Eyebrow light>How we work</Eyebrow>
            <h2
              id="process-heading"
              className="font-display text-4xl font-semibold leading-[1.05] sm:text-5xl"
            >
              From first call to <span className="italic text-copper-light">signed-off</span>, in
              four clear steps
            </h2>
            <p className="text-lg leading-relaxed text-slate-300">
              No vague quotes, no unreturned calls. You speak to the engineer who does the work, and
              you know the price before we lift a floorboard.
            </p>
            <div className="pt-3">
              <CallButton />
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-7">
          <PipeRun className="absolute bottom-6 left-[27px] top-6 hidden sm:block" />
          <ol className="space-y-6">
            {steps.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                variant="left"
                delay={i * 60}
                className="relative flex gap-6"
              >
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-copper/50 bg-navy text-copper-light shadow-[0_0_0_6px_oklch(0.17_0.032_252)]">
                  <s.icon className="h-6 w-6" aria-hidden />
                </span>
                <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm">
                  <p className="font-mono text-xs font-bold text-copper-light">STEP 0{i + 1}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-300">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* --------------------------- ParallaxStatementBand -------------------------- */

export function ParallaxStatementBand({
  image = "https://vibe.filesafe.space/1795802515574152404/assets/a757e7ba-7697-4531-ba9b-e32b2e7530ee.png",
  quote = "Behind every pristine tile is pipework built to last decades.",
  caption = "Pressure-tested joints · Tanked wet areas · Signed-off gas work",
}: {
  image?: string;
  quote?: string;
  caption?: string;
}) {
  return (
    <section aria-label="Our standard of work" className="relative">
      <ParallaxImage
        src={image}
        alt={altFor(image, "Finished bathroom installation by L H Plumbing & Heating")}
        strength={0.32}
        className="h-[72vh] min-h-[480px] bg-navy-dark"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/55 to-navy-dark/20" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
            <Reveal className="max-w-4xl">
              <p className="font-display text-4xl font-medium italic leading-[1.1] text-white sm:text-6xl">
                “{quote}”
              </p>
              <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-copper-light">
                {caption}
              </p>
            </Reveal>
          </div>
        </div>
      </ParallaxImage>
    </section>
  );
}

/* ---------------------------- Finished workmanship -------------------------- */

export function FinishedWorkmanshipSection({
  title = "Real work, in real South Wales homes",
  lead = "No stock photography here. These are bathrooms we stripped out, tanked, plumbed and tiled ourselves.",
}: {
  title?: string;
  lead?: string;
}) {
  const works = [
    {
      image: REAL_IMAGES.bathroomTiled1,
      title: "Full-height stone tiling & concealed valve",
      tag: "Cwmllynfell",
      strength: 0.22,
      className: "lg:mt-0",
    },
    {
      image: REAL_IMAGES.bathroomTiled2,
      title: "Complete suite with slate-effect finish",
      tag: "Swansea Valley",
      strength: 0.3,
      className: "lg:mt-24",
    },
    {
      image: REAL_IMAGES.bathroomProgress,
      title: "First-fix pipework before panelling",
      tag: "Behind the scenes",
      strength: 0.18,
      className: "lg:mt-10",
    },
  ];

  return (
    <section className="bg-section-sand py-24 sm:py-32" aria-labelledby="work-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal className="max-w-2xl space-y-4">
            <Eyebrow>Recent projects</Eyebrow>
            <h2
              id="work-heading"
              className="font-display text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl"
            >
              {title}
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">{lead}</p>
          </Reveal>
          <Reveal delay={150}>
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 font-bold text-copper hover:underline"
            >
              More on our Facebook page <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {works.map((w, i) => (
            <Reveal key={w.title} variant="unveil" delay={i * 120} className={w.className}>
              <figure className="group">
                <ParallaxImage
                  src={w.image}
                  alt={altFor(w.image, w.title)}
                  strength={w.strength}
                  className="aspect-[3/4] rounded-2xl bg-secondary"
                  imgClassName="transition-[filter] duration-700 group-hover:saturate-[1.15]"
                >
                  <span className="absolute left-4 top-4 rounded-full bg-navy-dark/80 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white backdrop-blur">
                    {w.tag}
                  </span>
                </ParallaxImage>
                <figcaption className="mt-4 flex items-start justify-between gap-4">
                  <span className="font-display text-xl font-semibold text-foreground">
                    {w.title}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Areas we cover ------------------------------ */

export function DedicatedCoverageSection({
  currentLocationSlug,
}: {
  currentLocationSlug?: string;
}) {
  const list = currentLocationSlug
    ? LOCATIONS.filter((l) => l.slug !== currentLocationSlug)
    : LOCATIONS;

  return (
    <section className="bg-background py-24 sm:py-32" aria-labelledby="areas-heading">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-5">
          <Reveal className="space-y-4">
            <Eyebrow>Areas we cover</Eyebrow>
            <h2
              id="areas-heading"
              className="font-display text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl"
            >
              {currentLocationSlug
                ? "Other areas we cover"
                : "Local engineers, minutes from your door"}
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Based at {BUSINESS.address.street}, {BUSINESS.address.village} (
              {BUSINESS.address.postcode}), we cover Swansea, Neath, Port Talbot, Ammanford and the
              Upper Swansea Valley with no travel surcharges.
            </p>
          </Reveal>
          <Reveal delay={120} className="rounded-2xl bg-navy p-7 text-white">
            <p className="font-display text-2xl font-semibold">Not sure if we reach you?</p>
            <p className="mt-2 text-slate-300">
              We regularly work across the surrounding valleys. Give us a quick call to check
              availability.
            </p>
            <a
              href={BUSINESS_TEL}
              className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-copper-light hover:text-white"
            >
              <Phone className="h-4 w-4" aria-hidden /> {BUSINESS.phoneDisplay}
            </a>
          </Reveal>
        </div>

        <ul className="divide-y divide-border border-y border-border lg:col-span-7">
          {list.map((loc, i) => (
            <Reveal as="li" key={loc.slug} delay={i * 70}>
              <Link
                to="/locations/$locationSlug"
                params={{ locationSlug: loc.slug }}
                className="group flex items-center gap-5 py-6 transition-colors"
              >
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl sm:h-20 sm:w-24">
                  <img
                    src={loc.images[0] ?? ""}
                    alt={altFor(loc.images[0] ?? "", `${loc.name} scenery`)}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </span>
                <span className="flex-1">
                  <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-copper" aria-hidden /> {loc.county}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-foreground transition-colors group-hover:text-copper sm:text-3xl">
                    {loc.name}
                  </h3>
                </span>
                <span className="hidden font-mono text-sm text-muted-foreground sm:block">
                  {loc.postcodes.filter((p) => /^SA\d+$/.test(p)).join(" · ")}
                </span>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowRight
                    className="h-5 w-5 transition-transform group-hover:-rotate-45"
                    aria-hidden
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------ Services grid ------------------------------ */

export function CoreServicesGridSection({
  currentServiceSlug,
  title = "More ways we can help",
  lead = "Each service has its own page with what's included, pricing guidance and answers to common questions.",
}: {
  currentServiceSlug?: string;
  title?: string;
  lead?: string;
}) {
  const list = (
    currentServiceSlug ? SERVICES.filter((s) => s.slug !== currentServiceSlug) : SERVICES
  ).slice(0, 6);
  return (
    <section
      className="bg-section-navy-soft py-24 sm:py-32"
      aria-labelledby="more-services-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl space-y-4">
            <Eyebrow>Our services</Eyebrow>
            <h2
              id="more-services-heading"
              className="font-display text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl"
            >
              {title}
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">{lead}</p>
          </Reveal>
          <Link
            to="/services"
            className="inline-flex min-h-11 items-center gap-2 font-bold text-copper hover:underline"
          >
            View all services <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------- FAQ ----------------------------------- */

export const DEFAULT_FAQS = [
  {
    q: "Are L H Plumbing & Heating Gas Safe registered?",
    a: "Yes. L H Plumbing & Heating is Gas Safe registered for domestic gas work, including combi boiler installations, gas appliance repairs and Landlord Gas Safety Records (CP12). We carry our Gas Safe ID card on every visit.",
  },
  {
    q: "How much does a new combi boiler cost in South Wales?",
    a: "Our combi boiler installations start from £1,600, including the boiler, flue, magnetic filter, chemical flush and benchmark registration. You get a fixed written quote after a free survey, with no hidden extras.",
  },
  {
    q: "Do you supply and fit complete bathrooms, including tiling?",
    a: "Yes. We handle turnkey bathroom and wetroom refurbishments from strip-out to final polish: plumbing, waste re-routing, tanking, stone and porcelain tiling, sanitaryware, vanity units and shower screens.",
  },
  {
    q: "Which areas of South Wales do you cover?",
    a: "We are based in Cwmllynfell (SA9 2GT) and cover Swansea, Neath, Port Talbot, Ammanford, Ystradgynlais, Ystalyfera, Pontardawe and surrounding valley communities, with no travel surcharges.",
  },
  {
    q: "Do you offer emergency callouts for leaks and boiler breakdowns?",
    a: "Yes. For burst pipes, major leaks or a total loss of heating or hot water, call 01639 830810 for the fastest response. We prioritise vulnerable households and homes without heating.",
  },
];

export function GeneralFaqSection({
  title = "Frequently asked questions",
  lead = "Straight answers from the engineers who do the work.",
  faqs = DEFAULT_FAQS,
}: {
  title?: string;
  lead?: string;
  faqs?: { q: string; a: string }[];
}) {
  return (
    <section className="bg-card py-24 sm:py-32" aria-labelledby="faq-heading">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Reveal className="space-y-5 lg:col-span-4">
          <Eyebrow>Good to know</Eyebrow>
          <h2
            id="faq-heading"
            className="font-display text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl"
          >
            {title}
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">{lead}</p>
          <p className="text-muted-foreground">
            Can't see your question?{" "}
            <a href={BUSINESS_TEL} className="font-bold text-copper hover:underline">
              Call {BUSINESS.phoneDisplay}
            </a>
          </p>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-8">
          <FaqAccordion faqs={faqs} />
        </Reveal>
      </div>
    </section>
  );
}

export function FaqAccordion({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="border-t border-border">
      {faqs.map((f, i) => (
        <AccordionItem key={f.q} value={`faq-${i}`} className="border-b border-border">
          <AccordionTrigger className="group py-6 text-left font-display text-xl font-semibold text-foreground hover:no-underline sm:text-2xl [&>svg]:hidden">
            <span className="pr-6">{f.q}</span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:border-copper group-data-[state=open]:rotate-45 group-data-[state=open]:border-primary group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground">
              <Plus className="h-5 w-5" aria-hidden />
            </span>
          </AccordionTrigger>
          {/* forceMount keeps answers in the server-rendered HTML for search & AI crawlers */}
          <AccordionContent
            forceMount
            className="max-w-3xl pb-6 text-[1.05rem] leading-relaxed text-muted-foreground"
          >
            {f.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

/* --------------------------------- CTA band -------------------------------- */

export function CtaBand({
  title = "Ready to sort your heating, bathroom or leak?",
  lead = "Free surveys, fixed written quotes and Gas Safe certified work across Swansea, Neath, Port Talbot and Ammanford.",
  image = REAL_IMAGES.bathroomTiled1,
}: {
  title?: string;
  lead?: string;
  image?: string;
}) {
  return (
    <section aria-labelledby="cta-heading" className="relative">
      <ParallaxImage
        src={image}
        alt={altFor(image, "Bathroom installation by L H Plumbing & Heating")}
        strength={0.3}
        className="min-h-[560px] bg-navy-dark"
      >
        <div className="absolute inset-0 bg-navy-dark/80" />
        <div className="bg-blueprint absolute inset-0 opacity-50" aria-hidden />
        <div className="relative mx-auto flex min-h-[560px] max-w-4xl flex-col items-center justify-center px-4 py-24 text-center text-white sm:px-6">
          <Reveal className="space-y-6">
            <Eyebrow light>Free, no-obligation quotes</Eyebrow>
            <h2
              id="cta-heading"
              className="font-display text-4xl font-semibold leading-[1.05] sm:text-6xl"
            >
              {title}
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-300">{lead}</p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <CallButton />
              <QuoteButton />
            </div>
          </Reveal>
        </div>
      </ParallaxImage>
    </section>
  );
}

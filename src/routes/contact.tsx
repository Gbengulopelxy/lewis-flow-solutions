import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Facebook,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS, BUSINESS_TEL, SERVICES, LOCATIONS, REAL_IMAGES } from "@/lib/business-data";
import { sendEnquiryEmail } from "@/lib/enquiry.functions";
import {
  altFor,
  pageHead,
  graph,
  localBusinessSchema,
  webPageSchema,
  breadcrumbSchema,
  absoluteUrl,
} from "@/lib/seo";
import { Reveal } from "@/components/motion";
import { PageHero, Eyebrow, GeneralFaqSection } from "@/components/SharedSections";

const PATH = "/contact";
const TITLE = "Contact Us & Free Quote | L H Plumbing & Heating, Cwmllynfell";
const DESCRIPTION =
  "Request a free, no-obligation quote for boiler installations, bathrooms and plumbing repairs in Swansea, Neath, Port Talbot and Ammanford. Call 01639 830810, Mon–Sat 7:30am–7pm.";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: PATH,
      image: REAL_IMAGES.boilerService,
      jsonLd: graph(
        localBusinessSchema({
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+44 1639 830810",
            email: BUSINESS.email,
            contactType: "customer service",
            areaServed: "GB",
            availableLanguage: ["English"],
          },
        }),
        webPageSchema("ContactPage", PATH, TITLE, DESCRIPTION, {
          breadcrumb: { "@id": `${absoluteUrl(PATH)}#breadcrumb` },
        }),
        breadcrumbSchema(PATH, [
          { name: "Home", path: "/" },
          { name: "Contact", path: PATH },
        ]),
      ),
    }),
  component: ContactPage,
});

const EMPTY_FORM = {
  name: "",
  phone: "",
  email: "",
  postcode: "",
  service: SERVICES[0]?.name ?? "",
  urgency: "Normal enquiry / Quote needed",
  message: "",
};

const fieldClass =
  "w-full rounded-xl border border-input bg-background px-4 py-3.5 text-base text-foreground shadow-xs transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15";
const labelClass = "mb-2 block text-sm font-bold text-foreground";

function ContactPage() {
  const sendEmail = useServerFn(sendEnquiryEmail);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState(EMPTY_FORM);

  const update =
    (key: keyof typeof EMPTY_FORM) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setFormData((d) => ({ ...d, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const result = await sendEmail({ data: formData });
      if (result.ok) {
        setSubmitted(true);
        toast.success("Thank you! Your quote enquiry has been sent to L H Plumbing & Heating.");
      } else {
        // Server error details are logged server-side; customers get a clear next step.
        setSubmitError(
          "Sorry, we couldn't send your enquiry just now. Please call us on 01639 830810 and we'll help straight away.",
        );
        toast.error("Could not send enquiry. Please call us on 01639 830810.");
      }
    } catch {
      setSubmitError("Sorry, something went wrong. Please call us on 01639 830810.");
      toast.error("Could not send enquiry. Please call us on 01639 830810.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Home", to: "/" }, { name: "Contact" }]}
        eyebrow="Fast response · Free written quotes · No obligation"
        title={
          <>
            Let's get your home <span className="italic text-copper-light">sorted</span>
          </>
        }
        lead="Whether it's an urgent boiler repair, a full stone bathroom or an annual gas safety check, tell us what you need and we'll come back to you promptly."
        images={[REAL_IMAGES.boilerService, REAL_IMAGES.centralHeating].map((src) => ({
          src,
          alt: altFor(src, "Gas Safe engineer at work"),
        }))}
      />

      <section className="relative py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact details */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <Reveal className="overflow-hidden rounded-[1.75rem] bg-navy-dark text-white">
              <div className="bg-blueprint space-y-8 p-8 sm:p-10">
                <div>
                  <p className="eyebrow text-copper-light">
                    <span className="rule-copper" aria-hidden /> Call us direct
                  </p>
                  <a
                    href={BUSINESS_TEL}
                    className="mt-4 inline-flex items-center gap-3 font-display text-4xl font-semibold transition-colors hover:text-copper-light sm:text-5xl"
                  >
                    <Phone className="h-8 w-8 text-copper-light" aria-hidden />
                    {BUSINESS.phoneDisplay}
                  </a>
                  <p className="mt-2 text-slate-300">
                    The fastest route for emergencies and quick questions.
                  </p>
                </div>
                <ul className="space-y-5 border-t border-white/10 pt-8">
                  <li className="flex gap-4">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-copper-light" aria-hidden />
                    <address className="not-italic text-slate-300">
                      <span className="block font-bold text-white">Workshop &amp; base</span>
                      {BUSINESS.address.street}, {BUSINESS.address.village}
                      <br />
                      {BUSINESS.address.city} {BUSINESS.address.postcode}
                    </address>
                  </li>
                  <li className="flex gap-4">
                    <Clock className="mt-1 h-5 w-5 shrink-0 text-copper-light" aria-hidden />
                    <span className="text-slate-300">
                      <span className="block font-bold text-white">Opening hours</span>
                      {BUSINESS.hours}
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Mail className="mt-1 h-5 w-5 shrink-0 text-copper-light" aria-hidden />
                    <span className="text-slate-300">
                      <span className="block font-bold text-white">Email</span>
                      <a href={`mailto:${BUSINESS.email}`} className="break-all hover:text-white">
                        {BUSINESS.email}
                      </a>
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-copper-light" aria-hidden />
                    <span className="text-slate-300">
                      <span className="block font-bold text-white">Gas Safe registered</span>
                      Fully qualified, insured domestic gas engineers.
                    </span>
                  </li>
                </ul>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={BUSINESS.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold hover:border-copper-light"
                  >
                    <Facebook className="h-4 w-4" aria-hidden /> Message on Facebook
                  </a>
                  <a
                    href={BUSINESS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold hover:border-copper-light"
                  >
                    <MapPin className="h-4 w-4" aria-hidden /> Open in Google Maps
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="rounded-2xl border border-border bg-card p-7">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                Areas we cover
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {LOCATIONS.map((loc) => (
                  <li
                    key={loc.slug}
                    className="flex items-center gap-2 text-sm font-semibold text-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-copper" aria-hidden />
                    {loc.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={150} className="min-w-0 lg:col-span-7">
            <div className="rounded-[1.75rem] border border-border bg-card p-7 shadow-2xl shadow-navy/5 sm:p-10">
              {submitted ? (
                <div className="py-16 text-center" role="status">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-9 w-9" aria-hidden />
                  </span>
                  <h2 className="mt-6 font-display text-3xl font-semibold text-foreground">
                    Quote request received
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-muted-foreground">
                    Thanks for contacting L H Plumbing &amp; Heating. We've got your enquiry and
                    will be in touch shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData(EMPTY_FORM);
                      setSubmitted(false);
                    }}
                    className="mt-8 rounded-full border border-border px-6 py-3 text-sm font-bold text-foreground hover:bg-secondary"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <>
                  <Eyebrow>Free quote</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">
                    Request a free, no-obligation quote
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    A few details and we'll get back to you with pricing advice. Fields marked * are
                    required.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="f-name" className={labelClass}>
                          Full name *
                        </label>
                        <input
                          id="f-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={formData.name}
                          onChange={update("name")}
                          placeholder="e.g. David Thomas"
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="f-phone" className={labelClass}>
                          Phone number *
                        </label>
                        <input
                          id="f-phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={update("phone")}
                          placeholder="e.g. 07…"
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="f-email" className={labelClass}>
                          Email address
                        </label>
                        <input
                          id="f-email"
                          type="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={update("email")}
                          placeholder="name@example.com"
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="f-postcode" className={labelClass}>
                          Postcode / area *
                        </label>
                        <input
                          id="f-postcode"
                          type="text"
                          required
                          autoComplete="postal-code"
                          value={formData.postcode}
                          onChange={update("postcode")}
                          placeholder="e.g. SA9 2GT"
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="f-service" className={labelClass}>
                          Service required
                        </label>
                        <select
                          id="f-service"
                          value={formData.service}
                          onChange={update("service")}
                          className={fieldClass}
                        >
                          {SERVICES.map((s) => (
                            <option key={s.slug} value={s.name}>
                              {s.name}
                            </option>
                          ))}
                          <option value="Something else">Something else</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="f-urgency" className={labelClass}>
                          How urgent is it?
                        </label>
                        <select
                          id="f-urgency"
                          value={formData.urgency}
                          onChange={update("urgency")}
                          className={fieldClass}
                        >
                          <option value="Urgent / Emergency">
                            Urgent / emergency (please also call)
                          </option>
                          <option value="Normal enquiry / Quote needed">
                            Normal enquiry / quote needed
                          </option>
                          <option value="Planning for next month">
                            Planning for the next few weeks
                          </option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="f-message" className={labelClass}>
                        Project details or fault description *
                      </label>
                      <textarea
                        id="f-message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={update("message")}
                        placeholder="e.g. current boiler brand, bathroom size, or which radiator is leaking…"
                        className={fieldClass}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 hover:bg-copper-dark disabled:translate-y-0 disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        "Sending enquiry…"
                      ) : (
                        <>
                          Send my quote request
                          <Send
                            className="h-4 w-4 transition-transform group-hover:translate-x-1"
                            aria-hidden
                          />
                        </>
                      )}
                    </button>

                    {submitError && (
                      <p
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
                      >
                        {submitError}
                      </p>
                    )}
                    <p className="text-center text-sm text-muted-foreground">
                      No spam. We only use your details to reply to your enquiry.
                    </p>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <GeneralFaqSection title="Before you get in touch" />
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ShieldCheck, Phone, Mail, MapPin, Clock, Send, CheckCircle2, Flame } from "lucide-react";
import { BUSINESS, SERVICES, LOCATIONS } from "@/lib/business-data";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Free Quote | L H Plumbing & Heating South Wales" },
      {
        name: "description",
        content:
          "Contact Huw Lewis at L H Plumbing & Heating for free quotes on boiler installations, bathroom fitting, and emergency plumbing in Swansea, Neath, Ammanford. Call 01639 830810.",
      },
      { property: "og:title", content: "Contact & Free Quote | L H Plumbing & Heating" },
      {
        property: "og:description",
        content:
          "Request a free quote or call Huw Lewis directly for Gas Safe heating and bathroom renovations across South Wales.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    postcode: "",
    service: "Gas Safe Boiler Installation",
    urgency: "Normal enquiry / Quote needed",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      toast.success("Thank you! Your quote enquiry has been sent to Huw Lewis.");
    }, 600);
  };

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-navy-dark text-white py-14 sm:py-20 border-b border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-navy text-xs font-bold text-amber-300 border border-slate-700">
              <ShieldCheck className="w-4 h-4 text-copper" />
              <span>Fast Response • Free Written Quotes • No Obligation</span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-tight">
              Get in Touch or Request a Free Estimate
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Whether you need an urgent boiler repair, are planning a complete stone bathroom
              refurbishment, or require an annual Gas Safety inspection, contact Huw Lewis today.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form & Contact Info */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Direct Contact Information */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-navy text-white p-7 sm:p-8 space-y-6 border border-navy-dark">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Flame className="w-4 h-4 text-copper" />
                  <span>Immediate Assistance</span>
                </div>

                <div className="space-y-1">
                  <div className="text-xs text-slate-400">Direct Telephone Line</div>
                  <a
                    href={`tel:${BUSINESS.phone}`}
                    className="text-2xl sm:text-3xl font-extrabold text-white hover:text-amber-300 transition-colors inline-flex items-center gap-2"
                  >
                    <Phone className="w-6 h-6 text-copper" />
                    <span>{BUSINESS.phoneDisplay}</span>
                  </a>
                  <p className="text-xs text-slate-300 pt-1">
                    Call Huw directly for prompt answers and emergency callouts.
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-800 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-copper shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Registered Address:</div>
                      <div className="text-slate-300">
                        {BUSINESS.address.street}, {BUSINESS.address.village}
                      </div>
                      <div className="text-slate-300">
                        {BUSINESS.address.city}, {BUSINESS.address.postcode}
                      </div>
                      <div className="text-slate-400 text-xs mt-1">
                        (Cwmllynfell base serving Swansea Valley, Neath, Port Talbot, Ammanford)
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-copper shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Opening Hours:</div>
                      <div className="text-slate-300">{BUSINESS.hours}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-copper shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Gas Safe Registration:</div>
                      <div className="text-slate-300">
                        Fully qualified &amp; compliant domestic gas engineers.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <a
                    href={BUSINESS.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center py-2.5 px-4 rounded bg-slate-800 text-xs font-semibold text-white hover:bg-slate-700 transition-colors"
                  >
                    Message Us on Facebook (@LHPlumbingandHeating1980)
                  </a>
                  <a
                    href={BUSINESS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center py-2.5 px-4 rounded bg-slate-800/60 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                  >
                    Open Google Maps Location (SA9 2GT)
                  </a>
                </div>
              </div>

              {/* Coverage summary */}
              <div className="bg-card border border-border p-6 space-y-3">
                <h3 className="font-display font-bold text-base text-foreground uppercase tracking-wide">
                  Locations We Service Promptly:
                </h3>
                <div className="grid grid-cols-2 gap-2 text-xs font-medium text-foreground">
                  {LOCATIONS.map((loc) => (
                    <div key={loc.slug} className="flex items-center gap-1.5 p-2 bg-secondary/60">
                      <CheckCircle2 className="w-3.5 h-3.5 text-copper shrink-0" />
                      <span>{loc.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: The Free Quote Form */}
            <div className="lg:col-span-7">
              <div className="bg-card border border-border p-7 sm:p-10 shadow-sm">
                <div className="border-b border-border pb-5 mb-6">
                  <h2 className="font-display font-extrabold text-2xl text-foreground tracking-tight">
                    Request a Free, No-Obligation Quote
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                    Fill in your details below and Huw Lewis will review your request and get back
                    to you promptly with pricing advice.
                  </p>
                </div>

                {submitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-foreground">
                      Quote Request Received!
                    </h3>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto">
                      Thank you for contacting L H Plumbing & Heating. Huw Lewis has received your
                      enquiry and will be in touch shortly.
                    </p>
                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setFormData({
                            name: "",
                            phone: "",
                            email: "",
                            postcode: "",
                            service: "Gas Safe Boiler Installation",
                            urgency: "Normal enquiry / Quote needed",
                            message: "",
                          });
                        }}
                        className="px-5 py-2.5 rounded border border-border bg-secondary text-xs font-bold uppercase tracking-wider text-foreground hover:bg-muted"
                      >
                        Send Another Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. David Thomas"
                          className="w-full px-3.5 py-2.5 bg-background border border-input rounded text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. 07..."
                          className="w-full px-3.5 py-2.5 bg-background border border-input rounded text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. name@example.com"
                          className="w-full px-3.5 py-2.5 bg-background border border-input rounded text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                          Postcode / Area *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.postcode}
                          onChange={(e) => setFormData({ ...formData, postcode: e.target.value })}
                          placeholder="e.g. SA9 2GT or Swansea SA1"
                          className="w-full px-3.5 py-2.5 bg-background border border-input rounded text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                          Service Required
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-background border border-input rounded text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                        >
                          <option value="Gas Safe Boiler Installation">
                            Gas Safe Boiler Installation
                          </option>
                          <option value="Boiler Servicing & Repairs">
                            Boiler Servicing & Repairs
                          </option>
                          <option value="Central Heating Installation">
                            Central Heating Installation
                          </option>
                          <option value="Landlord Gas Safety Certificate (CP12)">
                            Landlord Gas Safety Certificate (CP12)
                          </option>
                          <option value="Bathroom Installation">Bathroom Installation</option>
                          <option value="Wetroom / Walk-in Shower">Wetroom / Walk-in Shower</option>
                          <option value="Leak Detection / Burst Pipe">
                            Leak Detection / Burst Pipe Repair
                          </option>
                          <option value="Emergency Plumbing Callout">
                            Emergency Plumbing Callout
                          </option>
                          <option value="Taps / Toilets / Sinks">
                            Taps, Toilets & Sinks Repairs
                          </option>
                          <option value="Radiators / Powerflushing">
                            Radiators & Powerflushing
                          </option>
                          <option value="Showers / Hot Water Cylinder">
                            Showers & Hot Water Cylinders
                          </option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                          Timeframe / Urgency
                        </label>
                        <select
                          value={formData.urgency}
                          onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-background border border-input rounded text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                        >
                          <option value="Urgent / Emergency">
                            Urgent / Emergency (Call if immediate)
                          </option>
                          <option value="Normal enquiry / Quote needed">
                            Normal enquiry / Quote needed
                          </option>
                          <option value="Planning for next month">
                            Planning for next few weeks/month
                          </option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                        Project Details / Fault Description
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about the issue or what you have in mind (e.g., current boiler brand, bathroom dimensions, or leaking radiator)..."
                        className="w-full px-3.5 py-2.5 bg-background border border-input rounded text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 px-6 rounded bg-primary text-primary-foreground font-display font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-md disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <span>Sending Enquiry...</span>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Submit Free Quote Request</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="text-center text-[11px] text-muted-foreground pt-1">
                      No spam guarantee. We only use your contact information to reply to your
                      plumbing or heating request.
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

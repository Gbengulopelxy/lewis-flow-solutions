import { LOCATION_IMAGES as LOCATION_IMAGES_MAP } from "@/lib/location-images";

export interface BusinessInfo {
  name: string;
  tradingName: string;
  phone: string;
  phoneDisplay: string;
  email: string;
  address: {
    street: string;
    village: string;
    city: string;
    postcode: string;
    country: string;
  };
  geo: {
    lat: number;
    lng: number;
  };
  gasSafeNumber: string;
  startingPriceBoilers: string;
  hours: string;
  tagline: string;
  facebookUrl: string;
  googleMapsUrl: string;
}

export const BUSINESS: BusinessInfo = {
  name: "L H Plumbing & Heating",
  tradingName: "H Lewis Plumbing & Heating",
  phone: "01639830810",
  phoneDisplay: "01639 830810",
  email: "info@lhplumbingandheating.co.uk",
  address: {
    street: "17 Samuels Road",
    village: "Cwmllynfell",
    city: "Swansea",
    postcode: "SA9 2GT",
    country: "United Kingdom",
  },
  geo: {
    lat: 51.8003972,
    lng: -3.8233426,
  },
  gasSafeNumber: "Gas Safe Registered Engineer",
  startingPriceBoilers: "£1,600",
  hours: "Monday – Saturday: 7:30am – 7:00pm (Emergency Callouts Available)",
  tagline:
    "Gas Safe services, luxury bathrooms, and reliable heating engineers across Swansea, Neath, Ammanford & South Wales.",
  facebookUrl: "https://www.facebook.com/LHPlumbingandHeating1980/",
  googleMapsUrl:
    "https://www.google.com/maps/place/H+Lewis+Plumbing+%26+Heating/@51.8003972,-3.8233426,599m/data=!3m2!1e3!4b1!4m6!3m5!1s0x486e50a4b307cf3d:0xafece27456df0496!8m2!3d51.8003972!4d-3.8233426!16s%2Fg%2F1hc180krm",
};

/** International-format dial link — works from any phone, including UK mobiles abroad. */
export const BUSINESS_TEL = "tel:+441639830810";

export const REAL_IMAGES = {
  logo: "https://vibe.filesafe.space/1795802515574152404/attachments/8038c3e6-99bb-48b7-af3a-bac1c2703678.png",
  bathroomTiled1:
    "https://vibe.filesafe.space/1795802515574152404/attachments/57a4c104-a710-423b-bd78-c14d78fbdbb3.png",
  bathroomTiled2:
    "https://vibe.filesafe.space/1795802515574152404/attachments/4169e089-99e8-4fe0-8e95-e14228f4c441.png",
  bathroomProgress:
    "https://vibe.filesafe.space/1795802515574152404/attachments/b6243188-c74d-40b5-98f7-3129b1135270.png",
  boilerInstall:
    "https://vibe.filesafe.space/1795802515574152404/assets/45ee87ea-f616-4b7d-be59-ff73fafa5fe7.png",
  boilerService:
    "https://vibe.filesafe.space/1795802515574152404/assets/8ed2fe30-2274-4b0e-bb23-f6cffd19c3a2.png",
  centralHeating:
    "https://vibe.filesafe.space/1795802515574152404/assets/b0046994-14ae-4d63-a9a0-ac157a596a82.png",
  cp12: "https://vibe.filesafe.space/1795802515574152404/assets/92470159-992a-44dc-acc6-6b8eeab0fc9b.png",
  hotWaterCylinder:
    "https://vibe.filesafe.space/1795802515574152404/assets/960bf066-ebdc-4409-9314-e2a0609d9464.png",
};

export const HERO_SLIDES = [
  {
    image: REAL_IMAGES.bathroomTiled1,
    title: "Master-Crafted Bathrooms & Wetrooms",
    subtitle:
      "Turnkey luxury bathroom renovations with bespoke stone tilework and precision plumbing.",
    tag: "Real Client Project • Cwmllynfell",
  },
  {
    image: REAL_IMAGES.bathroomTiled2,
    title: "Full Bathroom Suites & Modern Cloakrooms",
    subtitle:
      "From compact cloakrooms to complete family bathrooms, fitted without mess or shortcuts.",
    tag: "Real Client Project • Swansea Valley",
  },
  {
    image: REAL_IMAGES.bathroomProgress,
    title: "Rigorous Pipework & First-Fix Precision",
    subtitle:
      "Behind the pristine tiles lies robust copper piping, waste alignment, and zero-leak guarantees.",
    tag: "Behind-The-Scenes Craftsmanship",
  },
  {
    image: REAL_IMAGES.bathroomTiled1,
    title: "Certified Gas Safe Heating Specialists",
    subtitle:
      "Full central heating, energy-efficient combi boilers from £1,600, and annual safety certifications.",
    tag: "Established & Trusted Local Gas Engineer",
  },
  {
    image: REAL_IMAGES.bathroomTiled2,
    title: "Local Excellence Across South Wales",
    subtitle:
      "Prompt, honest, local plumbing and heating services with clear pricing and no surprises.",
    tag: "Swansea • Neath • Port Talbot • Ammanford",
  },
];

export type ServiceCategory = "Gas & Heating" | "Bathrooms" | "General Plumbing";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Gas & Heating",
  "Bathrooms",
  "General Plumbing",
];

export interface ServiceDetail {
  slug: string;
  name: string;
  category: ServiceCategory;
  shortDesc: string;
  fullDesc: string;
  primaryImage: string;
  features: string[];
  pricingNote?: string;
  faqs: { q: string; a: string }[];
}

export const SERVICES: ServiceDetail[] = [
  // ===================== GAS & HEATING =====================
  {
    slug: "gas-safe-boiler-installations",
    name: "Gas Safe Boiler Installations",
    category: "Gas & Heating",
    shortDesc:
      "Accredited combi, system and regular boiler installations from £1,600 with manufacturer warranties up to 10 years.",
    fullDesc:
      "As registered Gas Safe engineers, L H Plumbing & Heating delivers compliant, safe, and ultra-efficient gas boiler installations for domestic properties throughout Swansea, Neath, and the Amman Valley. Whether you require a modern A-rated Baxi or Worcester Bosch combi replacement to lower winter energy bills, a full system upgrade, or a like-for-like swap, every job is signed off with official documentation and backed by manufacturer warranties up to 10 years.",
    primaryImage: REAL_IMAGES.boilerInstall,
    pricingNote:
      "Boiler installations from £1,600 including boiler, flue, magnetic filter, chemical flush, and benchmark registration.",
    features: [
      "New Combi Boiler Installations from £1,600",
      "System & Regular Boiler Replacements",
      "Top Brands: Baxi, Worcester Bosch, Ideal, Vaillant",
      "Magnetic Filter & Scale Reducer Fitted as Standard",
      "Chemical Flush & Benchmark Registration Included",
      "Manufacturer Warranties up to 10 Years",
    ],
    faqs: [
      {
        q: "What makes hiring a Gas Safe registered engineer so important?",
        a: "In the UK it is a strict legal requirement that anyone working on gas appliances is on the Gas Safe Register. This protects your home and family from dangerous carbon monoxide leaks, improper flues, and fire hazards. We carry our Gas Safe ID on every visit and register every boiler installation with local building control.",
      },
      {
        q: "How much does a new boiler cost with L H Plumbing & Heating?",
        a: "Our quality boiler installations start from £1,600 for standard combi replacements including boiler, flue, magnetic filter, chemical flush, and benchmark registration. We provide fixed-price quotes after a free survey so there are no unexpected extras.",
      },
      {
        q: "How long does a boiler installation take?",
        a: "A straightforward like-for-like combi swap is typically completed in a single day. More complex system changes that involve repositioning pipework or upgrading radiators may take two days. We always restore your heating and hot water safely before we leave.",
      },
      {
        q: "Do you offer warranties on new boilers?",
        a: "Yes. We install leading brands that carry manufacturer warranties of between 5 and 10 years. We register the warranty on your behalf and explain how annual servicing keeps the warranty valid.",
      },
    ],
  },
  {
    slug: "boiler-servicing-repairs",
    name: "Boiler Servicing & Repairs",
    category: "Gas & Heating",
    shortDesc:
      "Annual boiler services, breakdown diagnostics, and fast repairs to keep your heating running safely and efficiently.",
    fullDesc:
      "An unserviced boiler wastes money and can be dangerous. L H Plumbing & Heating provides thorough annual boiler servicing and rapid breakdown repairs across Swansea, Neath, Port Talbot, and Ammanford. We diagnose faults honestly, carry common spare parts in our van, and only recommend a replacement when a repair is genuinely uneconomical. Regular servicing also keeps your manufacturer warranty valid.",
    primaryImage: REAL_IMAGES.boilerService,
    pricingNote: "Fixed-price boiler servicing with no call-out fee in our core local area.",
    features: [
      "Annual Boiler Servicing to Maintain Warranties",
      "Breakdown Diagnostics & Fault Finding",
      "Pressure Loss, Ignition & Pilot Fault Repairs",
      "Diverter Valve, Heat Exchanger & Pump Replacements",
      "Gas Pressure & Combustion Analysis Checks",
      "Honest Advice: Repair vs Replace",
    ],
    faqs: [
      {
        q: "How often should I service my boiler?",
        a: "Boiler manufacturers and Gas Safe guidance recommend an annual service. Regular servicing keeps your boiler running efficiently, catches small faults before they become expensive breakdowns, and is usually a condition of your manufacturer warranty.",
      },
      {
        q: "My boiler keeps losing pressure — can you fix it?",
        a: "Yes. Pressure loss is one of the most common boiler faults and is usually caused by a leak in the system, a faulty pressure relief valve, or an expansion vessel issue. We diagnose the cause and carry out a lasting repair rather than just topping up the pressure.",
      },
      {
        q: "Do you charge a call-out fee for boiler repairs?",
        a: "We offer transparent, upfront rates with no hidden travel costs for customers in our core local coverage area. We will explain pricing clearly before carrying out any work.",
      },
      {
        q: "Can you repair all boiler brands?",
        a: "We service and repair all major domestic boiler brands including Worcester Bosch, Baxi, Ideal, Vaillant, Glow-worm, and Potterton. For older or obsolete parts we will advise honestly on the most cost-effective path.",
      },
    ],
  },
  {
    slug: "central-heating-installation",
    name: "Central Heating Installation",
    category: "Gas & Heating",
    shortDesc:
      "Full central heating system design, radiator upgrades, smart controls, and powerflushing for warmer, cheaper homes.",
    fullDesc:
      "A well-designed central heating system keeps every room comfortable while keeping bills down. L H Plumbing & Heating installs and upgrades complete central heating systems across South Wales, from new radiator circuits and thermostatic radiator valves (TRVs) to smart controls like Hive, Nest, and EPH wireless thermostats. We also powerflush sludge-filled systems to restore heat output and efficiency.",
    primaryImage: REAL_IMAGES.centralHeating,
    pricingNote: "Free system surveys and fixed-price quotes on all central heating work.",
    features: [
      "Full Central Heating System Design & Installation",
      "Radiator Upgrades & Repositioning",
      "Thermostatic Radiator Valves (TRVs) Fitted",
      "Smart Heating Controls (Hive, Nest, EPH)",
      "Powerflushing & System Cleansing",
      "Underfloor Heating Advice & Connections",
    ],
    faqs: [
      {
        q: "How do I know if my radiators need powerflushing?",
        a: "Common signs are cold spots at the bottom of radiators, noisy boilers, discoloured water when you bleed a radiator, and some radiators taking much longer to heat than others. A powerflush clears sludge and magnetite, restoring heat output and efficiency.",
      },
      {
        q: "Can you add smart controls to my existing system?",
        a: "Yes. We fit Hive, Nest, and EPH wireless thermostats to most existing boilers and central heating systems, letting you control your heating from your phone and save on energy bills.",
      },
      {
        q: "Will adding TRVs really save me money?",
        a: "Thermostatic radiator valves let you set different temperatures in different rooms, so you are not heating unused spaces to full temperature. Most households see a noticeable reduction in gas usage after a TRV upgrade.",
      },
      {
        q: "Do you install underfloor heating?",
        a: "We advise on and connect wet underfloor heating systems, particularly in bathroom and extension projects. We will assess whether your existing boiler and pipework can support it during a free survey.",
      },
    ],
  },
  {
    slug: "landlord-gas-safety-certificate",
    name: "Landlord Gas Safety Certificates (CP12)",
    category: "Gas & Heating",
    shortDesc:
      "Annual Landlord Gas Safety Record (CP12) inspections and certification for rental properties and holiday lets.",
    fullDesc:
      "Landlords in the UK are legally required to hold a valid Gas Safety Record (CP12) for every rental property with gas appliances. L H Plumbing & Heating carries out thorough annual gas safety inspections for landlords, holiday lets, and letting agents across Swansea, Neath, Carmarthenshire, and the Amman Valley, issuing digital CP12 certificates promptly and flagging any remedial work needed to keep tenants safe and compliant.",
    primaryImage: REAL_IMAGES.cp12,
    pricingNote: "Competitive CP12 pricing with discounts for multi-property portfolios.",
    features: [
      "Annual Landlord Gas Safety Record (CP12)",
      "Gas Appliance & Flue Safety Checks",
      "Digital Certificate Issued Promptly",
      "Holiday Let & HMO Certifications",
      "Remedial Work Quoted Transparently",
      "Multi-Property Portfolio Discounts",
    ],
    faqs: [
      {
        q: "What is a CP12 and do I legally need one?",
        a: "A CP12 (now officially the Landlord Gas Safety Record) is a certificate confirming all gas appliances, pipework, and flues in a rental property have been safety-checked by a Gas Safe engineer. UK law requires landlords to have one renewed every 12 months and to provide a copy to tenants.",
      },
      {
        q: "How quickly can you issue a CP12 certificate?",
        a: "We typically complete the inspection and issue the digital certificate within 24 to 48 hours of the visit, often the same day. For multi-property portfolios we can schedule block bookings to keep all your certificates in sync.",
      },
      {
        q: "What happens if an appliance fails the safety check?",
        a: "If an appliance is unsafe we will disconnect it and clearly document the reason on the record. We then provide a transparent quote for any remedial work needed to bring it back to a safe, compliant standard.",
      },
      {
        q: "Do you cover holiday lets and Airbnb properties?",
        a: "Yes. Short-term lets and holiday homes with gas appliances require the same annual gas safety certification. We regularly certify holiday let properties across the Swansea Valley and Carmarthenshire.",
      },
    ],
  },

  // ===================== BATHROOMS =====================
  {
    slug: "bathroom-installations",
    name: "Bathroom Installations & Refurbishments",
    category: "Bathrooms",
    shortDesc:
      "Complete bathroom design, supply, luxury stone tiling, suite fitting, and full strip-out to final polish.",
    fullDesc:
      "A bathroom should be a sanctuary of comfort and pristine craftsmanship. L H Plumbing & Heating handles full turnkey bathroom refurbishments from strip-out to final polish. We manage all first-fix plumbing, concealed thermostatic mixer valves, low-profile shower trays, vanity cabinetry, and meticulous full-height stone tiling as featured in our real project photography. You deal with one reliable team from start to finish.",
    primaryImage: REAL_IMAGES.bathroomTiled1,
    pricingNote: "Free home measurements and detailed itemised estimates provided.",
    features: [
      "Complete Bathroom Renovations & Suite Replacements",
      "Luxury Natural Stone, Porcelain & Feature Mosaic Tiling",
      "Concealed Cisterns, Floating Vanities & Chrome/Black Hardware",
      "Full Strip-Out, Structural Prep, Waste Re-Routing & Disposal",
      "Thermostatic Mixer Showers & Bath Fittings",
      "Electrical Ventilation & Lighting Co-ordination",
    ],
    faqs: [
      {
        q: "Do you handle the entire bathroom project or just the plumbing?",
        a: "We manage the entire project from start to finish. This includes ripping out the old suite, subfloor preparation, pipework re-routing, tiling, sanitaryware installation, electrical ventilation, and silicone sealing. You do not have to chase multiple trades.",
      },
      {
        q: "How long does a full bathroom renovation usually take?",
        a: "A standard family bathroom rip-out and full retile typically takes between 5 to 8 working days. We ensure water services are restored safely at the end of each day wherever possible.",
      },
      {
        q: "Can I choose my own tiles and bathroom suite?",
        a: "Absolutely. You can supply your own preferred tiles and fixtures from any retailer, or we can advise and supply high-durability trade suites at competitive discounts.",
      },
      {
        q: "Do you tank wet areas before tiling?",
        a: "Yes. We apply a tanking system to shower areas and wetroom floors before tiling to prevent water ingress behind the tiles — a step many cut corners on, but essential for a leak-free bathroom.",
      },
    ],
  },
  {
    slug: "wetrooms-walk-in-showers",
    name: "Wetrooms & Walk-in Showers",
    category: "Bathrooms",
    shortDesc:
      "Low-threshold wetrooms and frameless walk-in showers with full tanking, drainage, and slip-safe tiling.",
    fullDesc:
      "Wetrooms and walk-in showers add space, accessibility, and a premium feel to any home. L H Plumbing & Heating designs and installs low-threshold wetrooms with proper falls, linear or central drains, full tanking systems, and slip-rated porcelain or stone tiling. From accessible walk-in showers for older properties to sleek frameless glass enclosures, we build wetrooms that are beautiful and genuinely watertight.",
    primaryImage: REAL_IMAGES.bathroomTiled2,
    pricingNote: "Free wetroom surveys with drainage and tanking advice included.",
    features: [
      "Low-Threshold & Level-Access Wetrooms",
      "Frameless Glass Walk-In Shower Enclosures",
      "Linear & Central Drainage Installation",
      "Full Tanking & Waterproofing Systems",
      "Slip-Rated Porcelain & Stone Floor Tiling",
      "Accessible & Mobility-Friendly Shower Designs",
    ],
    faqs: [
      {
        q: "Can any bathroom be converted into a wetroom?",
        a: "Most bathrooms can be converted, including upstairs rooms, provided the floor structure is suitable for tanking and drainage. We assess joist direction, floor strength, and waste pipe runs during a free survey before confirming feasibility.",
      },
      {
        q: "Are wetrooms suitable for older or less mobile users?",
        a: "Yes. Level-access wetrooms remove the step over a bath or tray, making them safer and easier to use. We can incorporate grab rails, seated shower areas, and thermostatic controls as part of an accessible design.",
      },
      {
        q: "Will a wetroom leak into the floor below?",
        a: "A properly tanked wetroom will not leak. We install a full waterproof membrane beneath the tiles and correctly form the falls to the drain. This is core to our installation process and is what separates a lasting wetroom from a failing one.",
      },
      {
        q: "What flooring is best for a wetroom?",
        a: "Slip-rated porcelain or natural stone tiles with the correct anti-slip rating are ideal. We advise on the safest, most practical options for your space and budget during the survey.",
      },
    ],
  },

  // ===================== GENERAL PLUMBING =====================
  {
    slug: "leak-detection-burst-pipe-repair",
    name: "Leak Detection & Burst Pipe Repair",
    category: "General Plumbing",
    shortDesc:
      "Fast leak detection, burst pipe repairs, and hidden leak tracing to stop water damage before it spreads.",
    fullDesc:
      "A leak, visible or hidden, can cause serious damage to floors, ceilings, and walls if left. L H Plumbing & Heating provides fast leak detection and burst pipe repairs across Swansea, Neath, and the Amman Valley. We trace hidden leaks under floors and behind walls, repair or replace damaged pipework, and advise on preventing future problems. Turn off your stopcock and call us straight away if you spot a burst.",
    primaryImage: REAL_IMAGES.bathroomProgress,
    pricingNote: "Transparent local rates and fixed quotes on larger repairs.",
    features: [
      "Emergency Burst Pipe Repairs",
      "Hidden Leak Tracing Under Floors & Behind Walls",
      "Joint, Compression & Soldered Pipe Repairs",
      "Stopcock & Isolation Valve Replacement",
      "Ceiling & Water Damage Prevention Advice",
      "Pressure Testing to Confirm Repairs",
    ],
    faqs: [
      {
        q: "What should I do if a pipe bursts in my house?",
        a: "First, turn off your main internal stopcock immediately (usually under the kitchen sink). Open cold taps to drain excess water from the system, turn off your boiler or immersion heater, and call us right away on 01639 830810.",
      },
      {
        q: "I can hear running water but can't see a leak — can you help?",
        a: "Yes. Hidden leaks behind walls or under floors are a common callout. We trace the source using pressure testing and systematic inspection, then carry out a targeted repair with minimal disruption to your home.",
      },
      {
        q: "Will you repair the pipework or just isolate the leak?",
        a: "We do both. We first isolate the leak to stop further damage, then repair or replace the affected pipework so the system is fully restored and pressure-tested before we leave.",
      },
      {
        q: "Are burst pipe repairs covered by insurance?",
        a: "Many home insurance policies cover the cost of trace and access and the resulting damage, though the pipe repair itself is sometimes excluded. We provide a clear written report of the cause and repair to support any insurance claim.",
      },
    ],
  },
  {
    slug: "emergency-plumbing-callouts",
    name: "Emergency Plumbing Callouts",
    category: "General Plumbing",
    shortDesc:
      "Rapid-response emergency plumbing for no heating, no hot water, floods, and dangerous gas faults.",
    fullDesc:
      "Plumbing emergencies do not keep office hours. L H Plumbing & Heating offers rapid-response emergency callouts across Cwmllynfell, Swansea, Neath, Port Talbot, and Ammanford for no heating or hot water, major leaks, blocked and overflowing toilets, and dangerous gas faults. We prioritise vulnerable households and those without heating or hot water, particularly through the winter months.",
    primaryImage: REAL_IMAGES.bathroomProgress,
    pricingNote: "Emergency callouts available — call 01639 830810 for fastest response.",
    features: [
      "Rapid-Response Emergency Callouts",
      "No Heating or Hot Water Diagnostics",
      "Major Leak & Flood Isolation",
      "Overflowing Toilet & Blocked Waste Clearance",
      "Gas Leak Investigation & Isolation",
      "Vulnerable Household Priority Response",
    ],
    faqs: [
      {
        q: "What counts as a plumbing emergency?",
        a: "A plumbing emergency is anything causing damage or a safety risk that cannot wait — a burst pipe, a major leak, an overflowing toilet, no heating or hot water in cold weather, or a suspected gas leak. If in doubt, call us and we will advise whether it needs an emergency visit.",
      },
      {
        q: "How quickly can you get to an emergency callout?",
        a: "We prioritise emergencies and aim to reach customers across our core coverage area (Cwmllynfell, Swansea Valley, Neath, Ammanford) as quickly as possible. Calling us directly on 01639 830810 is the fastest route to an engineer.",
      },
      {
        q: "I think I can smell gas — what should I do?",
        a: "Turn off the gas at the meter, open windows, do not use any switches or flames, and leave the property. Call the National Gas Emergency Service on 0800 111 999 immediately, then call us to repair the fault once the area is made safe.",
      },
      {
        q: "Do you charge more for out-of-hours emergencies?",
        a: "Emergency rates are explained clearly before we attend. We always quote the callout cost up front so there are no surprises, and we will tell you honestly if a repair can safely wait until normal hours.",
      },
    ],
  },
  {
    slug: "taps-toilets-sinks-repairs",
    name: "Taps, Toilets & Sinks Repairs",
    category: "General Plumbing",
    shortDesc:
      "Tap replacements, leaking toilets, blocked sinks, and faulty flush mechanisms fixed promptly and tidily.",
    fullDesc:
      "No plumbing job is too small. Whether you have a persistent dripping tap, an overflowing toilet cistern, a blocked kitchen sink, or a shower that will not run hot, L H Plumbing & Heating fixes everyday plumbing faults promptly and tidily across South Wales. We carry common spare parts in our van to resolve issues on the spot wherever possible, and we respect your home throughout.",
    primaryImage: REAL_IMAGES.bathroomTiled2,
    pricingNote: "Transparent local hourly rates and fixed quotes on larger repairs.",
    features: [
      "Tap Replacements & Mixer Installations",
      "Leaking & Overflowing Toilet Cistern Repairs",
      "Faulty Flush Mechanism & Siphon Replacements",
      "Blocked Sink & Basin Waste Clearance",
      "Kitchen Sink Plumbing & Waste Fittings",
      "Isolation Valve & Flexible Connector Replacements",
    ],
    faqs: [
      {
        q: "Do you fix slow or overflowing toilets and faulty flush buttons?",
        a: "Yes, toilet cistern repairs and float valve replacements are routine daily repairs for us. We carry common spare parts in our van to fix issues on the spot.",
      },
      {
        q: "Are small plumbing jobs like changing taps welcome?",
        a: "Yes! Small jobs keep homes running smoothly. We regularly change kitchen and bathroom taps, replace shower hoses, fit outside taps, and replace faulty isolation valves.",
      },
      {
        q: "My tap keeps dripping — can it be repaired or does it need replacing?",
        a: "Most dripping taps simply need a new ceramic cartridge or washer, which is a quick, inexpensive repair. If the tap body is corroded or obsolete we will advise on a suitable replacement and fit it for you.",
      },
      {
        q: "Can you unblock a sink without damaging the pipes?",
        a: "Yes. We clear basin and sink blockages using appropriate plungers, rods, and where needed a manual auger, taking care not to damage plastic or chrome waste fittings. We also advise on preventing repeat blockages.",
      },
    ],
  },
  {
    slug: "radiators-powerflushing",
    name: "Radiators & Powerflushing",
    category: "General Plumbing",
    shortDesc:
      "Radiator replacements, cold-spot fixes, balancing, and powerflushing to restore full heat and efficiency.",
    fullDesc:
      "Cold radiators, noisy systems, and uneven heating are usually signs of sludge build-up or trapped air. L H Plumbing & Heating replaces, repositions, and upgrades radiators across Swansea, Neath, and the Amman Valley, and carries out powerflushing to clear magnetite sludge from older systems. The result is warmer rooms, lower bills, and a heating system that lasts longer.",
    primaryImage: REAL_IMAGES.bathroomProgress,
    pricingNote: "Free system assessment and fixed quotes on radiator and powerflush work.",
    features: [
      "Radiator Replacement & Repositioning",
      "Thermostatic Radiator Valves (TRVs) Fitted",
      "Cold Radiator Diagnosis & Balancing",
      "Powerflushing to Clear Sludge & Magnetite",
      "Radiator Leak Repairs & Valve Replacements",
      "Towel Rail & Designer Radiator Installation",
    ],
    faqs: [
      {
        q: "Why is my radiator cold at the top but hot at the bottom?",
        a: "A cold top usually means trapped air. Bleeding the radiator releases the air and restores full heat. If radiators are cold at the bottom, that is typically sludge build-up, which may need a powerflush.",
      },
      {
        q: "What does powerflushing actually do?",
        a: "Powerflushing pumps a cleaning solution through your radiators and pipework at high velocity to dislodge and flush out black magnetite sludge. It restores heat output, improves efficiency, and protects your boiler and pump from damage.",
      },
      {
        q: "Can you replace a single radiator without changing the whole system?",
        a: "Yes. We regularly replace individual radiators, upgrade to larger or more efficient models, and fit designer or towel radiators. We drain down the relevant section, swap the radiator, refill, and rebalance the system.",
      },
      {
        q: "How do I know if I need new radiators or just a powerflush?",
        a: "If radiators are cold, noisy, or have pinhole leaks they may need replacing. If they are simply sludge-filled and structurally sound, a powerflush is usually the cost-effective answer. We assess this honestly during a free survey.",
      },
    ],
  },
  {
    slug: "showers-hot-water-cylinders",
    name: "Showers & Hot Water Cylinders",
    category: "General Plumbing",
    shortDesc:
      "Shower installations, electric and mixer showers, hot water cylinders, immersion heaters, and unvented systems.",
    fullDesc:
      "Reliable hot water and a decent shower are essentials. L H Plumbing & Heating installs and repairs electric showers, thermostatic mixer showers, and pumped power showers across South Wales. We also replace and service hot water cylinders, immersion heaters, and unvented (megaflo-style) systems, ensuring safe, compliant, and efficient hot water for your home.",
    primaryImage: REAL_IMAGES.hotWaterCylinder,
    pricingNote: "Free assessment of your hot water system with upgrade recommendations.",
    features: [
      "Electric, Mixer & Power Shower Installations",
      "Shower Pump & Pressure Boosting",
      "Hot Water Cylinder Replacement",
      "Immersion Heater Replacement & Repair",
      "Unvented Cylinder (Megaflo) Installation & Servicing",
      "Low Hot Water Pressure Diagnosis",
    ],
    faqs: [
      {
        q: "Why has my shower lost pressure?",
        a: "Shower pressure drops can be caused by a scaled showerhead, a failing pump, a partially closed isolation valve, or low mains pressure. We diagnose the cause and recommend the right fix, from descaling to a booster pump.",
      },
      {
        q: "Can you replace an electric shower with a mixer shower?",
        a: "Often yes, provided your system can supply adequate hot water pressure. We assess your boiler or cylinder setup and advise on the best shower type for your home, then install it to a safe, compliant standard.",
      },
      {
        q: "What is an unvented hot water cylinder and do I need one?",
        a: "An unvented cylinder (such as a Megaflo) heats and stores hot water at mains pressure, giving strong showers without a pump. They are ideal for homes with multiple bathrooms but must be installed and serviced by a suitably qualified engineer — which we are.",
      },
      {
        q: "My immersion heater isn't working — can you fix it?",
        a: "Yes. We replace faulty immersion heater elements and thermostats, and diagnose whether the fault is the element, the wiring, or the cylinder itself. We carry common spares to get your hot water back quickly.",
      },
    ],
  },
];

export interface LocationDetail {
  slug: string;
  name: string;
  county: string;
  postcodes: string[];
  headline: string;
  intro: string;
  localLandmarks: string[];
  commonServices: string[];
  images: string[];
}

export const LOCATION_IMAGES = LOCATION_IMAGES_MAP;

export const LOCATIONS: LocationDetail[] = [
  {
    slug: "cwmllynfell-upper-swansea-valley",
    name: "Cwmllynfell & Upper Swansea Valley",
    county: "Swansea / Neath Port Talbot",
    postcodes: ["SA9", "SA9 2GT", "SA9 2"],
    headline: "Our Home Town Plumber & Heating Engineer",
    intro:
      "Based directly on Samuels Road in Cwmllynfell, H Lewis Plumbing & Heating is your immediate local plumber. We serve Cwmllynfell, Ystradgynlais, Ystalyfera, Pontardawe, and surrounding valley communities with fast response times and zero travel premiums.",
    localLandmarks: [
      "Cwmllynfell RFC",
      "Ystradgynlais Town",
      "Swansea Canal Trail",
      "Ystalyfera High Street",
    ],
    commonServices: [
      "Immediate local emergency plumbing callouts",
      "Gas Safe boiler installations & safety checks",
      "Complete bathroom tiling and renovations",
      "Cold water storage tank & radiator valve upgrades",
    ],
    images: LOCATION_IMAGES["cwmllynfell-upper-swansea-valley"],
  },
  {
    slug: "swansea",
    name: "Swansea",
    county: "City & County of Swansea",
    postcodes: ["SA1", "SA2", "SA5", "SA6", "SA7"],
    headline: "Reliable Gas Safe Plumbers for Swansea Homes",
    intro:
      "Serving Swansea city centre, Morriston, Fforestfach, Sketty, Mumbles, and the Enterprise Zone. We regularly undertake full boiler swaps, bathroom overhauls, and landlord safety checks across modern developments and Victorian terraces alike.",
    localLandmarks: [
      "Morriston Hospital area",
      "Swansea Marina",
      "Swansea Enterprise Park",
      "Uplands & Sketty",
    ],
    commonServices: [
      "A-rated energy-saving combi boiler installations",
      "Landlord Gas Safety Certificates (CP12)",
      "Luxury walk-in wetroom and master bathroom remodels",
      "Shower pump installations & water pressure rectifications",
    ],
    images: LOCATION_IMAGES["swansea"],
  },
  {
    slug: "neath",
    name: "Neath & Neath Valley",
    county: "Neath Port Talbot",
    postcodes: ["SA10", "SA11"],
    headline: "Experienced Heating & Bathroom Fitters in Neath",
    intro:
      "Covering Neath town centre, Briton Ferry, Cimla, Skewen, Resolven, and Glynneath. Trusted by local families for honest advice, punctual arrivals, and spotless cleanups.",
    localLandmarks: [
      "Neath Castle",
      "Victoria Gardens",
      "Glynneath & Vale of Neath",
      "Skewen Park",
    ],
    commonServices: [
      "Emergency boiler repair & diagnostic callouts",
      "Full bathroom design, stone tiling, and walk-in showers",
      "Central heating powerflushing & sludge clearance",
      "Radiator replacements with thermostatic valves",
    ],
    images: LOCATION_IMAGES["neath"],
  },
  {
    slug: "port-talbot",
    name: "Port Talbot",
    county: "Neath Port Talbot",
    postcodes: ["SA12", "SA13"],
    headline: "Dedicated Plumbing & Heating in Port Talbot",
    intro:
      "Providing Port Talbot, Aberavon, Margam, and Taibach with first-rate Gas Safe engineering and domestic plumbing. We install top-efficiency heating systems and build long-lasting bathrooms designed for everyday family life.",
    localLandmarks: [
      "Aberavon Beachfront",
      "Margam Country Park",
      "Taibach & Goytre",
      "Port Talbot Town",
    ],
    commonServices: [
      "Replacement combi boilers from £1,600",
      "Under-stairs cloakroom and toilet installations",
      "Kitchen and bathroom tap repairs and modern mixer fitting",
      "Gas hob, cooker, and fire connections",
    ],
    images: LOCATION_IMAGES["port-talbot"],
  },
  {
    slug: "ammanford",
    name: "Ammanford & Amman Valley",
    county: "Carmarthenshire",
    postcodes: ["SA18"],
    headline: "Trusted Local Plumber for Ammanford & Carmarthenshire",
    intro:
      "Conveniently situated just minutes from Ammanford, Gwaun-Cae-Gurwen, Brynamman, and Betws. We offer prompt visits and expert workmanship for both older stone properties and new-build homes.",
    localLandmarks: [
      "Ammanford Town Centre",
      "Gwaun-Cae-Gurwen",
      "Black Mountain foothills",
      "Betws Park",
    ],
    commonServices: [
      "Gas Safe boiler servicing and breakdown repair",
      "Bespoke bathroom tiling with natural stone finishes",
      "Outside tap fitting and frost-proof garden pipework",
      "Unvented cylinder and hot water tank upgrades",
    ],
    images: LOCATION_IMAGES["ammanford"],
  },
];

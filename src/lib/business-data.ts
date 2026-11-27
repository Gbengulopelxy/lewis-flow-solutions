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

export const REAL_IMAGES = {
  logo: "https://vibe.filesafe.space/1795802515574152404/attachments/0ad73451-54c3-45da-ae1f-2a6699627b10.png",
  bathroomTiled1:
    "https://vibe.filesafe.space/1795802515574152404/attachments/57a4c104-a710-423b-bd78-c14d78fbdbb3.png",
  bathroomTiled2:
    "https://vibe.filesafe.space/1795802515574152404/attachments/4169e089-99e8-4fe0-8e95-e14228f4c441.png",
  bathroomProgress:
    "https://vibe.filesafe.space/1795802515574152404/attachments/b6243188-c74d-40b5-98f7-3129b1135270.png",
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
    image: REAL_IMAGES.logo,
    title: "Certified Gas Safe Heating Specialists",
    subtitle:
      "Full central heating, energy-efficient combi boilers from £1,600, and annual safety certifications.",
    tag: "Established & Trusted Local Gas Engineer",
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
    title: "Local Excellence Across South Wales",
    subtitle:
      "Prompt, honest, local plumbing and heating services with clear pricing and no surprises.",
    tag: "Swansea • Neath • Port Talbot • Ammanford",
  },
];

export interface ServiceDetail {
  slug: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  primaryImage: string;
  features: string[];
  pricingNote?: string;
  faqs: { q: string; a: string }[];
}

export const SERVICES: ServiceDetail[] = [
  {
    slug: "gas-safe-services-installations",
    name: "Gas Safe Services & Installations",
    shortDesc:
      "Accredited boiler installations from £1,600, annual safety inspections, combi replacements, and emergency gas repairs.",
    fullDesc:
      "As registered Gas Safe engineers, L H Plumbing & Heating delivers compliant, safe, and ultra-efficient gas and heating installations for domestic properties throughout Swansea, Neath, and the Amman Valley. Whether you require an urgent boiler breakdown repair, a modern A-rated Baxi/Worcester combi replacement to lower winter energy bills, or a Landlord Gas Safety Certificate (CP12), every job is signed off with official documentation and backed by manufacturer warranties up to 10 years.",
    primaryImage: REAL_IMAGES.logo,
    pricingNote:
      "Boiler installations from £1,600 with top brands like Baxi, Worcester Bosch, and Ideal.",
    features: [
      "New Boiler Installations (Combi, System, Regular) from £1,600",
      "Gas Safe Landlord Certificates (CP12) & Annual Servicing",
      "Central Heating Radiator Upgrades & Thermostatic Valves (TRVs)",
      "Smart Heating Controls (Hive, Nest, EPH wireless thermostats)",
      "Powerflushing & System Cleansing to clear sludge and restore hot flow",
      "Emergency Gas Leak Detection & Boiler Breakdown Diagnostics",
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
        q: "How quickly can you replace a broken boiler in an emergency?",
        a: "We prioritize households without heating or hot water, particularly in winter months. We can typically survey and replace standard combi boilers within 24 to 48 hours.",
      },
      {
        q: "Do you supply landlord gas safety certificates (CP12)?",
        a: "Yes. We carry out thorough annual gas safety inspections for landlords, holiday lets, and homeowners across Swansea, Neath, and Carmarthenshire, issuing digital CP12 certificates promptly.",
      },
    ],
  },
  {
    slug: "bathrooms",
    name: "Bathrooms & Wetrooms",
    shortDesc:
      "Complete bathroom design, supply, luxury stone tiling, walk-in showers, and under-stairs cloakroom conversions.",
    fullDesc:
      "A bathroom should be a sanctuary of comfort and pristine craftsmanship. L H Plumbing & Heating handles full turnkey bathroom refurbishments from strip-out to final polish. We manage all first-fix plumbing, concealed thermostatic mixer valves, low-profile shower trays, vanity cabinetry, and meticulous full-height stone tiling as featured in our real project photography. You deal with one reliable team from start to finish.",
    primaryImage: REAL_IMAGES.bathroomTiled1,
    pricingNote: "Free home measurements and detailed itemised estimates provided.",
    features: [
      "Complete Bathroom Renovations & Suite Replacements",
      "Luxury Natural Stone, Porcelain & Feature Mosaic Tiling",
      "Walk-In Showers & Low-Threshold Wetrooms with Frameless Glass",
      "Under-Stairs Cloakroom & En-Suite Conversions",
      "Concealed Cisterns, Floating Vanities & Chrome/Black Hardware",
      "Full Strip-Out, Structural Prep, Waste Re-Routing & Disposal",
    ],
    faqs: [
      {
        q: "Do you handle the entire bathroom project or just the plumbing?",
        a: "We manage the entire project from start to finish. This includes ripping out the old suite, subfloor preparation, pipework re-routing, tiling, sanitaryware installation, electrical ventilation, and silicone sealing. You do not have to chase multiple trades.",
      },
      {
        q: "Can you convert an under-stairs cupboard into a downstairs toilet?",
        a: "Yes! We specialize in clever cloakroom conversions under stairs, utilizing compact wall-hung sanitaryware and slimline basins with neat waste plumbing.",
      },
      {
        q: "How long does a full bathroom renovation usually take?",
        a: "A standard family bathroom rip-out and full retile typically takes between 5 to 8 working days. We ensure water services are restored safely at the end of each day wherever possible.",
      },
      {
        q: "Can I choose my own tiles and bathroom suite?",
        a: "Absolutely. You can supply your own preferred tiles and fixtures from any retailer, or we can advise and supply high-durability trade suites at competitive discounts.",
      },
    ],
  },
  {
    slug: "general-plumbing-services",
    name: "All General Plumbing Services",
    shortDesc:
      "From leaking taps and blocked wastes to hot water cylinders, burst pipe repairs, and radiator replacements.",
    fullDesc:
      "No job is too big or too small. Whether you are dealing with a persistent dripping tap, a sudden burst pipe under floorboards, noisy radiators, or low water pressure, Huw Lewis and the team provide fast, tidy, and honest plumbing repairs. We pride ourselves on turning up on time, respecting your home, and fixing faults right the first time.",
    primaryImage: REAL_IMAGES.bathroomTiled2,
    pricingNote: "Transparent local hourly rates and fixed quotes on larger repairs.",
    features: [
      "Leak Detection & Emergency Burst Pipe Repairs",
      "Tap Replacements, Mixer Installations & Valve Servicing",
      "Toilet Repairs (Faulty Siphons, Overflowing Cisterns, Running Pans)",
      "Hot Water Cylinders, Immersion Heaters & Unvented Systems",
      "Kitchen Sink Plumbing, Washing Machine & Dishwasher Connections",
      "Outside Garden Tap Installations & Frost-Proof Isolations",
    ],
    faqs: [
      {
        q: "Do you charge a call-out fee for local plumbing jobs?",
        a: "We offer transparent, upfront rates with no hidden travel costs for customers in our core local coverage area (Swansea Valley, Neath, Ammanford). Give us a call on 01639 830810 and we will explain pricing clearly before arriving.",
      },
      {
        q: "What should I do if a pipe bursts in my house?",
        a: "First, turn off your main internal stopcock immediately (usually under the kitchen sink). Open cold taps to drain excess water from the system, turn off your boiler or immersion heater, and call us right away.",
      },
      {
        q: "Do you fix slow or overflowing toilets and faulty flush buttons?",
        a: "Yes, toilet cistern repairs and float valve replacements are routine daily repairs for us. We carry common spare parts in our van to fix issues on the spot.",
      },
      {
        q: "Are small plumbing jobs like changing taps welcome?",
        a: "Yes! Small jobs keep homes running smoothly. We regularly change kitchen and bathroom taps, replace shower hoses, fit outside taps, and replace faulty isolation valves.",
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
}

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
  },
];

/**
 * SEO + AEO helpers: canonical URLs, Open Graph / Twitter tags, descriptive
 * image ALT text, and JSON-LD (schema.org) builders used by every route.
 *
 * ⚠️ Set SITE_URL to the live domain before deploying. It is used for
 * canonical links, og:url, sitemap.xml and every JSON-LD @id.
 */
import { BUSINESS, REAL_IMAGES, SERVICES } from "@/lib/business-data";
import type { ServiceDetail, LocationDetail } from "@/lib/business-data";

export const SITE_URL = "https://www.lhplumbingandheating.co.uk";
export const SITE_NAME = "L H Plumbing & Heating";
export const DEFAULT_OG_IMAGE = REAL_IMAGES.bathroomTiled1;

export const absoluteUrl = (path = "/") => `${SITE_URL}${path === "/" ? "/" : path}`;

/* -------------------------------------------------------------------------- */
/*                                 Image ALT text                              */
/* -------------------------------------------------------------------------- */

const CDN = "https://vibe.filesafe.space/1795802515574152404/";

/** Descriptive ALT text for every image on the site, keyed by its URL. */
const IMAGE_ALTS: Record<string, string> = {
  [REAL_IMAGES.logo]:
    "L H Plumbing & Heating logo – copper house outline with a flame and water drop",
  [REAL_IMAGES.bathroomTiled1]:
    "Completed bathroom in Cwmllynfell with floor-to-ceiling grey stone tiles, a vertical dark mosaic feature band and a white bath beneath the window",
  [REAL_IMAGES.bathroomTiled2]:
    "Finished bathroom with grey slate-effect wall tiles, white bath, close-coupled toilet and a neatly tiled window reveal",
  [REAL_IMAGES.bathroomProgress]:
    "Bathroom mid-installation with a new bath fitted before panelling and the first-fix pipework visible underneath",
  [REAL_IMAGES.boilerInstall]:
    "New white combi boiler installed in a utility cupboard with neat copper pipework and a magnetic filter beside a washing machine",
  [REAL_IMAGES.boilerService]:
    "Gas Safe engineer servicing an open wall-mounted boiler with a flue gas analyser in a domestic kitchen",
  [REAL_IMAGES.centralHeating]:
    "White panel radiator with a thermostatic radiator valve fitted in a bright living room",
  [REAL_IMAGES.cp12]:
    "Gas engineer completing a Landlord Gas Safety Record (CP12) checklist beside a gas analyser",
  [REAL_IMAGES.hotWaterCylinder]:
    "Unvented hot water cylinder with expansion vessel and copper pipework installed in an airing cupboard",
  [`${CDN}assets/76bd3632-f4f2-43f5-8948-cc53f1f3417b.png`]:
    "Wall-mounted combi boiler with copper pipework, system filter and pressure gauge in a utility room",
  [`${CDN}assets/f0c6a41f-fb97-474b-addc-26ef0dbc864a.png`]:
    "Heating engineer kneeling to run diagnostic tests on a combi boiler with a digital meter",
  [`${CDN}assets/95105de7-becf-45ae-9ae2-4888162c44d3.png`]:
    "Anthracite vertical designer radiator with a thermostatic valve in a modern room",
  [`${CDN}assets/a757e7ba-7697-4531-ba9b-e32b2e7530ee.png`]:
    "Walk-in wetroom with grey marble-effect tiles, a frameless glass screen and a rainfall shower head",
  [`${CDN}assets/52315637-80a3-40a3-911c-266fecacd5a3.png`]:
    "Kitchen sink with a chrome mixer tap alongside a newly fitted close-coupled toilet",
  [`${CDN}assets/0d0e94fb-9a3b-4e82-9b0b-cd7cf94a4303.png`]:
    "Plumber tracing a hidden leak on copper pipework beneath lifted floorboards with a leak detector",

  // Cwmllynfell & Upper Swansea Valley
  [`${CDN}assets/b394c427-9cdc-4303-9a86-d2a2f657b11e.png`]:
    "Aerial view of Cwmllynfell village terraces in the green Upper Swansea Valley",
  [`${CDN}assets/7c60e6d6-98b0-4b18-8996-720aacb5d0bb.png`]:
    "Autumn towpath along the Swansea Canal in the Upper Swansea Valley",
  [`${CDN}assets/9e5e0089-8593-4394-96ed-7ce074102aa8.png`]:
    "Stone-built high street with shops and Welsh flags in Ystradgynlais beneath valley hills",
  [`${CDN}assets/e66c66f1-30a1-4d75-b164-5c32e5801f89.png`]:
    "Ystalyfera high street with stone terraces and shops below wooded hills",
  // Swansea
  [`${CDN}assets/b0175b4c-02b0-4d61-851f-98fec68e4b49.png`]:
    "Swansea Marina at sunset with moored yachts and waterfront apartments",
  [`${CDN}assets/899468fd-d079-44ec-949f-55e1db167067.png`]:
    "Swansea Marina and waterfront skyline lit up at dusk",
  [`${CDN}assets/b9fa1d0e-81c0-45f6-9b46-460c1e422f57.png`]:
    "Mumbles lighthouse at sunset with waves breaking on the rocks near Swansea",
  [`${CDN}assets/d1a88519-c28c-4f30-94f0-fb94f5264143.png`]:
    "Swansea Bay beach at sunset with the city skyline along the shore",
  // Neath
  [`${CDN}assets/2db08520-43ce-44ee-997f-b4d112f2d522.png`]:
    "Neath Castle ruins in Neath town centre under a cloudy sky",
  [`${CDN}assets/3411a8a0-b1f7-4a49-84a4-5087ade02f15.png`]:
    "Victoria Gardens in Neath with its bandstand, flower beds and benches",
  [`${CDN}assets/7767ed64-78ee-4b02-a8b4-c2eeeeb3ec92.png`]:
    "Wooded Vale of Neath with a river winding towards Glynneath",
  [`${CDN}assets/0e827bbf-61b2-4adb-a7a1-ce58045329e7.png`]:
    "Neath Valley village of stone terraced houses beneath rolling Welsh hills",
  // Port Talbot
  [`${CDN}assets/f7868c01-fb9e-4652-9822-f4025debb4ee.png`]:
    "Aberavon beach in Port Talbot with the steelworks on the skyline under storm clouds",
  [`${CDN}assets/9bb5bba3-9f5c-424f-a479-deb06a9993c8.png`]:
    "Margam Castle and parkland at Margam Country Park, Port Talbot",
  [`${CDN}assets/8c538bdf-a5aa-4ef5-86e8-7d99129ea69a.png`]:
    "Terraced streets of Taibach at dusk with the Port Talbot steelworks glowing beyond",
  [`${CDN}assets/36021c66-7188-42d8-b9f6-5ba3571caf7b.png`]:
    "Aberavon seafront promenade in Port Talbot on a stormy day",
  // Ammanford
  [`${CDN}assets/cd9c64b2-1606-4108-b929-0dae4e11f5f2.png`]:
    "Ammanford town centre high street with stone shopfronts and a local bus",
  [`${CDN}assets/8c29c784-ac3a-42e7-908d-b4936729f0d1.png`]:
    "Black Mountain moorland and hills above the Amman Valley",
  [`${CDN}assets/dc3ba625-67a5-4065-b6ab-59fbdf348dcb.png`]:
    "Terraced village houses in the Amman Valley beneath the Black Mountain",
  [`${CDN}assets/77505bde-b86b-48f5-8894-58f29538b22d.png`]:
    "Riverside park near Ammanford with a stone arched bridge over the river",
};

/** Returns descriptive ALT text for a known image, or a sensible fallback. */
export function altFor(src: string, fallback: string): string {
  return IMAGE_ALTS[src] ?? fallback;
}

/* -------------------------------------------------------------------------- */
/*                              Meta / Open Graph                              */
/* -------------------------------------------------------------------------- */

type MetaTag = Record<string, unknown>;

export interface PageSeo {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  jsonLd?: Record<string, unknown>;
}

/** Builds title, description, canonical, Open Graph, Twitter and JSON-LD head tags. */
export function pageHead({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  type = "website",
  jsonLd,
}: PageSeo) {
  const url = absoluteUrl(path);
  const meta: MetaTag[] = [
    { title },
    { name: "description", content: description },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "en_GB" },
    { property: "og:type", content: type },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:alt", content: imageAlt ?? altFor(image, title) },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: imageAlt ?? altFor(image, title) },
  ];
  if (jsonLd) meta.push({ "script:ld+json": jsonLd });
  return {
    meta,
    links: [{ rel: "canonical", href: url }],
  };
}

/* -------------------------------------------------------------------------- */
/*                                   JSON-LD                                   */
/* -------------------------------------------------------------------------- */

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const AREA_SERVED = [
  "Cwmllynfell",
  "Ystradgynlais",
  "Ystalyfera",
  "Pontardawe",
  "Swansea",
  "Neath",
  "Port Talbot",
  "Ammanford",
  "Gwaun-Cae-Gurwen",
  "Brynamman",
].map((name) => ({ "@type": "City", name }));

/** The core Plumber / LocalBusiness entity. Included on every page. */
export function localBusinessSchema(extra: Record<string, unknown> = {}) {
  return {
    "@type": ["Plumber", "HVACBusiness", "LocalBusiness"],
    "@id": BUSINESS_ID,
    name: BUSINESS.name,
    alternateName: BUSINESS.tradingName,
    description:
      "Gas Safe registered plumbing and heating engineers based in Cwmllynfell, South Wales. Boiler installations from £1,600, boiler servicing and repairs, central heating, landlord gas safety certificates (CP12), bathroom and wetroom installations, and emergency plumbing across Swansea, Neath, Port Talbot and Ammanford.",
    url: SITE_URL,
    logo: REAL_IMAGES.logo,
    image: [REAL_IMAGES.bathroomTiled1, REAL_IMAGES.bathroomTiled2, REAL_IMAGES.boilerInstall],
    telephone: "+44 1639 830810",
    email: BUSINESS.email,
    priceRange: "££",
    currenciesAccepted: "GBP",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.village,
      addressRegion: "Swansea",
      postalCode: BUSINESS.address.postcode,
      addressCountry: "GB",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.lat,
      longitude: BUSINESS.geo.lng,
    },
    hasMap: BUSINESS.googleMapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "07:30",
        closes: "19:00",
      },
    ],
    areaServed: AREA_SERVED,
    knowsAbout: [
      "Gas Safe boiler installation",
      "Combi boiler replacement",
      "Boiler servicing and repair",
      "Central heating",
      "Landlord Gas Safety Record (CP12)",
      "Bathroom installation",
      "Wetrooms",
      "Leak detection",
      "Emergency plumbing",
      "Powerflushing",
      "Unvented hot water cylinders",
    ],
    sameAs: [BUSINESS.facebookUrl, BUSINESS.googleMapsUrl],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Plumbing, heating and bathroom services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": `${SITE_URL}/services/${s.slug}#service`,
          name: s.name,
          url: `${SITE_URL}/services/${s.slug}`,
        },
      })),
    },
    ...extra,
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "en-GB",
    publisher: { "@id": BUSINESS_ID },
  };
}

export function webPageSchema(
  type: string,
  path: string,
  name: string,
  description: string,
  extra: Record<string, unknown> = {},
) {
  return {
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: "en-GB",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
    ...extra,
  };
}

export function breadcrumbSchema(path: string, items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(path: string, faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema(service: ServiceDetail) {
  const path = `/services/${service.slug}`;
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name: service.name,
    serviceType: service.name,
    category: service.category,
    description: service.fullDesc,
    url: absoluteUrl(path),
    image: service.primaryImage,
    provider: { "@id": BUSINESS_ID },
    areaServed: AREA_SERVED,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.name} – what's included`,
      itemListElement: service.features.map((f) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: f },
      })),
    },
    ...(service.slug === "gas-safe-boiler-installations"
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "GBP",
            price: "1600",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 1600,
              priceCurrency: "GBP",
            },
            description: service.pricingNote,
          },
        }
      : {}),
  };
}

export function locationBusinessSchema(location: LocationDetail) {
  return localBusinessSchema({
    areaServed: [
      {
        "@type": "Place",
        name: location.name,
        description: `Postcode districts ${location.postcodes.filter((p) => /^SA\d+$/.test(p)).join(", ")}`,
        address: {
          "@type": "PostalAddress",
          addressRegion: location.county,
          addressCountry: "GB",
        },
      },
      ...AREA_SERVED,
    ],
  });
}

export function graph(...nodes: Record<string, unknown>[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

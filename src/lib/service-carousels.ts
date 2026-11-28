/**
 * Curated 5 high-quality, matched images per service category / slug
 * Using real project photos combined with specific high-res professional installations.
 */
import { REAL_IMAGES } from "./business-data";

export const SERVICE_HERO_CAROUSELS: Record<string, string[]> = {
  // Gas Safe Boiler Installations
  "gas-safe-boiler-installations": [
    REAL_IMAGES.boilerInstall,
    "https://vibe.filesafe.space/1795802515574152404/assets/76bd3632-f4f2-43f5-8948-cc53f1f3417b.png",
    REAL_IMAGES.boilerService,
    REAL_IMAGES.bathroomProgress,
    REAL_IMAGES.centralHeating,
  ],
  // Boiler Servicing & Repairs
  "boiler-servicing-repairs": [
    REAL_IMAGES.boilerService,
    "https://vibe.filesafe.space/1795802515574152404/assets/f0c6a41f-fb97-474b-addc-26ef0dbc864a.png",
    REAL_IMAGES.boilerInstall,
    REAL_IMAGES.bathroomProgress,
    REAL_IMAGES.cp12,
  ],
  // Central Heating Installation
  "central-heating-installation": [
    REAL_IMAGES.centralHeating,
    "https://vibe.filesafe.space/1795802515574152404/assets/95105de7-becf-45ae-9ae2-4888162c44d3.png",
    REAL_IMAGES.boilerInstall,
    REAL_IMAGES.bathroomProgress,
    "https://vibe.filesafe.space/1795802515574152404/assets/76bd3632-f4f2-43f5-8948-cc53f1f3417b.png",
  ],
  // Landlord Gas Safety Certificates (CP12)
  "landlord-gas-safety-certificate": [
    REAL_IMAGES.cp12,
    "https://vibe.filesafe.space/1795802515574152404/assets/f0c6a41f-fb97-474b-addc-26ef0dbc864a.png",
    REAL_IMAGES.boilerService,
    REAL_IMAGES.boilerInstall,
    REAL_IMAGES.centralHeating,
  ],
  // Bathroom Installations & Refurbishments
  "bathroom-installations": [
    REAL_IMAGES.bathroomTiled1,
    REAL_IMAGES.bathroomTiled2,
    "https://vibe.filesafe.space/1795802515574152404/assets/a757e7ba-7697-4531-ba9b-e32b2e7530ee.png",
    REAL_IMAGES.bathroomProgress,
    "https://vibe.filesafe.space/1795802515574152404/assets/52315637-80a3-40a3-911c-266fecacd5a3.png",
  ],
  // Wetrooms & Walk-in Showers
  "wetrooms-walk-in-showers": [
    "https://vibe.filesafe.space/1795802515574152404/assets/a757e7ba-7697-4531-ba9b-e32b2e7530ee.png",
    REAL_IMAGES.bathroomTiled1,
    REAL_IMAGES.bathroomTiled2,
    REAL_IMAGES.bathroomProgress,
    "https://vibe.filesafe.space/1795802515574152404/assets/52315637-80a3-40a3-911c-266fecacd5a3.png",
  ],
  // Leak Detection & Burst Pipe Repair
  "leak-detection-burst-pipe-repair": [
    "https://vibe.filesafe.space/1795802515574152404/assets/0d0e94fb-9a3b-4e82-9b0b-cd7cf94a4303.png",
    REAL_IMAGES.bathroomProgress,
    REAL_IMAGES.boilerService,
    "https://vibe.filesafe.space/1795802515574152404/assets/52315637-80a3-40a3-911c-266fecacd5a3.png",
    REAL_IMAGES.boilerInstall,
  ],
  // Emergency Plumbing Callouts
  "emergency-plumbing-callouts": [
    REAL_IMAGES.bathroomProgress,
    "https://vibe.filesafe.space/1795802515574152404/assets/0d0e94fb-9a3b-4e82-9b0b-cd7cf94a4303.png",
    REAL_IMAGES.boilerService,
    "https://vibe.filesafe.space/1795802515574152404/assets/76bd3632-f4f2-43f5-8948-cc53f1f3417b.png",
    REAL_IMAGES.bathroomTiled1,
  ],
  // Taps, Toilets & Sinks Repairs
  "taps-toilets-sinks-repairs": [
    "https://vibe.filesafe.space/1795802515574152404/assets/52315637-80a3-40a3-911c-266fecacd5a3.png",
    REAL_IMAGES.bathroomTiled2,
    REAL_IMAGES.bathroomTiled1,
    REAL_IMAGES.bathroomProgress,
    "https://vibe.filesafe.space/1795802515574152404/assets/0d0e94fb-9a3b-4e82-9b0b-cd7cf94a4303.png",
  ],
  // Radiators & Powerflushing
  "radiators-powerflushing": [
    "https://vibe.filesafe.space/1795802515574152404/assets/95105de7-becf-45ae-9ae2-4888162c44d3.png",
    REAL_IMAGES.centralHeating,
    REAL_IMAGES.bathroomProgress,
    REAL_IMAGES.boilerInstall,
    "https://vibe.filesafe.space/1795802515574152404/assets/76bd3632-f4f2-43f5-8948-cc53f1f3417b.png",
  ],
  // Showers & Hot Water Cylinders
  "showers-hot-water-cylinders": [
    REAL_IMAGES.hotWaterCylinder,
    "https://vibe.filesafe.space/1795802515574152404/assets/a757e7ba-7697-4531-ba9b-e32b2e7530ee.png",
    REAL_IMAGES.bathroomTiled1,
    REAL_IMAGES.bathroomProgress,
    "https://vibe.filesafe.space/1795802515574152404/assets/52315637-80a3-40a3-911c-266fecacd5a3.png",
  ],
};

export function getServiceCarouselImages(slug: string, fallback: string): string[] {
  const images = SERVICE_HERO_CAROUSELS[slug];
  if (images && images.length >= 3) {
    return images;
  }
  return [
    fallback,
    REAL_IMAGES.bathroomTiled1,
    REAL_IMAGES.bathroomTiled2,
    REAL_IMAGES.bathroomProgress,
    REAL_IMAGES.boilerInstall,
  ];
}

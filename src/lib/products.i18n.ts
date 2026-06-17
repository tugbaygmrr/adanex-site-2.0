/**
 * Ürün kataloğu İngilizce çeviri katmanı (overlay).
 * TR kaynak `products.ts` içindedir; burada yalnızca İngilizce metin alanları slug'a göre
 * tutulur ve `getCategory(slug, "en")` / `productsForCategory(slug, "en")` tarafından
 * TR temel verisinin üzerine bindirilir. Anahtarlar (slug), görseller, kodlar, sayılar
 * değişmez — yalnızca metin alanları çevrilir.
 */

import type { Zone } from "./products";
import type { ProductTable } from "./product-tables";

/** Kategori metinleri — slug → İngilizce başlık/özet/giriş/genel bakış. */
export type CategoryTextEn = {
  title: string;
  short: string;
  intro?: string;
  about?: { lead: string; body: string[] };
};

/** Ürün metinleri — slug → İngilizce ad/özet/açıklama/kullanım/özellikler. */
export type ProductTextEn = {
  name: string;
  summary: string;
  description?: string;
  applications?: string[];
  features?: string[];
  specs?: { label: string; value: string }[];
  tables?: ProductTable[];
};

export const zoneInfoEn: Record<
  Zone,
  { label: string; category: string; tagline: string; description: string }
> = {
  genel: {
    label: "General Area",
    category: "Non-Ex · Industrial",
    tagline: "Non-explosive environment",
    description:
      "IP-rated standard products for general industrial areas with no explosion risk. No ATEX certification required.",
  },
  "0": {
    label: "Zone 0",
    category: "Category 1G · Ex ia",
    tagline: "Continuous explosive atmosphere",
    description:
      "The highest-risk zone where an explosive gas mixture is continuously present. Only intrinsically safe (Ex ia) equipment is used.",
  },
  "1": {
    label: "Zone 1–2",
    category: "Category 2G · Ex d / Ex e",
    tagline: "Zone 1 & 2 gas atmosphere",
    description:
      "Areas where an explosive atmosphere may occur occasionally during normal operation (Zone 1) or rarely / briefly (Zone 2). ATEX II 2G marked, flameproof (Ex d) and increased-safety (Ex e) ex-proof equipment is used.",
  },
  "2": {
    label: "Zone 2",
    category: "Category 3G · Ex ec",
    tagline: "Rarely / short-term",
    description:
      "A low-risk zone where an explosive atmosphere is not expected to occur and, if it does, only for a short time. Non-sparking (Ex ec) equipment is sufficient.",
  },
};

/** 7 ana kategori — İngilizce başlık, özet, giriş ve genel bakış metinleri. */
export const categoryTextEn: Record<string, CategoryTextEn> = {
  "kablo-rakor": {
    title: "Cable Glands & Accessories",
    short: "Durable cable gland solutions that connect cables safely and watertight.",
    intro:
      "Adanex cable glands deliver maximum safety, sealing and mechanical strength in demanding industrial environments. Manufactured in line with ATEX and IECEx standards, our glands offer a broad range of solutions for different cable types and applications.",
    about: {
      lead: "Cable glands and accessories provide safe, durable and professional industrial solutions that secure cables reliably.",
      body: [
        "Cable glands and accessories firmly fix electrical cables and protect them throughout the installation. Their high sealing performance protects cables from external factors such as pulling, bending and vibration.",
        "Brass, nickel-plated and polyamide options offer different strength levels; IP protection classes provide safety against water and dust. Ex-proof models allow safe cable entry in explosive atmospheres.",
        "Adanex's wide product range meets the needs of industrial projects with long-lasting, high-performance solutions and improves plant safety.",
      ],
    },
  },
  "exproof-urunler": {
    title: "Ex-Proof Electrical Equipment",
    short: "ATEX-certified explosion-protected products for hazardous areas.",
    intro:
      "Adanex ex-proof electrical equipment is offered in line with ATEX and IECEx standards for safe lighting, control, connection and signalling in explosive gas and dust atmospheres. The range spans from luminaires to junction boxes.",
    about: {
      lead: "We provide safe and durable solutions for hazardous areas with ATEX-certified ex-proof products.",
      body: [
        "Ex-proof products enable safe power transfer in hazardous areas containing explosive gas and dust. Their ATEX-compliant designs significantly reduce the risk of fire and explosion.",
        "They are widely used in chemical plants, refineries, oil fields, the marine industry and power stations, offering high protection against temperature, pressure and impact.",
        "Ex-proof luminaires, junction boxes and cable entry systems establish safe connections in critical zones; sealed enclosures and special gaskets prevent flame propagation.",
      ],
    },
  },
  "emt-boru": {
    title: "EMT Conduit & Accessories",
    short: "Durable galvanized steel conduit and connection accessories.",
    intro:
      "Adanex EMT conduit and accessories protect cables against mechanical impact and external factors in indoor and outdoor electrical installations. With conduits, fittings, elbows and clamps, they form a complete installation system.",
    about: {
      lead: "We provide safe, fast and long-lasting cable protection solutions with durable galvanized steel EMT conduit and accessories.",
      body: [
        "EMT (Electrical Metallic Tubing) is a thin-walled galvanized steel conduit that protects cables against impact, crushing and external factors. Hot-dip galvanized coating on the inner and outer surfaces provides long-lasting corrosion resistance.",
        "Set-screw (push-fit) and compression fittings allow fast assembly without welding; elbows and clamps keep the route neat and secure. The products comply with EN 61386 and UL 797 standards.",
        "They are widely used in commercial buildings, industrial facilities, car parks, warehouses and outdoor cable routes, forming a safe electrical infrastructure.",
      ],
    },
  },
  "spiral-boru": {
    title: "Flexible Conduit & Accessories",
    short: "Flexible and durable conduits that protect cables.",
    intro:
      "Adanex flexible (spiral) conduit and accessories protect cables against impact, abrasion and external factors on moving and vibrating lines. With polyamide, polypropylene and galvanized steel conduits, glands and clamps, they offer a complete solution.",
    about: {
      lead: "We provide safe, fast and long-lasting cable protection with flexible, durable conduits, glands and accessories.",
      body: [
        "Flexible conduits protect cables against wear, impact and friction on moving machine parts and vibrating lines. Polyamide (PA6) and polypropylene (PP) models are halogen-free and flame-retardant; galvanized steel and PVC-insulated models withstand heavy-duty conditions.",
        "Push-fit, rotating/fixed threaded and liquid-tight glands connect conduits to equipment in a watertight manner; clips and brackets keep the route tidy. The products comply with UL94 and EN 61386 standards.",
        "They are widely used in automation systems, shipyards, rail systems, automotive lines and heavy-industry facilities, forming a safe cable infrastructure.",
      ],
    },
  },
  "gemi-malzemeleri": {
    title: "Marine Equipment",
    short: "Corrosion-resistant brass electrical connection products for marine use.",
    intro:
      "Adanex marine equipment offers MS-58 brass-bodied, IP-56/IP-68 protected luminaires, switches, sockets, junction boxes and cable glands for marine environments with intense salt water, humidity and vibration.",
    about: {
      lead: "We provide safe marine electrical solutions with brass-bodied luminaires, switches, sockets, junction boxes and cable glands resistant to salt water and harsh sea conditions.",
      body: [
        "Marine and shipyard electrical installations operate in a corrosive environment with intense salt water and humidity. The MS-58 brass body and nickel plating provide high mechanical strength and long-lasting corrosion resistance under these conditions.",
        "The Caretta series of IP-56 protected bulkhead luminaires, switches/two-way switches, sockets and junction boxes, together with IP-55/IP-68 brass cable glands, provide safe connections compliant with marine standards (DIN 89267, DNV-GL).",
        "They are preferred for safe lighting, control and cable connection in shipbuilding, shipyards, marine environments, port structures and heavy-industry facilities.",
      ],
    },
  },
  "hareketli-kablo-kanallari": {
    title: "Cable Drag Chains",
    short: "Durable carrier chains that organize cable movement on machinery.",
    intro:
      "Adanex cable drag chains (energy chains) protect cables against impact, abrasion and continuous bending on moving machine axes. With PA6, aluminium and steel options, they offer light, medium and heavy-duty carriers.",
    about: {
      lead: "We provide safe, long-lasting and low-maintenance cable carrying solutions on dynamic machine axes with light, medium and heavy-duty cable drag chains.",
      body: [
        "Cable drag chains (energy chains) carry cables and hoses in a controlled manner on continuously moving machine components, protecting them from wear, jamming and external effects. Polyamide 6 (PA6) models are resistant to impact and vibration and withstand temperatures from -40°C to +105°C.",
        "Open, semi-closed and closed designs with light, medium and heavy-duty options provide a solution for every load and motion requirement. Aluminium-bar and steel (Tubiflex) models offer extra strength in heavy-industry conditions.",
        "They are preferred for reliable power transmission lines in machine manufacturing, shipyards, rail systems, automotive lines, automation and printing-packaging machinery.",
      ],
    },
  },
  "exproof-fan": {
    title: "Ex-Proof Fan Range",
    short: "Safe ALBATROX ex-proof ventilation fans for explosive atmospheres.",
    intro:
      "The Adanex ALBATROX ex-proof fan range offers ATEX/IECEx-compliant radial, axial, roof and duct-type fans for safe ventilation in explosive gas and dust atmospheres.",
    about: {
      lead: "We provide safe, efficient and long-lasting ventilation solutions for hazardous areas with ATEX/IECEx-compliant ALBATROX ex-proof fans.",
      body: [
        "Ex-proof fans provide safe air circulation and extraction in explosive gas and dust atmospheres with a special enclosure and motor design that prevents spark formation. Radial models deliver high pressure, while axial models deliver high flow.",
        "With cell-type, duct-type, roof-type (horizontal/vertical discharge), tube-axial and scroll-type options, they provide a solution for every facility need. Enclosures are made of steel, galvanized or optionally stainless steel; they are suitable for Zone 1, 2, 21 and 22 areas.",
        "They are preferred for safe and continuous ventilation in chemical plants, refineries, paint production areas, LPG–CNG stations and mining sites.",
      ],
    },
  },
};

/**
 * Ürün metinleri — slug → İngilizce çeviri. Kategori başına ayrı dosyalardan birleştirilir.
 * Boş bırakılan slug'lar için TR metni kullanılır (geri dönüş).
 */
import { productsRakorEn } from "./i18n/products-rakor.en";
import { productsExproofEn } from "./i18n/products-exproof.en";
import { productsEmtEn } from "./i18n/products-emt.en";
import { productsSpiralEn } from "./i18n/products-spiral.en";
import { productsFanEn } from "./i18n/products-fan.en";
import { productsGemiEn } from "./i18n/products-gemi.en";
import { productsKanalEn } from "./i18n/products-kanal.en";

export const productTextEn: Record<string, ProductTextEn> = {
  ...productsRakorEn,
  ...productsExproofEn,
  ...productsEmtEn,
  ...productsSpiralEn,
  ...productsFanEn,
  ...productsGemiEn,
  ...productsKanalEn,
};

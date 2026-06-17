/** Ürün İngilizce çevirileri (kanal) — slug → ProductTextEn. Çeviri ajanı doldurur. */
import type { ProductTextEn } from "../products.i18n";

const APPS = [
  "Machine equipment", "Shipyards and shipbuilding", "Rail transport systems",
  "Automotive industry", "Industrial automation systems", "Printing and packaging machinery",
  "Construction machinery and heavy industry",
];

export const productsKanalEn: Record<string, ProductTextEn> = {
  "hafif-seri-acik-kanal": {
    name: "Light-Series Open Cable Drag Chain (Carrier)",
    summary:
      "A cable drag chain made of PA6, offering high strength despite its light structure; its open design allows easy cable placement and quick maintenance.",
    description:
      "The Light-Series Open Cable Drag Chain is a special carrier structure developed for the safe transport of cables on moving systems in modern industrial facilities. Made of Polyamide 6 (PA6) engineering plastic, the chain offers high strength despite its light structure. Its open design enables easy placement of cables and quick access during maintenance.\n\nIt delivers stable performance between -40°C and +105°C; its short-term resistance to +150°C prevents deformation during momentary thermal loads. The impact-resistant structure of the PA6 material absorbs mechanical stress; it offers a long-life, safe and low-maintenance solution for moving power transmission lines.",
    applications: APPS,
    specs: [
      { label: "Material", value: "Polyamide 6 (PA6)" },
      { label: "Continuous Operating Temperature", value: "-40°C / +105°C" },
      { label: "Short-Term Resistance", value: "+150°C" },
      { label: "Type", value: "Light series · Open" },
      { label: "Colour", value: "Black" },
    ],
  },
  "orta-seri-acik-yari-kapali-kanal": {
    name: "Medium-Series Open and Semi-Closed Cable Drag Chain (Carrier)",
    summary:
      "A medium-series cable drag chain made of PA6, offering both easy access and protection with open and semi-closed design options.",
    description:
      "The Medium-Series Open and Semi-Closed Cable Drag Chain is developed for the safe transport and protection of cables in dynamic environments in industrial facilities. The Polyamide 6 (PA6) material shows durability against impact, vibration, continuous movement and intensive operating conditions. The open and semi-closed design options provide easy placement and quick maintenance while offering protection against external factors during operation.\n\nIts wide temperature resistance makes the product ideal for high-temperature or low-temperature environments. The flexibility of PA6 provides long life against repeated bending; the black body offers UV and chemical resistance. It is suitable for medium-weight cable bundles.",
    applications: APPS,
    specs: [
      { label: "Material", value: "Polyamide 6 (PA6)" },
      { label: "Continuous Operating Temperature", value: "-40°C / +105°C" },
      { label: "Short-Term Resistance", value: "+150°C" },
      { label: "Type", value: "Medium series · Open / Semi-closed" },
      { label: "Colour", value: "Black" },
    ],
  },
  "orta-seri-kapali-kanal": {
    name: "Medium-Series Closed Cable Drag Chain (Carrier)",
    summary:
      "A durable medium-series cable drag chain made of PA6, whose closed design protects cables from external effects.",
    description:
      "The Medium-Series Closed Cable Drag Chain is a durable carrier system developed for the safe transport, protection and routing of cables in industrial environments. Its Polyamide 6 (PA6) structure provides high resistance against impact, vibration and environmental effects.\n\nThanks to its wide temperature resistance, it retains its flexibility at low temperatures and reduces the risk of deformation at high temperatures. Its closed design protects cables from outdoor effects and offers a reliable solution especially on moving machine parts.",
    applications: APPS,
    specs: [
      { label: "Material", value: "Polyamide 6 (PA6)" },
      { label: "Continuous Operating Temperature", value: "-40°C / +105°C" },
      { label: "Short-Term Resistance", value: "+150°C" },
      { label: "Type", value: "Medium series · Closed" },
      { label: "Colour", value: "Black" },
    ],
  },
  "agir-seri-acik-kapali-kanal": {
    name: "Heavy-Series Open and Closed Cable Drag Chain (Carrier)",
    summary:
      "A heavy-series cable drag chain made of PA6 for demanding applications, resistant to high loads and movement; available in open and closed options.",
    description:
      "Heavy-Series Open and Closed Cable Drag Chains are high-strength carriers designed for the safe transport and protection of cables in demanding industrial applications. Polyamide 6 (PA6) engineering plastic provides superior resistance against impact, vibration and environmental conditions.\n\nThe wide temperature range reduces the risk of breakage at low temperatures and maintains form stability at high temperatures. The black body offers UV resistance and surface stability. The heavy-series structure is ideal for applications requiring high motion and load.",
    applications: APPS,
    specs: [
      { label: "Material", value: "Polyamide 6 (PA6)" },
      { label: "Continuous Operating Temperature", value: "-40°C / +105°C" },
      { label: "Short-Term Resistance", value: "+150°C" },
      { label: "Type", value: "Heavy series · Open / Closed" },
      { label: "Colour", value: "Black" },
    ],
  },
  "aluminyum-citali-seri-kanal": {
    name: "Aluminium-Bar Series Cable Drag Chain (Carrier)",
    summary:
      "A series offering high mechanical strength with its aluminium-bar structure, for heavy industrial moving and fixed cable carrying applications.",
    description:
      "The Aluminium-Bar Series Cable Drag Chain offers high mechanical strength, resistance to environmental factors and long-life use thanks to its Polyamide 6 (PA6) engineering plastic and aluminium-bar structure. Its wide temperature tolerance reduces the risk of breakage at low temperatures and maintains its form at high temperatures.\n\nIt delivers reliable performance in machine manufacturing, shipyards, automotive, rail systems and industrial automation lines. Its durable structure offers long-term and safe use in moving or fixed cable carrying solutions.",
    applications: APPS,
    specs: [
      { label: "Material", value: "Polyamide 6 (PA6) + Aluminium bar" },
      { label: "Continuous Operating Temperature", value: "-40°C / +105°C" },
      { label: "Short-Term Resistance", value: "+150°C" },
      { label: "Type", value: "Aluminium-bar series" },
      { label: "Colour", value: "Black" },
    ],
  },
  "celik-aluminyum-seri-kanal": {
    name: "Steel & Aluminium Series Cable Drag Chain (Carrier)",
    summary:
      "A high-strength cable drag chain for heavy industry that combines the robustness of a steel body with the lightness of aluminium.",
    description:
      "The Steel & Aluminium Series Cable Drag Chain (Carrier) is a durable carrier system designed to safely transport the cables and hoses of moving equipment in industrial environments. The aluminium and steel material provides high mechanical strength and long-life, stable use. It prevents damage to cables in moving axes and applications requiring continuous dynamic movement.\n\nThanks to the robustness of the steel body and the lightness of the aluminium structure, it offers both durability and easy installation. It is a reliable solution in iron-steel facilities, mining and heavy-industry environments.",
    applications: [...APPS, "Iron-steel and mining facilities"],
    specs: [
      { label: "Material", value: "Steel & Aluminium body" },
      { label: "Construction", value: "High mechanical strength, suitable for heavy industry" },
      { label: "Colour", value: "Standard coating" },
    ],
  },
  "kapali-celik-tasiyici-tubiflex": {
    name: "Closed-Model Steel Cable Carrier (Tubiflex)",
    summary:
      "A heavy-duty cable carrier with a steel body and a closed (Tubiflex) design, resistant to vibration, impact and high temperature.",
    description:
      "The Closed-Model Steel Cable Carrier (Tubiflex) is made of steel and is designed for safe use in demanding environments such as machine equipment, shipyards, rail systems, automotive, industrial automation, iron-steel facilities and mining applications.\n\nThanks to its durable structure, it offers long-life performance against vibration, impact, high temperature and environmental effects. Its closed design protects cables from external effects; with its wide range of uses it is preferred in many industrial systems.",
    applications: [...APPS, "Iron-steel and mining facilities"],
    specs: [
      { label: "Material", value: "Steel" },
      { label: "Type", value: "Closed model (Tubiflex)" },
      { label: "Colour", value: "Standard metallic surface" },
    ],
  },
};

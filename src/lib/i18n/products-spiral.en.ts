import type { ProductTextEn } from "../products.i18n";
import type { ProductTable } from "../product-tables";

/** PA / PP spiral conduit dimension table (PG series, shared) — EN. */
function paPpTableEn(gray: string, black: string): ProductTable {
  const codes = [
    ["PG-5", "5", "8", "100"], ["PG-7", "6,5", "10", "100"], ["PG-8", "8,5", "12", "100"],
    ["PG-9", "10", "13", "100"], ["PG-11", "12", "16", "50"], ["PG-13,5", "14", "18,5", "50"],
    ["PG-16", "16,5", "21,5", "50"], ["PG-19", "19,5", "24", "50"], ["PG-22", "22", "27,5", "50"],
    ["PG-21", "23", "28,7", "50"], ["PG-26", "26", "31", "25"], ["PG-29", "29", "34,5", "25"],
    ["PG-36", "36", "42,5", "25"], ["PG-48", "48", "54,5", "25"],
  ];
  return {
    columns: ["Size (PG)", `Code No. (${gray})`, `Code No. (${black})`, "Inner Diameter Ø (mm)", "Outer Diameter Ø (mm)", "Packaging (m)"],
    rows: codes.map(([pg, ic, dis, amb], i) => {
      const n = String(i + 1).padStart(3, "0");
      return [pg, `ADA.${gray}.${n}`, `ADA.${black}.${n}`, ic, dis, amb];
    }),
  };
}

const APPS_PLASTIC_EN = [
  "Machine equipment", "Industrial automation systems", "Shipyards and shipbuilding",
  "Rail transit systems", "Automotive industry", "Printing and packaging machinery", "Construction and heavy-industry machinery",
];
const APPS_STEEL_EN = [
  "Machine equipment", "Industrial automation systems", "Shipyards and shipbuilding",
  "Iron–steel and heavy-industry facilities", "Petrochemical sites", "Automotive production lines",
];

export const productsSpiralEn: Record<string, ProductTextEn> = {
  "polyamid-spiral-boru-pa6-hf": {
    name: "Polyamide Flexible Conduit PA-6 (-40°~+120°) Flame-Retardant – Halogen Free",
    summary:
      "A flame-retardant, halogen-free flexible protective conduit made from Polyamide PA6 raw material for applications in industrial cable carrying systems that require high strength and safety.",
    description:
      "Polyamide Flexible Conduit PA-6 is a high-performance cable protection solution developed for applications in industrial cable carrying systems that require high strength and safety. Polyamide PA6 V2 raw material provides both a mechanically strong structure and long-term operation without deformation. Thanks to its high abrasion resistance, it is preferred on continuously moving machines and on lines subject to repeated stress.\n\nThanks to its halogen-free structure, it does not release corrosive or toxic gases in case of fire; with its flame-retardant property it can be used safely in environments with fire risk. It delivers stable performance across a wide temperature range from -40°C to +120°C.\n\nIts portable packaging makes transport, storage and installation easier. Gray (RAL7031) and black (RAL9005) color options provide aesthetic and functional variety.",
    applications: APPS_PLASTIC_EN,
    specs: [
      { label: "Raw Material", value: "Polyamide PA6 V2" },
      { label: "Temperature Resistance", value: "-40°C / +120°C" },
      { label: "Flammability Class", value: "UL94 V2" },
      { label: "Feature", value: "Flame-Retardant · Halogen Free" },
      { label: "Color", value: "Gray (RAL7031) · Black (RAL9005)" },
    ],
    tables: [paPpTableEn("01", "02")],
  },
  "polyamid-spiral-boru-pa6-uv-v0": {
    name: "Polyamide Flexible Conduit PA-6 UV V0 Halogen Free (-40°~+150°) Flame-Retardant – Non-Flammable",
    summary:
      "A UV-resistant, flame-retardant, non-flammable and halogen-free flexible protective conduit made from Polyamide PA6 V0 raw material for industrial applications requiring high strength.",
    description:
      "Polyamide Flexible Conduit PA-6 UV V0 Halogen Free is a professional cable protection solution used in industrial applications requiring high strength. Made from PA6 engineering plastic, the conduits offer exceptional resistance to mechanical stress and external factors; they protect cables safely even on vibrating machines.\n\nIts flame-retardant structure, UL94 V0 class and safe halogen-free design make it the preferred choice in facilities where fire safety is paramount. Its UV-resistant surface retains its form for a long time in open areas. The wide -40°C to +150°C operating range offers flexibility under heavy-industry conditions.",
    applications: APPS_PLASTIC_EN,
    specs: [
      { label: "Raw Material", value: "Polyamide PA6 V0" },
      { label: "Temperature Resistance", value: "-40°C / +150°C" },
      { label: "Feature", value: "Flame-Retardant · Non-Flammable · UV · Halogen Free" },
      { label: "Color", value: "RAL 7001 (Gray) · RAL 9005 (Black)" },
    ],
    tables: [paPpTableEn("21", "22")],
  },
  "polypropylene-spiral-boru-pp-hf": {
    name: "Polypropylene Flexible Conduit PP Halogen Free (-40°~+120°)",
    summary:
      "A lightweight, flame-retardant and halogen-free flexible conduit system made from Polypropylene PP raw material, used for cable protection in industrial facilities.",
    description:
      "Polypropylene Flexible Conduit PP Halogen Free is a high-performance flexible conduit system used for cable protection in industrial facilities. Polypropylene PP V2 raw material is both lightweight and offers high mechanical strength; it protects cables against wear and friction on moving machine parts and vibrating lines.\n\nIts halogen-free structure prevents the release of toxic gas in case of fire; its flame-retardant property complies with UL94 V2 standards. It can be used safely between -40°C and +120°C.\n\nIt is offered in gray (RAL7031) and black (RAL9005) color options; its high friction resistance and flexible structure prevent cable damage even on sharp bends.",
    applications: APPS_PLASTIC_EN,
    specs: [
      { label: "Raw Material", value: "Polypropylene (PP) V2" },
      { label: "Temperature Resistance", value: "-40°C / +120°C" },
      { label: "Feature", value: "Flame-Retardant · Halogen Free" },
      { label: "Color", value: "RAL 7001 (Gray) · RAL 9005 (Black)" },
    ],
    tables: [paPpTableEn("11", "12")],
  },
  "polypropylene-spiral-boru-pp-uv-v0": {
    name: "Polypropylene Flexible Conduit PP UV V0 Halogen Free (-40°~+125°) Flame-Retardant – Non-Flammable",
    summary:
      "A high-performance UV-resistant, flame-retardant, non-flammable and halogen-free flexible cable protection conduit made from Polypropylene PP V0 engineering plastic.",
    description:
      "Polypropylene Flexible Conduit PP UV V0 Halogen Free is a special flexible conduit system developed for cable protection applications requiring high strength. PP V0 engineering plastic shows superior resistance to mechanical loads and demanding environmental conditions; thanks to its UV resistance, it minimizes the risk of cracking in outdoor environments.\n\nThe UL94 V0 flammability class, together with its non-dripping behavior on flame contact and its ability to stop flame propagation, provides an important advantage. It delivers stable performance between -40°C and +125°C. Its lightweight and portable structure speeds up installation.\n\nGray (RAL7031) and black (RAL9005) color options ensure compliance with different application standards.",
    applications: APPS_PLASTIC_EN,
    specs: [
      { label: "Raw Material", value: "Polypropylene PP V0" },
      { label: "Temperature Resistance", value: "-40°C / +125°C" },
      { label: "Flammability Class", value: "UL94 V0" },
      { label: "Feature", value: "Flame-Retardant · Non-Flammable · UV · Halogen Free" },
      { label: "Color", value: "Gray (RAL7031) · Black (RAL9005)" },
    ],
    tables: [paPpTableEn("11", "12")],
  },
  "yarikli-polyamid-spiral-boru-pa6": {
    name: "Slit Polyamide Flexible Conduit PA-6 (-40°~+120°) Flame-Retardant – Halogen Free",
    summary:
      "A slit (longitudinally open) Polyamide PA6 flexible protective conduit for applications where cables need to be bundled quickly, practically and safely.",
    description:
      "Slit Polyamide Flexible Conduit PA-6 is a flexible protection solution used in industrial applications where cables need to be bundled quickly, practically and safely. Its slit design makes it easier to route cables into the conduit, providing a time advantage during maintenance, repair and overhaul work.\n\nWith its halogen-free structure it minimizes the formation of toxic gas in case of fire; its UL94 flammability class limits flame propagation. Its wide temperature resistance from -40°C to +120°C makes the product usable in both indoor and outdoor environments; its surface, resistant to chemicals and oils, protects cables effectively.",
    applications: APPS_PLASTIC_EN,
    specs: [
      { label: "Raw Material", value: "Polyamide PA6" },
      { label: "Temperature Resistance", value: "-40°C / +120°C" },
      { label: "Feature", value: "Slit · Flame-Retardant · Halogen Free" },
      { label: "Flammability Class", value: "UL94" },
      { label: "Color", value: "RAL 7001 (Gray) · RAL 9005 (Black)" },
    ],
    tables: [paPpTableEn("01", "02")],
  },
  "yarikli-polypropylene-spiral-boru-pp": {
    name: "Slit Polypropylene Flexible Conduit PP Halogen Free (-40°~+120°)",
    summary:
      "A slit (longitudinally open) Polypropylene PP halogen-free flexible protective conduit for quick and tidy cable bundling.",
    description:
      "Slit Polypropylene Flexible Conduit PP is a flexible and durable protection solution used in all industrial applications where cables need to be bundled quickly, tidily and safely. Made from PP V2 material, the conduit offers high abrasion resistance and superior resistance to impact.\n\nIts halogen-free structure minimizes the release of toxic gas in case of fire; its UL94 V2 flame-retardant structure limits flame propagation. It shows stable performance between -40°C and +120°C.",
    applications: APPS_PLASTIC_EN,
    specs: [
      { label: "Raw Material", value: "Polypropylene PP V2" },
      { label: "Temperature Resistance", value: "-40°C / +120°C" },
      { label: "Flammability Class", value: "UL94 V2" },
      { label: "Feature", value: "Slit · Flame-Retardant · Halogen Free" },
      { label: "Color", value: "Gray (RAL7031) · Black (RAL9005)" },
    ],
    tables: [paPpTableEn("11", "12")],
  },
  "celik-spiral-boru": {
    name: "Steel Flexible Conduit",
    summary:
      "A flexible steel conduit that offers high mechanical impact resistance with its galvanized steel structure and protects cables from external factors.",
    description:
      "Steel Flexible Conduit is a durable protection solution developed for long-lasting and reliable performance under the intense working conditions of industrial installations. Its galvanized steel structure resists high mechanical impacts and protects cables from external factors.\n\nIt is preferred on machines where vibration, mechanical pressure and abrasive environmental conditions are intense. Its flame-retardant structure reduces temperature-related risks; its flexible design provides ease of installation. The galvanized coating offers long-term corrosion resistance.",
    applications: APPS_STEEL_EN,
    specs: [
      { label: "Raw Material", value: "Tin-Plated Sheet (Galvanized Steel)" },
      { label: "Thread Standards", value: "TS EN 61386-22" },
      { label: "Compression Resistance", value: "Class 2" },
      { label: "Impact Resistance", value: "Class 3" },
      { label: "Temperature Resistance", value: "-15°C / +60°C" },
    ],
    tables: [{
      columns: ["Nominal Size", "Code No.", "Inner Diameter Ø A (mm)", "Outer Diameter Ø B (mm)", "Packaging (m)"],
      rows: [
        ['7 mm – 1/4″', "ADA.05.150", "7,0", "10,5", "50"], ['9 mm – 1/4″', "ADA.05.151", "9,0", "12,0", "50"],
        ['11 mm – 3/8″', "ADA.05.152", "11,0", "14,0", "50"], ["14 mm", "ADA.05.153", "14,0", "17,0", "50"],
        ['16 mm – 1/2″', "ADA.05.154", "16,0", "19,0", "50"], ["18 mm", "ADA.05.155", "18,0", "21,0", "50"],
        ['21 mm – 3/4″', "ADA.05.156", "21,0", "24,0", "50"], ['26 mm – 1″', "ADA.05.157", "26,0", "29,0", "25"],
        ["29 mm", "ADA.05.158", "29,0", "33,0", "25"], ["32 mm", "ADA.05.159", "32,0", "36,0", "25"],
        ['35 mm – 1-1/4″', "ADA.05.160", "35,0", "39,0", "25"], ["37 mm", "ADA.05.161", "37,0", "41,0", "25"],
        ['40 mm – 1-1/2″', "ADA.05.162", "40,0", "44,0", "25"], ["42 mm", "ADA.05.163", "42,0", "46,0", "25"],
        ["45 mm", "ADA.05.164", "45,0", "49,0", "25"], ['50 mm – 2″', "ADA.05.165", "50,0", "54,0", "25"],
        ['65 mm – 2-1/2″', "ADA.05.166", "65,0", "70,0", "25"], ['75 mm – 3″', "ADA.05.167", "75,0", "81,0", "15"],
        ['100 mm – 4″', "ADA.05.168", "100,0", "108,0", "10"],
      ],
    }],
  },
  "kilavuz-telli-celik-spiral-boru": {
    name: "Steel Flexible Conduit with Pull Wire",
    summary:
      "A flexible conduit made from galvanized steel with high impact resistance, offering easy cable pulling thanks to the pull wire inside.",
    description:
      "Steel Flexible Conduit with Pull Wire is a reliable solution for electrical installations that require both mechanical strength and functionality. Its galvanized steel structure provides high impact resistance and long-lasting protection; its flame-retardant property offers safe use in risky areas.\n\nIts flexible form makes it easier to change direction along difficult installation routes. The pull wire inside provides a practical cable-pulling advantage, speeding up application on long runs. Its galvanized coating creates resistance to corrosion in indoor and outdoor environments.",
    applications: ["Machines and production lines", "Automation systems", "Ship and shipyard equipment", "Industrial facility cable routing", "Construction machinery", "Power and control cables"],
    specs: [
      { label: "Raw Material", value: "Galvanized Steel" },
      { label: "Thread Standards", value: "TS EN 61386-22" },
      { label: "Compression Resistance", value: "Class 2" },
      { label: "Impact Resistance", value: "Class 3" },
      { label: "Temperature Resistance", value: "-15°C / +60°C" },
      { label: "Feature", value: "With pull wire · Flame-retardant" },
    ],
    tables: [{
      columns: ["Nominal Size", "Code No.", "Inner Diameter Ø A (mm)", "Outer Diameter Ø B (mm)", "Packaging (m)"],
      rows: [
        ['9 mm – 1/4″', "ADA.05.171", "9,0", "12,0", "50"], ['11 mm – 3/8″', "ADA.05.172", "11,0", "14,0", "50"],
        ["14 mm", "ADA.05.173", "14,0", "17,0", "50"], ['16 mm – 1/2″', "ADA.05.174", "16,0", "19,0", "50"],
        ["18 mm", "ADA.05.175", "18,0", "21,0", "50"], ['21 mm – 3/4″', "ADA.05.176", "21,0", "24,0", "50"],
        ['26 mm – 1″', "ADA.05.177", "26,0", "29,0", "25"], ["29 mm", "ADA.05.178", "29,0", "33,0", "25"],
        ["32 mm", "ADA.05.179", "32,0", "36,0", "25"], ['35 mm – 1-1/4″', "ADA.05.180", "35,0", "39,0", "25"],
        ["37 mm", "ADA.05.181", "37,0", "41,0", "25"], ['40 mm – 1-1/2″', "ADA.05.182", "40,0", "44,0", "25"],
        ["42 mm", "ADA.05.183", "42,0", "46,0", "25"], ["45 mm", "ADA.05.184", "45,0", "49,0", "25"],
        ['50 mm – 2″', "ADA.05.185", "50,0", "54,0", "25"], ['65 mm – 2-1/2″', "ADA.05.186", "65,0", "70,0", "25"],
      ],
    }],
  },
  "pvc-izoleli-celik-spiral-boru": {
    name: "PVC-Insulated Steel Flexible Conduit",
    summary:
      "A flexible conduit with a PVC coating applied over a galvanized steel body, offering high impact resistance and enhanced protection against moisture and external factors.",
    description:
      "PVC-Insulated Steel Flexible Conduit is a durable conveying and protection solution used for cable protection under demanding working conditions. The PVC coating applied over its galvanized steel body provides high mechanical impact resistance and enhanced protection against external factors.\n\nIts halogen-free structure prevents the release of toxic gas in case of fire; its flame-retardant property and flexible structure provide easy routing. Gray, white and black color alternatives are available.",
    applications: APPS_STEEL_EN,
    specs: [
      { label: "Raw Material", value: "Galvanized Steel · PVC Coated" },
      { label: "Thread Standards", value: "TS EN 61386-22" },
      { label: "Compression Resistance", value: "Class 2" },
      { label: "Impact Resistance", value: "Class 3" },
      { label: "Temperature Resistance", value: "-15°C / +60°C" },
    ],
    tables: [{
      columns: ["Nominal Size", "Code No.", "Inner Diameter Ø A (mm)", "Outer Diameter Ø B (mm)", "Packaging (m)"],
      rows: [
        ['7 mm – 1/4″', "ADA.06.150", "7,0", "11,5", "50"], ['9 mm – 1/4″', "ADA.06.151", "9,0", "12,5", "50"],
        ['11 mm – 3/8″', "ADA.06.152", "11,0", "15,0", "50"], ["14 mm", "ADA.06.153", "14,0", "18,0", "50"],
        ['16 mm – 1/2″', "ADA.06.154", "16,0", "20,0", "50"], ["18 mm", "ADA.06.155", "18,0", "22,0", "50"],
        ['21 mm – 3/4″', "ADA.06.156", "21,0", "25,0", "50"], ['26 mm – 1″', "ADA.06.157", "26,0", "31,0", "25"],
        ["29 mm", "ADA.06.158", "29,0", "34,0", "25"], ["32 mm", "ADA.06.159", "32,0", "37,0", "25"],
        ['35 mm – 1-1/4″', "ADA.06.160", "35,0", "40,0", "25"], ["37 mm", "ADA.06.161", "37,0", "42,0", "25"],
        ['40 mm – 1-1/2″', "ADA.06.162", "40,0", "45,0", "25"], ["42 mm", "ADA.06.163", "42,0", "47,0", "25"],
        ["45 mm", "ADA.06.164", "45,0", "50,0", "25"], ['50 mm – 2″', "ADA.06.165", "50,0", "55,0", "25"],
        ['65 mm – 2-1/2″', "ADA.06.166", "65,0", "71,0", "25"], ['75 mm – 3″', "ADA.06.167", "75,0", "83,0", "15"],
        ['100 mm – 4″', "ADA.06.168", "100,0", "110,0", "10"],
      ],
    }],
  },
  "kilavuz-telli-pvc-izoleli-celik-spiral-boru": {
    name: "PVC-Insulated Steel Flexible Conduit with Pull Wire",
    summary:
      "A durable, heavy-duty flexible conduit with a galvanized steel + PVC double-layer structure and an internal pull wire for easy cable threading.",
    description:
      "PVC-Insulated Steel Flexible Conduit with Pull Wire is a high-strength protection system designed to protect electrical cables against mechanical effects. While the galvanized steel spiral structure offers superior resistance to impact and crushing, the PVC coating on the outer surface provides additional protection against moisture, chemical splashes and friction.\n\nThe pull wire inside makes cable threading easier, speeding up installation and allowing cables to be pulled through. Its halogen-free structure prevents the formation of toxic gas in case of fire; its flame-retardant property increases safety.",
    applications: APPS_STEEL_EN,
    specs: [
      { label: "Raw Material", value: "Galvanized Steel · PVC Coated" },
      { label: "Thread Standards", value: "TS EN 61386-22" },
      { label: "Compression Resistance", value: "Class 2" },
      { label: "Impact Resistance", value: "Class 3" },
      { label: "Temperature Resistance", value: "-15°C / +60°C" },
      { label: "Feature", value: "With pull wire · Flexible / self-recovering" },
    ],
    tables: [{
      columns: ["Nominal Size", "Code No.", "Inner Diameter Ø A (mm)", "Outer Diameter Ø B (mm)", "Packaging (m)"],
      rows: [
        ['9 mm – 1/4″', "ADA.06.171", "9,0", "12,5", "50"], ['11 mm – 3/8″', "ADA.06.172", "11,0", "15,0", "50"],
        ["14 mm", "ADA.06.173", "14,0", "18,0", "50"], ['16 mm – 1/2″', "ADA.06.174", "16,0", "20,0", "50"],
        ["18 mm", "ADA.06.175", "18,0", "22,0", "50"], ['21 mm – 3/4″', "ADA.06.176", "21,0", "25,0", "50"],
        ['26 mm – 1″', "ADA.06.177", "26,0", "31,0", "25"], ["29 mm", "ADA.06.178", "29,0", "34,0", "25"],
        ["32 mm", "ADA.06.179", "32,0", "37,0", "25"], ['35 mm – 1-1/4″', "ADA.06.180", "35,0", "40,0", "25"],
        ["37 mm", "ADA.06.181", "37,0", "42,0", "25"], ['40 mm – 1-1/2″', "ADA.06.182", "40,0", "45,0", "25"],
        ["42 mm", "ADA.06.183", "42,0", "47,0", "25"], ["45 mm", "ADA.06.184", "45,0", "50,0", "25"],
        ['50 mm – 2″', "ADA.06.185", "50,0", "55,0", "25"], ['65 mm – 2-1/2″', "ADA.06.186", "65,0", "71,0", "25"],
      ],
    }],
  },
  "celik-tel-orgulu-galvaniz-celik-spiral-boru": {
    name: "Steel-Wire-Braided Galvanized Steel Flexible Conduit",
    summary:
      "A galvanized steel flexible conduit reinforced with a steel-wire braid on its outer surface, offering very strong protection against crushing and impact.",
    description:
      "Steel-Wire-Braided Galvanized Steel Flexible Conduit is a high-strength solution designed to meet the need for cable and line protection in industrial facilities with heavy working conditions. Its galvanized steel structure provides both resistance to mechanical impacts and corrosion resistance for many years.\n\nThe steel-wire braid on its outer surface increases the strength of the conduit, providing much stronger protection against crushing, impact, vibration and abrasion. Its flame-retardant structure forms an extra safety layer against fire risk. It has a wide range of uses, from iron–steel facilities to petrochemical sites.",
    applications: ["Iron–steel industry", "Heavy-industry facilities", "Petrochemical and refinery sites", "Machine manufacturing industry", "Industrial production and automation lines"],
    specs: [
      { label: "Raw Material", value: "Galvanized Steel · Steel-wire braided" },
      { label: "Thread Standards", value: "TS EN 61386-22" },
      { label: "Compression Resistance", value: "Class 2" },
      { label: "Impact Resistance", value: "Class 3" },
      { label: "Temperature Resistance", value: "-15°C / +60°C" },
    ],
    tables: [{
      columns: ["Nominal Size", "Code No.", "Inner Diameter Ø A (mm)", "Outer Diameter Ø B (mm)", "Packaging (m)"],
      rows: [
        ['10 mm – 1/4″', "ADA.07.171", "10,0", "14,0", "50"], ['13 mm – 3/8″', "ADA.07.172", "13,0", "17,0", "50"],
        ['16 mm – 1/2″', "ADA.07.173", "16,0", "21,0", "50"], ['21 mm – 3/4″', "ADA.07.174", "21,0", "26,0", "50"],
        ['26 mm – 1″', "ADA.07.175", "26,0", "31,0", "25"], ['35 mm – 1-1/4″', "ADA.07.176", "35,0", "41,0", "25"],
        ['40 mm – 1-1/2″', "ADA.07.177", "40,0", "46,0", "25"], ['52 mm – 2″', "ADA.07.178", "52,0", "58,0", "25"],
      ],
    }],
  },
  "celik-tel-orgulu-pvc-izoleli-galvaniz-celik-spiral-boru": {
    name: "Steel-Wire-Braided PVC-Insulated Galvanized Steel Flexible Conduit",
    summary:
      "A galvanized steel flexible conduit for demanding conditions, offering top-level protection against mechanical and chemical factors with a steel-wire braid + PVC coating.",
    description:
      "Steel-Wire-Braided PVC-Insulated Galvanized Steel Flexible Conduit is a high-performance protective conduit designed to provide maximum durability under demanding working conditions. The steel-wire braid applied over the galvanized steel body provides top-level resistance to mechanical effects.\n\nThe PVC coating on the outer surface provides both insulation and environmental resistance, offering a long service life. Its flame-retardant properties and high abrasion resistance ensure safe use in industrial environments; it maintains rigidity and flexibility together.",
    applications: ["Heavy-industry facilities", "Machine and equipment manufacturing", "Iron-steel plants", "Automation lines", "Petrochemical facilities", "Industrial cable protection applications"],
    specs: [
      { label: "Raw Material", value: "Galvanized Steel · PVC Coated · Steel-wire braided" },
      { label: "Thread Standards", value: "TS EN 61386-22" },
      { label: "Compression Resistance", value: "Class 2" },
      { label: "Impact Resistance", value: "Class 3" },
      { label: "Temperature Resistance", value: "-15°C / +60°C" },
    ],
    tables: [{
      columns: ["Nominal Size", "Code No.", "Inner Diameter Ø A (mm)", "Outer Diameter Ø B (mm)", "Packaging (m)"],
      rows: [
        ['10 mm – 1/4″', "ADA.07.181", "10,0", "15,0", "50"], ['13 mm – 3/8″', "ADA.07.182", "13,0", "18,0", "50"],
        ['16 mm – 1/2″', "ADA.07.183", "16,0", "22,0", "50"], ['21 mm – 3/4″', "ADA.07.184", "21,0", "27,0", "50"],
        ['26 mm – 1″', "ADA.07.185", "26,0", "32,0", "25"], ['35 mm – 1-1/4″', "ADA.07.186", "35,0", "42,0", "25"],
        ['40 mm – 1-1/2″', "ADA.07.187", "40,0", "47,0", "25"], ['52 mm – 2″', "ADA.07.188", "52,0", "59,0", "25"],
      ],
    }],
  },
  "agir-hizmet-liquidtight-pvc-izoleli-galvaniz-celik-spiral-boru": {
    name: "Heavy-Duty (Liquidtight) Type PVC-Insulated Galvanized Steel Flexible Conduit",
    summary:
      "A high-strength galvanized steel flexible conduit for heavy-industry conditions, with a liquidtight PVC coating that protects against oil, chemicals, moisture and dust.",
    description:
      "Heavy-Duty (Liquidtight) Type PVC-Insulated Galvanized Steel Flexible Conduit is a high-performance protection system designed to provide maximum durability and reliability in demanding industrial environments. The liquidtight PVC coating over the galvanized steel body provides protection against oil, chemicals, moisture and dust.\n\nThe anti-rupture sealing thread offers flexibility and impact resistance against mechanical stress; its high impact strength prevents deformation under heavy-industry conditions. Its liquidtight structure provides high sealing in areas with intense liquid contact. It is offered in gray, white and black color options.",
    applications: ["Iron–steel industry", "Heavy-industry facilities", "Petrochemical industry", "Machine and robotic production lines", "Industrial automation systems", "Ship and shipyard applications"],
    specs: [
      { label: "Raw Material", value: "Galvanized Steel · PVC Coated (Liquidtight)" },
      { label: "Thread Standards", value: "TS EN 61386-22" },
      { label: "Compression Resistance", value: "Class 3" },
      { label: "Impact Resistance", value: "Class 3" },
      { label: "Temperature Resistance", value: "-20°C / +100°C" },
    ],
    tables: [{
      columns: ["Nominal Size", "Code No.", "Inner Diameter Ø A (mm)", "Outer Diameter Ø B (mm)", "Packaging (m)"],
      rows: [
        ['10 mm – 1/4″', "ADA.50.151", "10,0", "16,0", "30"], ['13 mm – 3/8″', "ADA.50.152", "13,0", "18,0", "30"],
        ['16 mm – 1/2″', "ADA.50.153", "16,0", "21,0", "30"], ['21 mm – 3/4″', "ADA.50.154", "21,0", "26,0", "30"],
        ['26 mm – 1″', "ADA.50.155", "26,0", "33,0", "30"], ['35 mm – 1-1/4″', "ADA.50.156", "35,0", "42,0", "15"],
        ['40 mm – 1-1/2″', "ADA.50.157", "40,0", "48,0", "15"], ['52 mm – 2″', "ADA.50.158", "52,0", "60,0", "15"],
        ['63 mm – 2-1/2″', "ADA.50.159", "63,0", "73,0", "7,5"], ['78 mm – 3″', "ADA.50.160", "78,0", "88,0", "7,5"],
        ['102 mm – 4″', "ADA.50.162", "102,0", "114,0", "7,5"],
      ],
    }],
  },
  "exproof-kablo-koruma-spiralleri": {
    name: "Ex-Proof Cable Protection Conduits",
    summary:
      "ATEX-certified flexible protection conduits with a stainless steel braid that protect cables against sparks, arcs and mechanical effects in explosive gas and dust atmospheres.",
    description:
      "Ex-Proof Cable Protection Conduits are high-strength, flexible and protective conduit systems designed for the safe protection of electrical cables in hazardous areas containing explosive gas and dust atmospheres. They provide superior protection against sparks, arcs, mechanical impact, friction and chemical effects that may occur along cable routes.\n\nStainless steel braid and metal nipple options offer long-term performance in aggressive environments. Their Ex-certified structure makes them safe to use in Zone 1–2 gas and Zone 21–22 dust areas. The flexibility of connection types (R+R, N+R, M+F, M+M, etc.) provides integration into every installation system.",
    applications: ["Cable entries", "Process lines", "Gas filling facilities", "Chemical and petrochemical plants", "LPG systems", "Industrial areas with spark risk"],
    specs: [
      { label: "Classification", value: "Group I and Group II" },
      { label: "Zone Suitability", value: "Zone 1–2 gas · Zone 21–22 dust" },
      { label: "Certificate", value: "IEP 25 ATEX 1613U" },
      { label: "Material", value: "Stainless Steel 303 / 304 / 316L / 321" },
      { label: "Operating Temperature", value: "-30°C / +80°C (high: -60°C / +150°C)" },
      { label: "Thread Standards", value: "Metric · PG · NPT · GAS · UNEF" },
    ],
    tables: [{
      columns: ["Inner Diameter", "Outer Diameter", "Connection Type", "300 mm", "500 mm", "700 mm", "1000 mm"],
      rows: [
        ["16", "24", '1/2″', "ADA.EF-30", "ADA.EF-50", "ADA.EF-70", "ADA.EF-100"],
        ["20", "29", '3/4″', "ADA.EF-30", "ADA.EF-50", "ADA.EF-70", "ADA.EF-100"],
        ["25", "35", '1″', "ADA.EF-30", "ADA.EF-50", "ADA.EF-70", "ADA.EF-100"],
        ["32", "44", '1 1/4″', "ADA.EF-30", "ADA.EF-50", "ADA.EF-70", "ADA.EF-100"],
        ["40", "54", '1 1/2″', "ADA.EF-30", "ADA.EF-50", "ADA.EF-70", "ADA.EF-100"],
        ["50", "66", '2″', "ADA.EF-30", "ADA.EF-50", "ADA.EF-70", "ADA.EF-100"],
        ["65", "82", '2 1/2″', "ADA.EF-30", "ADA.EF-50", "ADA.EF-70", "ADA.EF-100"],
        ["80", "100", '3″', "ADA.EF-30", "ADA.EF-50", "ADA.EF-70", "ADA.EF-100"],
        ["100", "122", '4″', "ADA.EF-30", "ADA.EF-50", "ADA.EF-70", "ADA.EF-100"],
      ],
    }],
  },
  "exproof-flex-boru": {
    name: "Ex-Proof Flex Conduit",
    summary:
      "An Ex-certified flexible connection element made from 316L stainless steel that dampens vibration, for environments containing explosive gas, vapor and flammable chemicals.",
    description:
      "Ex-Proof Flex Conduit is a flexible connection element with a high protection level designed for hazardous environments containing explosive gas, vapor and flammable chemicals. Made from 316L stainless steel, the flex conduits provide durability under harsh industrial conditions; their flexible structure absorbs vibration and eliminates alignment problems.\n\nIts non-flammable structure, which provides protection against high temperatures, plays a critical role in Ex-proof applications. Its temperature resistance ranges from -196°C to +750°C. It complies with EN 60079-0:2013 and EN 60079-7:2015 standards and is in the \"Ex eb II Gb\" class.",
    applications: ["Oil and natural gas facilities", "Chemical process lines", "Refineries", "Power plants", "ATEX-certified equipment connections", "Sensor, control and instrumentation lines"],
    specs: [
      { label: "Raw Material", value: "316L Stainless Steel" },
      { label: "Temperature Resistance", value: "-196°C / +750°C" },
      { label: "Certification", value: "EN 60079-0:2013 · EN 60079-7:2015" },
      { label: "Classification", value: "II 2G Ex eb II Gb" },
    ],
  },
  "polyamid-gecmeli-spiral-boru-rakor": {
    name: "Polyamide Push-Fit Flexible Conduit Gland",
    summary:
      "A halogen-free gland made from PA6 that connects flexible conduit outlets to equipment safely and watertight with its push-fit (clip-on) structure.",
    description:
      "Polyamide Push-Fit Flexible Conduit Gland is a professional connection element that ensures the safe, tidy and watertight connection of conduit outlets to equipment in flexible cable protection systems. Thanks to its push-fit design, the flexible conduit seats easily into the gland, speeding up installation and making maintenance work practical. It is compatible with both PA and PP flexible conduits.\n\nThe Polyamide PA6 V2 body shows high resistance to mechanical impacts; its halogen-free structure prevents the release of toxic gas in case of fire. Metric and PG thread options provide a fully compatible connection with different panels, enclosures and machine surfaces.",
    applications: APPS_PLASTIC_EN.slice(0, 6).concat(["Cable protection and device connection points"]),
    specs: [
      { label: "Raw Material", value: "Polyamide PA 6" },
      { label: "Thread Standards", value: "PG DIN 46320 · Metric EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Feature", value: "Halogen Free (HF)" },
      { label: "Temperature Resistance", value: "-20°C / +80°C" },
      { label: "Color", value: "RAL 7035 (Light Gray) · RAL 9005 (Black)" },
    ],
    tables: [{
      columns: ["Size", "Code No. (RAL 7035 Light Gray)", "Code No. (RAL 9005 Black)", "Compatible Flexible Conduit"],
      rows: [
        ["PG-7", "ADA.01.110", "ADA.02.110", "PG-7"], ["PG-8", "ADA.01.112", "ADA.02.112", "PG-8"],
        ["PG-9", "ADA.01.115", "ADA.02.115", "PG-9"], ["PG-11", "ADA.01.116", "ADA.02.116", "PG-11"],
        ["PG-13,5", "ADA.01.119", "ADA.02.119", "PG-13,5"], ["PG-16", "ADA.01.120", "ADA.02.120", "PG-16"],
        ["PG-21", "ADA.01.125", "ADA.02.125", "PG-21"], ["PG-29", "ADA.01.132", "ADA.02.132", "PG-29"],
        ["PG-36", "ADA.01.140", "ADA.02.140", "PG-36"], ["PG-48", "ADA.01.150", "ADA.02.150", "PG-48"],
      ],
    }],
  },
  "polyamid-90-dirsek-gecmeli-spiral-boru-rakor": {
    name: "Polyamide 90° Elbow Push-Fit Flexible Conduit Gland",
    summary:
      "A PA6 push-fit elbow gland that protects cables at points where flexible conduits change direction by 90° and provides a safe, tidy connection.",
    description:
      "Polyamide 90° Elbow Push-Fit Flexible Conduit Gland is a professional assembly element designed to create a safe, tidy and aesthetic connection in areas where flexible cable protection conduits change direction. Its 90° elbow structure preserves the form of the conduit even on sharp bends, preventing cable damage and providing routing ease especially in tight spaces.\n\nIts Polyamide PA6 V2 body offers high mechanical strength and a long service life; its halogen-free structure is preferred in environments requiring safety. It is compatible with both PA and PP flexible conduit versions.",
    applications: ["Machine equipment", "Automotive industry", "Shipyards and shipbuilding", "Industrial automation lines", "Rail transit systems", "Cable routing and 90° turn applications"],
    specs: [
      { label: "Raw Material", value: "Polyamide PA6 V2" },
      { label: "Temperature Resistance", value: "-40°C / +120°C" },
      { label: "Connection Thread", value: "Metric / PG" },
      { label: "Color", value: "Gray (RAL7031) · Black (RAL9005)" },
    ],
    tables: [{
      columns: ["Size (PG)", "RAL 7001 Gray", "RAL 9005 Black", "Compatible Flexible Conduit"],
      rows: [
        ["PG-7", "SPR.90.101", "SPR.92.101", "PG-7"], ["PG-9", "SPR.90.102", "SPR.92.102", "PG-9"],
        ["PG-11", "SPR.90.103", "SPR.92.103", "PG-11"], ["PG-13,5", "SPR.90.104", "SPR.92.104", "PG-13,5"],
        ["PG-16", "SPR.90.105", "SPR.92.105", "PG-16"], ["PG-21", "SPR.90.106", "SPR.92.106", "PG-21"],
        ["PG-29", "SPR.90.107", "SPR.92.107", "PG-29"], ["PG-36", "SPR.90.108", "SPR.92.108", "PG-36"],
        ["PG-48", "SPR.90.109", "SPR.92.109", "PG-48"],
      ],
    }],
  },
  "doner-disli-celik-spiral-boru-pirinc-rakor-nikel": {
    name: "Rotating-Thread Steel Flexible Conduit Brass Gland Nickel-Plated",
    summary:
      "A nickel-plated brass gland that reduces installation stress with its rotating-thread structure and safely connects steel flexible conduits to equipment.",
    description:
      "Rotating-Thread Steel Flexible Conduit Brass Gland is a professional connection element designed for the safe, flexible and high-strength connection of flexible conduits to equipment in industrial installation applications. Its nickel-plated brass body offers strong resistance to corrosion and mechanical durability.\n\nIts rotating-thread structure allows the conduit to rotate around its own axis during installation, reducing installation strain and connection stress. It maintains its sealing performance in vibrating environments; it complies with Metric, PG, NPT and GAS thread standards.",
    applications: ["Machine manufacturing", "Automation lines", "Heavy-industry facilities", "Petrochemicals", "Iron-steel applications"],
    specs: [
      { label: "Raw Material", value: "Brass – Nickel Plated (MS 58)" },
      { label: "Thread Standards", value: "PG DIN 46320 · Metric EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Sealing", value: "IP 54 · IP 56" },
      { label: "Temperature Resistance", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Nominal Size", "Code No.", "Mounting Diameter Ø", "Thread Length", "Cable Diameter Ø", "Compatible Flexible Conduit"],
      rows: [
        ["M12x1,5s", "ADA.06.011", "12,0", "6,0", "4,0", '7 mm – 1/4″'], ["M12x1,5", "ADA.06.012", "12,0", "6,0", "6,0", '9 mm – 1/4″'],
        ["M16x1,5s", "ADA.06.015", "16,0", "7,0", "6,0", '9 mm – 1/4″'], ["M16x1,5", "ADA.06.016", "16,0", "7,0", "8,0", '11 mm – 3/8″'],
        ["M20x1,5s", "ADA.06.019", "20,0", "8,0", "11,0", "14 mm"], ["M20x1,5", "ADA.06.020", "20,0", "8,0", "13,0", '16 mm – 1/2″'],
        ["M25x1,5", "ADA.06.025", "25,0", "8,0", "17,5", '21 mm – 3/4″'], ["M32x1,5", "ADA.06.032", "32,0", "8,0", "22,5", '26 mm – 1″'],
        ["M40x1,5", "ADA.06.040", "40,0", "10,0", "31,5", '35 mm – 1-1/4″'], ["M50x1,5", "ADA.06.050", "50,0", "10,0", "36,5", '40 mm – 1-1/2″'],
        ["M63x1,5", "ADA.06.063", "63,0", "14,0", "46,0", '50 mm – 2″'],
        ["PG-9", "ADA.06.415", "15,5", "7,0", "6,0", '9 mm – 1/4″'], ["PG-11", "ADA.06.416", "18,5", "7,0", "8,0", '11 mm – 3/8″'],
        ["PG-16", "ADA.06.420", "22,5", "8,0", "13,0", '16 mm – 1/2″'], ["PG-21", "ADA.06.425", "28,5", "8,0", "17,5", '21 mm – 3/4″'],
        ["PG-29", "ADA.06.432", "37,5", "8,0", "22,5", '26 mm – 1″'], ["PG-48", "ADA.06.463", "60,0", "14,0", "46,0", '50 mm – 2″'],
      ],
    }],
  },
  "sabit-disli-celik-spiral-boru-pirinc-rakor-nikel": {
    name: "Fixed-Thread Steel Flexible Conduit Brass Gland Nickel-Plated",
    summary:
      "A nickel-plated brass gland for steel flexible conduit connections that provides strong mechanical grip and stability against vibration with its fixed-thread structure.",
    description:
      "Fixed-Thread Steel Flexible Conduit Brass Gland is a high-performance gland type designed to provide a reliable and durable connection in demanding industrial environments. Its nickel-plated brass body offers superior resistance to corrosion and maintains its structural integrity for many years.\n\nIts fixed-thread structure provides both a strong mechanical grip and ease of installation; it minimizes vibration-induced loosening. It shows superior performance in terms of sealing and robustness in panel, device and enclosure connections.",
    applications: ["Industrial automation systems", "Machine equipment and in-plant conduit routing", "Connection of steel flexible conduits to panels, boxes and devices"],
    specs: [
      { label: "Raw Material", value: "Brass – Nickel Plated (MS 58)" },
      { label: "Thread Standards", value: "PG DIN 46320 · Metric EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Sealing", value: "IP 54 · IP 56" },
      { label: "Temperature Resistance", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Nominal Size", "Code No.", "Mounting Diameter Ø", "Thread Length", "Cable Diameter Ø", "Compatible Flexible Conduit"],
      rows: [
        ["M12x1,5", "ADA.06.012", "12,0", "6,0", "6,0", '9 mm – 1/4″'], ["M16x1,5", "ADA.06.016", "16,0", "7,0", "8,0", '11 mm – 3/8″'],
        ["M20x1,5", "ADA.06.020", "20,0", "8,0", "13,0", '16 mm – 1/2″'], ["M25x1,5", "ADA.06.025", "25,0", "8,0", "17,5", '21 mm – 3/4″'],
        ["M32x1,5", "ADA.06.032", "32,0", "8,0", "22,5", '26 mm – 1″'], ["M40x1,5", "ADA.06.040", "40,0", "10,0", "31,5", '35 mm – 1-1/4″'],
        ["M50x1,5", "ADA.06.050", "50,0", "10,0", "36,5", '40 mm – 1-1/2″'], ["M63x1,5", "ADA.06.063", "63,0", "14,0", "46,0", '50 mm – 2″'],
        ["PG-9", "ADA.06.415", "15,5", "7,0", "6,0", '9 mm – 1/4″'], ["PG-16", "ADA.06.420", "22,5", "8,0", "13,0", '16 mm – 1/2″'],
        ["PG-21", "ADA.06.425", "28,5", "8,0", "17,5", '21 mm – 3/4″'], ["PG-29", "ADA.06.432", "37,5", "8,0", "22,5", '26 mm – 1″'],
        ["PG-48", "ADA.06.463", "60,0", "14,0", "46,0", '50 mm – 2″'],
      ],
    }],
  },
  "sivamali-doner-disli-celik-spiral-boru-pirinc-rakor": {
    name: "Crimped Type Rotating-Thread Steel Flexible Conduit Brass Gland",
    summary:
      "An Ex-certified nickel-plated brass flexible conduit gland that offers a flexible, non-loosening connection with its crimped-type design and rotating-thread structure.",
    description:
      "Crimped Type Rotating-Thread Steel Flexible Conduit Brass Gland is a high-strength connection element used in industrial cable and conduit systems. Made of nickel plating over MS-58 brass, the gland provides a reliable solution in heavy-duty applications. Its rotating-thread structure provides easy orientation and flexibility during installation; its crimped-type design helps the connection remain stable without loosening.\n\nManufactured to suit environments requiring Ex-proof certification, the gland provides safe use in explosive gas and dusty environments. It is preferred in mines, petrochemical plants, heavy industry and machine manufacturing.",
    applications: ["Mines", "Petrochemical plants", "Heavy industry", "Machine manufacturing", "Risky production areas"],
    specs: [
      { label: "Raw Material", value: "MS-58 Brass · Nickel Plated" },
      { label: "Marking", value: "I M2 Ex db/eb I Mb · II 2G Ex db/eb IIC Gb · II 2D Ex tb IIIC Db" },
      { label: "Thread Standards", value: "PG DIN 46320 · Metric EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Temperature Resistance", value: "-40°C / +80°C" },
    ],
  },
  "sivamali-sabit-disli-celik-spiral-boru-pirinc-rakor": {
    name: "Crimped Type Fixed-Thread Steel Flexible Conduit Brass Gland",
    summary:
      "An Ex-certified nickel-plated brass flexible conduit gland that provides high mechanical stability and sealing with its crimped fixed-thread structure.",
    description:
      "Crimped Type Fixed-Thread Steel Flexible Conduit Brass Gland is a high-performance connection element designed for the safe, watertight and durable termination of steel flexible conduits. The MS-58 brass body increases corrosion resistance with optional nickel plating. Its crimped fixed-thread structure provides high mechanical stability while preventing deformation of conduit ends under vibration, pulling or load.\n\nHaving Ex-proof certifications makes the gland usable in environments with explosion risk. It is ideal in chemical plants, refineries, power plants and heavy-industry areas. It maintains its performance between -40°C and +80°C.",
    applications: ["Sites with mining, gas and dust explosion risk", "Chemical plants", "Petrochemical refineries", "Power plants", "Heavy-industry areas", "Corrosive environments"],
    specs: [
      { label: "Raw Material", value: "Brass – Nickel Plated (MS 58)" },
      { label: "Thread Standards", value: "PG DIN 46320 · Metric EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Sealing", value: "IP 65" },
      { label: "Temperature Resistance", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Nominal Size", "Code No.", "Mounting Diameter Ø", "Thread Length", "Cable Diameter Ø", "Compatible Flexible Conduit"],
      rows: [
        ["M12x1,5", "ADA.06.012", "12,0", "8,0", "6,0", '9 mm – 1/4″'], ["M16x1,5", "ADA.06.016", "16,0", "10,0", "8,0", '11 mm – 3/8″'],
        ["M20x1,5", "ADA.06.020", "20,0", "10,0", "13,0", '16 mm – 1/2″'], ["M25x1,5", "ADA.06.025", "25,0", "10,0", "17,5", '21 mm – 3/4″'],
        ["M32x1,5", "ADA.06.032", "32,0", "12,0", "22,5", '26 mm – 1″'], ["M40x1,5", "ADA.06.040", "40,0", "14,0", "31,5", '35 mm – 1-1/4″'],
        ["M50x1,5", "ADA.06.050", "50,0", "14,0", "36,5", '42 mm – 1-1/2″'], ["M63x1,5", "ADA.06.063", "63,0", "14,0", "46,0", '50 mm – 2″'],
        ["PG-16", "ADA.06.420", "22,5", "10,0", "13,0", '16 mm – 1/2″'], ["PG-21", "ADA.06.425", "28,5", "10,0", "17,5", '21 mm – 3/4″'],
        ["PG-29", "ADA.06.432", "37,5", "12,0", "22,5", '26 mm – 1″'], ["PG-48", "ADA.06.463", "60,0", "14,0", "46,0", '50 mm – 2″'],
      ],
    }],
  },
  "agir-hizmet-kablo-tutuculu-spiral-pirinc-rakor": {
    name: "Heavy-Duty Cable-Retaining Flexible Conduit Brass Cable Gland",
    summary:
      "A heavy-duty nickel-plated brass gland that terminates flexible conduits safely and watertight with its cable-retaining mechanism and Ex certification.",
    description:
      "Heavy-Duty Cable-Retaining Flexible Conduit Brass Cable Gland is a high-strength connection element designed for the safe and watertight termination of flexible conduits under demanding industrial conditions. Its MS-58 brass body offers extra resistance to corrosion with optional nickel plating. Its cable-retaining mechanism eliminates the risk of the carried cables coming out, loosening or being affected by vibration.\n\nWith its Ex-proof structure, it has international certifications for both gas and dust environments (I M2 Ex db/eb I Mb, II 2G Ex db/eb IIC Gb, II 2D Ex tb IIIC Db). It supports PG, Metric, NPT and GAS thread standards; it operates between -40°C and +80°C.",
    applications: ["Mines", "Petrochemical plants", "Industrial automation", "Power distribution systems", "Chemical plants", "Fuel sites"],
    specs: [
      { label: "Raw Material", value: "Brass – Nickel Plated (MS 58)" },
      { label: "Sealing", value: "IP 65" },
      { label: "Temperature Resistance", value: "-40°C / +80°C" },
      { label: "Thread Standards", value: "PG DIN 46320 · Metric EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
    ],
    tables: [{
      columns: ["Nominal Size", "Code No.", "Mounting Diameter Ø", "Thread Length", "Cable Clamping Range", "Compatible Flexible Conduit"],
      rows: [
        ["M12x1,5", "ADA.06.012", "12,0", "8,0", "4-8 mm", '10 mm – 1/4″'], ["M16x1,5", "ADA.06.016", "16,0", "10,0", "5-10 mm", '13 mm – 3/8″'],
        ["M20x1,5", "ADA.06.020", "20,0", "10,0", "10-14 mm", '16 mm – 1/2″'], ["M25x1,5", "ADA.06.025", "25,0", "10,0", "13-18 mm", '21 mm – 3/4″'],
        ["M32x1,5", "ADA.06.032", "32,0", "12,0", "18-25 mm", '26 mm – 1″'], ["M40x1,5", "ADA.06.040", "40,0", "14,0", "22-32 mm", '35 mm – 1-1/4″'],
        ["M50x1,5", "ADA.06.050", "50,0", "14,0", "30-38 mm", '42 mm – 1-1/2″'], ["M63x1,5", "ADA.06.063", "63,0", "14,0", "34-44 mm", '52 mm – 2″'],
        ["M72x1,5", "ADA.06.072", "72,0", "15,0", "48-61 mm", '63 mm – 2-1/2″'], ["M75x1,5", "ADA.06.075", "75,0", "15,0", "59-72 mm", '75 mm – 3″'],
      ],
    }],
  },
  "pvc-kapli-celik-spiral-rakoru-90-izoleli-zamak": {
    name: "PVC-Coated Steel Flexible Conduit Gland 90° Insulated Zamak",
    summary:
      "A PVC-coated steel flexible conduit gland with a liquidtight insulated, watertight zamak body that allows direction changes in tight spaces with its 90° elbow structure.",
    description:
      "PVC-Coated Steel Flexible Conduit Gland 90° Insulated Zamak is designed to provide a safe and watertight connection in flexible conduit installations. Its 90-degree elbow structure allows conduits to change direction in tight spaces. While the zamak body offers high mechanical strength, the PVC coating and insulated design provide long-lasting protection against external factors.\n\nIt comes with a locking nut and a sealing gasket; it provides sealing against liquid, rain and oil and can be used safely in humid environments. It complies with UL 514B, CSA C22.2 No.18 and NEMA FB-1 standards.",
    applications: ["Watertight termination to boxes, panels and fixtures", "Industrial facilities", "Electrical panels", "Outdoor applications"],
    specs: [
      { label: "Raw Material", value: "Zamak · PVC Coated" },
      { label: "Angle", value: "90° Elbow" },
      { label: "Design", value: "External (Liquidtight) · Panel Type · Insulated" },
      { label: "Sealing", value: "Liquid, rain and oil tight" },
      { label: "Standards", value: "UL 514B · CSA C22.2 No.18 · NEMA FB-1" },
    ],
    tables: [{
      columns: ["Code No.", "Size", "Description"],
      rows: [
        ["SGS.90.316", '3/8″ (1/2″ KO)', "External panel-type 90° elbow gland, insulated"],
        ["SGS.90.320", '1/2″', "External panel-type 90° elbow gland, insulated"],
        ["SGS.90.325", '3/4″', "External panel-type 90° elbow gland, insulated"],
        ["SGS.90.332", '1″', "External panel-type 90° elbow gland, insulated"],
      ],
    }],
  },
  "harici-liquidtight-boru-tip-spiral-rakor": {
    name: "External (Liquidtight) Conduit-Type Flexible Conduit Gland – Insulated – Zamak",
    summary:
      "An insulated conduit-type liquidtight gland used for connecting flexible conduit to equipment, providing full sealing for outdoor conditions.",
    description:
      "External (Liquidtight) Conduit-Type Flexible Conduit Gland – Insulated is a high-performance connection element designed for flexible conduit connections resistant to outdoor conditions.\n\nThanks to its liquidtight property, the gland creates full sealing in the connection between the flexible conduit and equipment and ensures that cables are protected from outdoor risks. Thanks to its compact and ergonomic form, flexible conduit ends are connected quickly and safely.",
    applications: ["External electrical installations", "Industrial facilities", "Outdoor flexible conduit connections", "Humid, oily and dusty environments"],
    specs: [
      { label: "Raw Material", value: "Brass – Nickel Plated (MS 58)" },
      { label: "Sealing", value: "IP 65" },
      { label: "Temperature Resistance", value: "-40°C / +80°C" },
      { label: "Type", value: "Conduit Type" },
    ],
    tables: [{
      columns: ["Nominal Size", "Code No.", "Dimensions (mm)", "Compatible Flexible Conduit"],
      rows: [
        ["M12x1,5", "SSRB.06.012", "12,0 / 8,0 / 6,0", '9 mm – 1/4″'],
        ["M16x1,5", "SSRB.06.016", "16,0 / 10,0 / 8,0", '11 mm – 3/8″'],
        ["M20x1,5", "SSRB.06.020", "20,0 / 10,0 / 13,0", '16 mm – 1/2″'],
        ["M25x1,5", "SSRB.06.025", "25,0 / 10,0 / 17,5", '21 mm – 3/4″'],
        ["M32x1,5", "SSRB.06.032", "32,0 / 12,0 / 22,5", '26 mm – 1″'],
      ],
    }],
  },
  "harici-liquidtight-pano-tip-spiral-rakor": {
    name: "External (Liquidtight) Panel-Type Flexible Conduit Gland – Insulated – Zamak",
    summary:
      "A zamak-bodied insulated panel-type liquidtight gland that allows flexible conduits to be connected to panel/cabinet entries in a liquid-tight manner.",
    description:
      "External (Liquidtight) Panel-Type Flexible Conduit Gland – Insulated – Zamak is a connection element designed to provide maximum insulation and reliability under outdoor conditions. It provides a liquid-tight connection, connecting flexible conduits to a panel/cabinet; the zamak alloy offers mechanical strength and corrosion resistance.\n\nThis liquidtight-class design is preferred in outdoor applications or in sites where there is a risk of liquid contact. It increases installation safety by providing cable management at panel entries.",
    applications: ["External electrical installations", "Panel and cabinet entries", "Outdoor flexible conduit connections", "Industrial sites with liquid contact risk"],
    specs: [
      { label: "Raw Material", value: "Zamak alloy · Insulated" },
      { label: "Design", value: "Liquid-tight (Liquidtight) · Panel Type" },
      { label: "Installation", value: "Easy-to-tighten connection structure" },
    ],
  },
  "emt-celik-spiral-adaptor-vidali": {
    name: "EMT Steel Flexible Conduit Adapter – Screw Type",
    summary:
      "A durable metal adapter that joins EMT conduit systems with steel flexible conduits safely and quickly with its screw-type structure.",
    description:
      "EMT Steel Flexible Conduit Adapter – Screw Type is a durable connection element designed to join EMT conduit systems with steel flexible conduits safely and solidly. Its screw-type structure provides quick installation and maintains the integrity of the cable carrying system by ensuring a solid transition in conduit runs.\n\nIts metal body offers high strength; its structure suitable for outdoor conditions ensures long-lasting use. It bridges the level difference between EMT conduits and flexible conduits and ensures the safe routing of cable runs.",
    applications: ["Panel and box entries", "Machine and automation equipment", "Industrial cable carrying lines", "Flexible conduit routes"],
    specs: [
      { label: "Connection", value: "EMT conduit ↔ steel flexible conduit · Screw type" },
      { label: "Color", value: "Standard metallic" },
      { label: "Feature", value: "High mechanical strength, quick installation" },
    ],
  },
  "emt-vidali-celik-spiral-rakoru": {
    name: "EMT Screw-Type Steel Flexible Conduit Gland",
    summary:
      "A screw-type metal gland that provides strong tightness and a solid connection between EMT conduit and steel flexible conduits.",
    description:
      "EMT Screw-Type Steel Flexible Conduit Gland is a professional connection element designed to provide a safe, solid and quick connection between EMT conduit systems and steel flexible conduits. Its screw-type structure offers high tightness and stability during installation; it allows transition points to be fixed securely.\n\nIts metal body shows high resistance to impact, vibration and external factors. It offers a long-lasting and reliable solution in panel and box entries, machine equipment and industrial flexible conduit runs.",
    applications: ["Panel and box entries", "Machine and automation systems", "Industrial cable routes", "Flexible conduit connections on vibrating lines"],
    specs: [
      { label: "Connection", value: "EMT conduit ↔ steel flexible conduit · Screw type" },
      { label: "Color", value: "Standard metallic" },
      { label: "Environment", value: "Indoor and outdoor" },
    ],
  },
  "polyamid-spiral-boru-klips-krose": {
    name: "Polyamide Flexible Conduit Clip & Bracket",
    summary:
      "A halogen-free clip & bracket mounting element made from PA6 that fixes protective flexible conduits to surfaces safely and tidily.",
    description:
      "Polyamide Flexible Conduit Clip & Bracket is a durable mounting element developed for fixing protective flexible cable conduits to surfaces safely, tidily and aesthetically. It is made from Polyamide PA6 V2 material; it maintains its form under mechanical load and vibration. It is compatible with PA and PP flexible conduits.\n\nThe high-UV-resistant black color is ideal for outdoor installations; its halogen-free structure increases fire safety. With gray and black color options, it is suitable for industrial applications.",
    applications: ["Machine equipment", "Automotive industry", "Rail transit systems", "Shipyards and shipbuilding", "Industrial automation systems", "Cable routing and surface mounting applications"],
    specs: [
      { label: "Raw Material", value: "Polyamide PA6 V2 (Halogen-Free)" },
      { label: "Operating Range", value: "-40°C / +120°C" },
      { label: "Compatible Types", value: "PA6 · PP flexible conduits" },
      { label: "Color", value: "Gray (RAL7031) · Black (RAL9005)" },
    ],
    tables: [{
      columns: ["Size (PG)", "Light Gray (RAL 7035)", "Black (RAL 9005)", "Compatible Flexible Conduit"],
      rows: [
        ["PG-7", "ADA.01.001", "ADA.02.001", "PG-7-8 / 7–8,5"], ["PG-9", "ADA.01.002", "ADA.02.002", "PG-9 / 10"],
        ["PG-11", "ADA.01.003", "ADA.02.003", "PG-11 / 12"], ["PG-13,5", "ADA.01.004", "ADA.02.004", "PG-13,5 / 14"],
        ["PG-16", "ADA.01.005", "ADA.02.005", "PG-16 / 17"], ["PG-21", "ADA.01.006", "ADA.02.006", "PG-21 / 22–23"],
        ["PG-29", "ADA.01.007", "ADA.02.007", "PG-29 / 29"], ["PG-36", "ADA.01.008", "ADA.02.008", "PG-36 / 36"],
        ["PG-48", "ADA.01.009", "ADA.02.009", "PG-48 / 48"],
      ],
    }],
  },
  "p-klips-krose": {
    name: "P Clip & Bracket",
    summary:
      "A P clip & bracket with a galvanized steel + EPDM structure that fixes conduits and cables to surfaces securely from a single point.",
    description:
      "P Clip & Bracket is a durable connection element used to fix conduits and cables to surfaces securely in electrical installations. Its galvanized steel material provides high mechanical strength and strong resistance to corrosion.\n\nIts easy-installation structure offers fast and efficient use for both professional electricians and maintenance teams. The P clip form ensures that the conduit or cable seats tightly on the surface, creating a tidy and secure carrying line.",
    applications: ["Electrical installations", "Industrial automation infrastructures", "Machine and production lines", "In-plant cable and conduit fixing applications"],
    specs: [
      { label: "Raw Material", value: "Galvanized (metal) / EPDM (plastic)" },
      { label: "Use", value: "Fixing metal or plastic flexible conduits to wall/ceiling" },
    ],
    tables: [{
      columns: ["Size", "Code No.", "Packaging (Pcs)"],
      rows: [
        ["PG-7", "ADA.01.001", "50"], ["PG-9", "ADA.01.002", "50"], ['PG-11 – 3/8″', "ADA.01.003", "50"],
        ['PG-13,5 – 1/2″', "ADA.01.004", "50"], ['PG-16 – 3/4″', "ADA.01.005", "10"], ['PG-21 – 1″', "ADA.01.006", "10"],
        ['PG-29 – 1 1/4″', "ADA.01.007", "10"], ['PG-36 – 1 1/2″', "ADA.01.008", "10"], ['PG-48 – 2″', "ADA.01.009", "10"],
      ],
    }],
  },
};

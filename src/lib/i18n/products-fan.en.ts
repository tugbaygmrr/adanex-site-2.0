/** Ürün İngilizce çevirileri (fan) — slug → ProductTextEn. Çeviri ajanı doldurur. */
import type { ProductTextEn } from "../products.i18n";

export const productsFanEn: Record<string, ProductTextEn> = {
  "albatrox-ex-bp-hucreli-radyal-fan": {
    name: "ALBATROX EX-BP Cell-Type Ex-Proof Radial Fan",
    summary:
      "A high-pressure ex-proof radial fan with a cell-type body, designed for safe air circulation in explosive gas and dust atmospheres.",
    description:
      "The ALBATROX EX-BP Cell-Type Ex-Proof Radial Fan is a high-performance industrial fan solution designed to provide safe air circulation in explosive gas and dust atmospheres. The ex-proof body construction prevents spark formation and enables safe operation in hazardous areas. Its cell-type design delivers controlled airflow, producing efficient pressure.\n\nThe body is suited to heavy industrial conditions and is resistant to impact and vibration. The motor construction complies with ex-proof standards and meets ATEX requirements. With low maintenance needs, a long-life bearing system and balanced operation, it minimizes operating costs and delivers stable performance in high-temperature and chemical environments.",
    applications: ["Process plants", "Chemical industry", "Petroleum-derivative production areas"],
    specs: [
      { label: "Brand / Model", value: "ALBATROX EX-BP Series" },
      { label: "Fan Type", value: "Cell-Type Ex-Proof Radial Fan" },
      { label: "Ex Protection", value: "Ex d / Ex e / Ex tb" },
      { label: "Operating Environment", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Protection Class", value: "IP55 / IP65 (opt.)" },
      { label: "Voltage / Frequency", value: "380–400V · 50/60 Hz" },
      { label: "Operating Temperature", value: "-20°C / +60°C" },
    ],
    tables: [{
      columns: ["Code No", "Impeller Diameter (mm)", "Air Flow (m³/h)", "Pressure (Pa)", "Power (kW)", "Speed (RPM)"],
      rows: [
        ["EX-BP 400", "400", "3.000–6.000", "1400", "1,1–2,2", "—"],
        ["EX-BP 500", "500", "6.000–11.000", "1400", "2,2–4", "—"],
        ["EX-BP 630", "630", "11.000–20.000", "1400", "4–7,5", "—"],
        ["EX-BP 710", "710", "18.000–28.000", "1400", "7,5–11", "—"],
        ["EX-BP 800", "800", "25.000–40.000", "1400", "11–18,5", "—"],
      ],
    }],
  },
  "albatrox-ex-c-hucreli-aksiyal-fan": {
    name: "ALBATROX EX-C Cell-Type Ex-Proof Axial Fan",
    summary:
      "A high-flow ex-proof axial fan for hazardous areas, with a cell-type (cased) body that integrates easily into ducts and panels.",
    description:
      "The ALBATROX EX-C Cell-Type Ex-Proof Axial Fan is a high-performance ex-proof axial fan model with a cell-type body construction, designed to provide safe air circulation in explosive gas and dust atmospheres. Thanks to its ex-proof certified motor and a special non-sparking material combination, it offers safe use in Zone 1, 2, 21 and 22 areas in compliance with ATEX directives.\n\nThe cell-type structure facilitates integration of the fan into panels, ducts or systems while providing mechanical protection. The high-efficiency impeller design delivers maximum air flow with low energy consumption; the durable metal body ensures long-life, stable operation. It is developed for chemical plants, refineries, paint production areas and LPG filling stations.",
    applications: ["Chemical plants", "Refineries", "Paint production areas", "LPG filling stations", "All areas requiring ex-proof equipment"],
    specs: [
      { label: "Brand / Model", value: "ALBATROX EX-C Series" },
      { label: "Fan Type", value: "Cell-Type Ex-Proof Axial Fan" },
      { label: "Ex Protection", value: "Ex d IIB T4 / Ex tb IIIC T135°C" },
      { label: "Operating Environment", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Protection Class", value: "IP55 / IP66 (opt.)" },
      { label: "Operating Temperature", value: "-20°C / +60°C" },
    ],
    tables: [{
      columns: ["Code No", "Diameter (mm)", "Air Flow (m³/h)", "Pressure (Pa)", "Power (kW)", "Speed (RPM)"],
      rows: [
        ["EX-C-300", "300", "2.400", "130", "0,18", "1400"],
        ["EX-C-400", "400", "4.000", "170", "0,25", "1400"],
        ["EX-C-500", "500", "6.500", "220", "0,37", "1400"],
        ["EX-C-630", "630", "10.000", "280", "0,75", "1400"],
        ["EX-C-800", "800", "17.500", "340", "1,10", "1400"],
      ],
    }],
  },
  "albatrox-ex-reb-dikdortgen-kanal-fan": {
    name: "ALBATROX EX-REB Rectangular Duct-Type Ex-Proof Fan",
    summary:
      "A duct-type ex-proof fan for hazardous areas, whose body matches rectangular duct systems perfectly and channels airflow without losses.",
    description:
      "The ALBATROX EX-REB Rectangular Duct-Type Ex-Proof Fan is a high-performance duct-type ventilation solution developed to provide safe air transfer in environments containing explosive gases and dust. The body design, which matches rectangular duct structures perfectly, offers easy integration into existing ventilation systems and channels airflow without losses.\n\nThe ex-proof structure is designed in compliance with ATEX and IECEx standards; it operates safely in Zone 1, 2, 21 and 22 areas. The body is manufactured from high-strength steel or galvanized steel; with the optional stainless steel it offers long life in aggressive chemical environments. Its compact and modular structure takes up minimal space in duct systems.",
    applications: ["Petrochemical plants", "Refineries", "Paint production areas", "LPG–CNG stations", "Chemical process lines"],
    specs: [
      { label: "Brand / Model", value: "ALBATROX EX-REB" },
      { label: "Fan Type", value: "Rectangular Duct-Type Ex-Proof Fan" },
      { label: "Ex Protection", value: "Ex d IIB T4 / Ex tb IIIC T135°C" },
      { label: "Operating Environment", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Protection Class", value: "IP55 / IP66 (opt.)" },
      { label: "Operating Temperature", value: "-20°C / +60°C" },
    ],
    tables: [{
      columns: ["Code No", "Duct Size (mm)", "Air Flow (m³/h)", "Power (kW)", "Speed (RPM)", "Pressure (Pa)"],
      rows: [
        ["EX-REB 300×150", "300×150", "2.000", "0,25", "1400", "180"],
        ["EX-REB 400×200", "400×200", "3.500", "0,37", "1400", "220"],
        ["EX-REB 500×250", "500×250", "5.500", "0,75", "1400", "280"],
        ["EX-REB 600×300", "600×300", "8.500", "1,10", "1400", "350"],
        ["EX-REB 800×400", "800×400", "14.000", "2,20", "1400", "450"],
      ],
    }],
  },
  "albatrox-ex-rrh-yatay-cati-radyal-fan": {
    name: "ALBATROX EX-RRH Horizontal-Discharge Roof-Type Ex-Proof Radial Fan",
    summary:
      "An ex-proof radial fan for hazardous areas, with a compact roof-mount design that directs air horizontally to exhaust it to the outside.",
    description:
      "The ALBATROX EX-RRH Horizontal-Discharge Roof-Type Ex-Proof Radial Fan is a high-performance ex-proof ventilation solution designed to provide safe air extraction in explosive gas and dust atmospheres. The radial fan structure provides high-pressure air transfer, while the horizontal-discharge design directs the airflow to the outside in a controlled and oriented manner.\n\nThanks to its ex-proof body and ATEX-compliant components, it is used safely in Zone 1, 2, 21 and 22 environments. Its compact design, suitable for roof mounting, saves space while delivering maximum performance. The body is manufactured from steel or galvanized sheet; with the optional stainless steel it provides long life against corrosion. With an optional frequency inverter (VFD) it offers flow adjustment and energy efficiency.",
    applications: ["Chemical plants", "Refineries", "Paint production areas", "LPG–CNG systems", "All environments with a risk of explosive atmosphere"],
    specs: [
      { label: "Brand / Model", value: "ALBATROX EX-RRH Series" },
      { label: "Fan Type", value: "Horizontal-Discharge Roof-Type Radial Fan" },
      { label: "Ex Protection", value: "Ex d / Ex e / Ex tb" },
      { label: "Operating Environment", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Protection Class", value: "IP55 / IP65 (opt.)" },
      { label: "Voltage / Frequency", value: "380–400V · 50/60 Hz" },
      { label: "Operating Temperature", value: "-20°C / +60°C" },
    ],
    tables: [{
      columns: ["Code No", "Diameter (mm)", "Air Flow (m³/h)", "Pressure (Pa)", "Power (kW)", "Speed (RPM)"],
      rows: [
        ["EX-RRH-400", "400", "2.500–5.000", "300–600", "0,75–1,10", "1400"],
        ["EX-RRH-500", "500", "5.000–10.000", "400–800", "1,50–2,20", "1400"],
        ["EX-RRH-630", "630", "10.000–18.000", "500–1000", "3,00–4,00", "1400"],
        ["EX-RRH-800", "800", "18.000–30.000", "700–1500", "5,50–7,50", "1400"],
      ],
    }],
  },
  "albatrox-ex-rrv-dikey-cati-radyal-fan": {
    name: "ALBATROX EX-RRV Vertical-Discharge Roof-Type Ex-Proof Radial Fan",
    summary:
      "A high-pressure ex-proof radial fan for hazardous areas, with a vertical-discharge roof-type design that exhausts contaminated air directly upwards.",
    description:
      "The ALBATROX EX-RRV Vertical-Discharge Roof-Type Ex-Proof Radial Fan is a high-performance ventilation solution developed for safe air extraction in explosive gas and dust atmospheres. Radial fan technology performs high-pressure air transfer, while the vertical-discharge structure directs contaminated air straight upwards, removing it from the environment quickly and effectively.\n\nThe ex-proof body and motor construction comply with ATEX and IECEx standards; it is used safely in Zone 1, 2, 21 and 22 areas. The roof-type mounting structure saves floor space in factories, refineries and chemical plants. The high-efficiency radial impeller minimizes vibration, providing quiet and stable operation.",
    applications: ["Factories", "Refineries", "Chemical plants", "Production areas"],
    specs: [
      { label: "Brand / Model", value: "ALBATROX EX-RRV Series" },
      { label: "Fan Type", value: "Vertical-Discharge Roof-Type Radial Fan" },
      { label: "Ex Protection", value: "Ex d / Ex e / Ex tb" },
      { label: "Operating Environment", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Protection Class", value: "IP55 / IP65" },
      { label: "Voltage / Frequency", value: "380–400V · 50/60 Hz" },
      { label: "Operating Temperature", value: "-20°C / +60°C" },
    ],
    tables: [{
      columns: ["Code No", "Diameter (mm)", "Air Flow (m³/h)", "Pressure (Pa)", "Power (kW)", "Speed (RPM)"],
      rows: [
        ["EX-RRV-400", "400", "2.500–5.000", "300–600", "0,75–1,1", "1400"],
        ["EX-RRV-500", "500", "5.000–10.000", "400–800", "1,5–2,2", "1400"],
        ["EX-RRV-630", "630", "10.000–18.000", "500–1000", "3–4", "1400"],
        ["EX-RRV-800", "800", "18.000–30.000", "700–1500", "5,5–7,5", "1400"],
      ],
    }],
  },
  "albatrox-ex-t-aksiyal-kovan-fan": {
    name: "ALBATROX EX-T Tube-Axial Ex-Proof Fan",
    summary:
      "A high-flow ex-proof fan for hazardous areas, with a tube-type axial design suited to duct and tunnel ventilation.",
    description:
      "The ALBATROX EX-T Tube-Axial Ex-Proof Fan is a professional fan solution developed to provide safe and highly efficient ventilation in industrial environments containing explosive gases and dust.\n\nWith its axial fan design and production in compliance with ATEX/IECEx standards, it is used safely in explosive atmospheres; it is an ideal solution for chemical plants, refineries, paint production areas, LPG–CNG systems, mines and heavy-industry applications, as well as for tunnel-type ventilation and in-duct applications.",
    applications: ["Chemical plants", "Refineries", "Paint production areas", "LPG–CNG systems", "Mines and heavy industry", "Tunnel-type ventilation and in-duct applications"],
    specs: [
      { label: "Brand / Model", value: "ALBATROX EX-T Series" },
      { label: "Fan Type", value: "Tube-Axial Ex-Proof Fan" },
      { label: "Ex Protection", value: "Ex d IIB T4 / Ex tb IIIC T135°C" },
      { label: "Operating Environment", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Protection Class", value: "IP55 / IP66 (opt.)" },
      { label: "Operating Temperature", value: "-20°C / +60°C" },
    ],
    tables: [{
      columns: ["Code No", "Diameter (mm)", "Air Flow (m³/h)", "Pressure (Pa)", "Power (kW)", "Speed (RPM)"],
      rows: [
        ["EX-T-300", "300", "2.700", "130", "0,18", "1400"],
        ["EX-T-400", "400", "4.500", "170", "0,25", "1400"],
        ["EX-T-500", "500", "7.200", "220", "0,37", "1400"],
        ["EX-T-630", "630", "11.000", "280", "0,75", "1400"],
        ["EX-T-800", "800", "19.000", "350", "1,10", "1400"],
      ],
    }],
  },
  "albatrox-lpf-salyangoz-fan": {
    name: "ALBATROX LPF Scroll-Type Ex-Proof Fan",
    summary:
      "A heavy-duty ex-proof fan with a scroll (radial) body that transfers air at high pressure and provides effective extraction in closed systems.",
    description:
      "The ALBATROX LPF Scroll-Type Ex-Proof Fan is a high-performance, heavy-duty industrial fan solution developed for safe air circulation in explosive gas and dust atmospheres.\n\nIts scroll (radial) design performs high-pressure air transfer and provides effective air extraction in closed systems. Thanks to its ex-proof body construction and production in compliance with ATEX standards, it is used safely in Zone 1, 2, 21 and 22 environments. With a durable metal body, high-efficiency motor and optimized blade geometry, it delivers long-life, low-maintenance and stable performance.",
    applications: ["Chemical plants", "Refineries", "Paint production lines", "Gas filling plants", "Mining sites"],
    specs: [
      { label: "Brand / Model", value: "ALBATROX LPF Series" },
      { label: "Fan Type", value: "Scroll (Radial) Ex-Proof Fan" },
      { label: "Ex Protection", value: "Ex d IIB/IIC T4 · Ex tb IIIC T135°C" },
      { label: "Body", value: "Steel / Galvanized" },
    ],
    tables: [{
      columns: ["Code No", "Air Flow (m³/h)", "Pressure (Pa)", "Power (kW)", "Protection Class"],
      rows: [
        ["LPF 250", "1.500–3.000", "800–1200", "0,75", "IP55"],
        ["LPF 315", "3.000–6.000", "1000–1600", "1,5", "IP55"],
        ["LPF 400", "6.000–10.000", "1200–2000", "3", "IP55"],
        ["LPF 500", "10.000–18.000", "1500–2500", "5,5", "IP65"],
        ["LPF 630", "18.000–30.000", "1800–3000", "7,5", "IP65"],
      ],
    }],
  },
  "albatrox-w-aksiyal-fan": {
    name: "ALBATROX W Ex-Proof Axial Fan",
    summary:
      "A hazardous-area ex-proof axial fan with a corrosion-resistant body that delivers high air flow at low energy consumption.",
    description:
      "The ALBATROX W Ex-Proof Axial Fan is a system designed for air circulation in hazardous environments containing explosive gas, vapour and dust. It complies with ATEX directives and can be used in Zone 1, 2, 21 and 22; the axial design delivers high air flow at low energy consumption.\n\nIt is applied in refineries, chemical plants, paint production areas, LPG stations and mining sites. The corrosion-resistant body and ex-proof motor prevent spark formation; the optimized blade geometry provides maximum flow and minimum noise. Maintenance requirements are minimal.",
    applications: ["Refineries", "Chemical plants", "Paint production areas", "LPG filling stations", "Mining sites", "All industrial environments requiring ex-proof equipment"],
    specs: [
      { label: "Brand / Model", value: "ALBATROX W Series" },
      { label: "Fan Type", value: "Ex-Proof Axial Fan" },
      { label: "Ex Protection", value: "Ex d IIB T4 / Ex tb IIIC T135°C" },
      { label: "Operating Environment", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Protection Class", value: "IP55 / IP66 (opt.)" },
      { label: "Operating Temperature", value: "-20°C / +60°C" },
    ],
    tables: [{
      columns: ["Code No", "Diameter (mm)", "Air Flow (m³/h)", "Pressure (Pa)", "Power (kW)", "Speed (RPM)"],
      rows: [
        ["W-300", "300", "2.500", "120", "0,18", "1400"],
        ["W-400", "400", "4.200", "160", "0,25", "1400"],
        ["W-500", "500", "6.800", "210", "0,37", "1400"],
        ["W-630", "630", "10.500", "260", "0,75", "1400"],
        ["W-800", "800", "18.000", "320", "1,10", "1400"],
      ],
    }],
  },
  "albatrox-r-aksiyal-cati-fan": {
    name: "ALBATROX R Axial Roof-Type Fan",
    summary:
      "An energy-efficient, quiet axial roof-type fan that provides effective air extraction through the roof in industrial and commercial buildings.",
    description:
      "The ALBATROX R Axial Roof-Type Fan is a high-performance ventilation solution developed to provide effective air extraction through the roof in industrial and commercial buildings.\n\nWith axial fan technology, a durable body construction and an optimized blade design, it operates with energy efficiency and a low noise level. It is suitable for use in factories, warehouse areas, shopping centres, car parks, production facilities and industrial buildings, with various diameter and capacity options.",
    applications: ["Factories", "Warehouse areas", "Shopping centres", "Car parks", "Production facilities", "Industrial buildings"],
    specs: [
      { label: "Brand / Model", value: "ALBATROX R Series" },
      { label: "Fan Type", value: "Axial Roof-Type Fan" },
      { label: "Protection Class", value: "IP55 / IP66 (opt.)" },
      { label: "Body", value: "Electrostatically painted / galvanized steel" },
      { label: "Voltage / Frequency", value: "220–400V · 50/60 Hz" },
      { label: "Operating Temperature", value: "-20°C / +60°C" },
    ],
    tables: [{
      columns: ["Code No", "Diameter (mm)", "Pressure (Pa)", "Power (kW)", "Speed (RPM)"],
      rows: [
        ["R-300", "300", "1400", "0,18", "2.800"],
        ["R-400", "400", "1400", "0,25", "4.800"],
        ["R-500", "500", "1400", "0,37", "7.500"],
        ["R-630", "630", "1400", "0,75", "12.000"],
        ["R-800", "800", "1400", "1,10", "20.000"],
      ],
    }],
  },
};

/** Ürün İngilizce çevirileri (gemi) — slug → ProductTextEn. Çeviri ajanı doldurur. */
import type { ProductTextEn } from "../products.i18n";

const THREADS = "PG DIN 46320 · Metric EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228";

export const productsGemiEn: Record<string, ProductTextEn> = {
  "ip56-caretta-bigayt-armatur": {
    name: "IP-56 Caretta Brass & Aluminium Bulkhead Luminaire",
    summary:
      "An IP-56 protected bulkhead lighting luminaire with a brass/aluminium body, resistant to salt water and outdoor exposure, for marine and heavy industry use.",
    description:
      "The IP-56 Caretta Brass & Aluminium Bulkhead Luminaire is a special luminaire type developed for high-strength applications among industrial lighting solutions. Thanks to the MS-58 brass, nickel plating and aluminium combination in its body, it offers a long-life structure that is minimally affected by environmental factors. It provides high resistance to salt water, petroleum derivatives and chemical effects, so it is used safely in ships, shipyards, factories and heavy-industry areas.\n\nThe IP-56 protection class makes the product safe against heavy dust, water splashing and external factors; it is a durable lighting element for both indoor and outdoor areas. It operates efficiently between -40°C and +80°C and offers broad connection compatibility with various thread standards.",
    applications: ["Ship and shipyard applications", "Heavy industry facilities", "Marine and outdoor lighting", "Industrial lighting in harsh conditions"],
    specs: [
      { label: "Material", value: "Brass (MS58) / Aluminium (AL)" },
      { label: "Standard", value: "DIN 89267" },
      { label: "Sealing", value: "IP 56" },
      { label: "Heat Resistance", value: "-40°C / +80°C" },
      { label: "Voltage", value: "220 V" },
      { label: "Contact Rating", value: "16 A · 2 Phase + 1 Neutral" },
    ],
    tables: [{
      columns: ["Code No", "Material Type", "Cable Diameter Min (mm)", "Cable Diameter Max (mm)", "Bulb – Socket"],
      rows: [
        ["RAG.05.701", "Brass", "5,0", "11,0", "75 Watt – E27"],
        ["RAG.05.702", "Aluminium", "5,0", "11,0", "75 Watt – E27"],
      ],
    }],
  },
  "ip56-caretta-anahtar-vaviyen-komitator": {
    name: "IP-56 Caretta Brass Switch / Two-Way Switch / Commutator",
    summary:
      "An IP-56 protected switch / two-way switch / commutator group with an MS-58 brass body, protected against dust, water splashing and humidity, for marine and heavy-duty environments.",
    description:
      "The IP-56 Caretta Brass Switch / Two-Way Switch / Commutator is a high-strength switch group designed for use in harsh industrial conditions. The MS-58 brass and nickel-plated body provides both mechanical durability and long-lasting protection.\n\nThe IP-56 protection class makes the product resistant to dust, water splashing, humid environments and chemical effects; it operates safely between -40°C and +80°C. Thanks to PG, metric, NPT and GAS thread options, it integrates seamlessly into many industrial applications.",
    applications: ["Ship applications and shipyards", "Heavy-duty areas", "Industrial facilities", "Outdoor use"],
    specs: [
      { label: "Material", value: "MS-58 Brass & Nickel / Aluminium" },
      { label: "Sealing", value: "IP 56" },
      { label: "Thread Standards", value: THREADS },
      { label: "Heat Resistance", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Code No", "Type", "Cable Diameter Min (mm)", "Cable Diameter Max (mm)"],
      rows: [
        ["ADA.05.601", "Single Output", "7,0", "12,0"], ["ADA.05.602", "Single Output", "10,0", "14,0"],
        ["ADA.05.603", "Double Output", "7,0", "12,0"], ["ADA.05.604", "Double Output", "10,0", "14,0"],
        ["ADA.05.605", "Double Output", "7,0", "12,0"], ["ADA.05.606", "Double Output", "10,0", "14,0"],
      ],
    }],
  },
  "ip56-caretta-buat": {
    name: "IP-56 Caretta Brass Junction Box",
    summary:
      "An IP-56 protected junction box with an MS-58 brass body, resistant to humidity, salt water and impact, with 1–8 output options, for ships and marine environments.",
    description:
      "The IP-56 Caretta Brass Junction Box is a durable junction box solution designed to provide reliable connections in harsh industrial environments. The MS-58 brass and nickel-plated body offers long-term corrosion resistance and high durability against external factors.\n\nIt delivers superior performance under humidity, salt water, impact, chemicals and temperature changes; with its IP-56 structure it offers safe use against dust and strong water splashing. It is preferred in heavy industry, shipbuilding, marine environments, petrochemicals, power stations and port structures.",
    applications: ["Heavy industry", "Shipbuilding sectors", "Marine environments", "Petrochemical plants", "Power stations", "Port structures"],
    specs: [
      { label: "Material", value: "MS-58 Brass & Nickel Plated" },
      { label: "Sealing", value: "IP 56" },
      { label: "Thread Standards", value: THREADS },
      { label: "Heat Resistance", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Code No", "Output", "Cable Diameter Min (mm)", "Cable Diameter Max (mm)"],
      rows: [
        ["ADA.05.576 / 576 L", "1 Output", "7", "12"], ["ADA.05.577 / 577 L", "2 Outputs", "7", "12"],
        ["ADA.05.585 / 585 L", "2 Outputs", "7", "12"], ["ADA.05.578 / 578 L", "2 Outputs", "7", "12"],
        ["ADA.05.579 / 579 L", "3 Outputs", "7", "12"], ["ADA.05.580 / 580 L", "4 Outputs", "7", "12"],
        ["ADA.05.581", "5 Outputs", "8", "15"], ["ADA.05.582", "6 Outputs", "8", "15"],
        ["ADA.05.583", "7 Outputs", "8", "15"], ["ADA.05.584", "8 Outputs", "8", "15"],
      ],
    }],
  },
  "ip56-caretta-priz": {
    name: "IP-56 Caretta Brass Socket",
    summary:
      "A durable industrial socket with an MS-58 brass body, IP-56 protected against dust, water and oil, for ships and heavy-duty environments.",
    description:
      "The IP-56 Caretta Brass Socket is a durable industrial socket solution designed to provide reliable power connections in harsh environmental conditions. The MS-58 brass and nickel-plated body provides high mechanical strength, long life and corrosion resistance. With its reinforced design and high sealing standard, it offers maximum protection against dust, water, oil and environmental factors.\n\nThe connection sections comply with international thread standards; it integrates with different cable glands in PG, metric, NPT and GAS standards. It delivers stable performance both indoors and outdoors between -40°C and +80°C.",
    applications: ["Ship, shipyard and marine applications", "Industrial facilities", "Heavy-duty environments", "Power connections in harsh conditions"],
    specs: [
      { label: "Material", value: "Brass / Metal Body (MS-58)" },
      { label: "Sealing", value: "IP 56" },
      { label: "Thread Standards", value: THREADS },
      { label: "Heat Resistance", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Code No", "Type", "Cable Diameter Min (mm)", "Cable Diameter Max (mm)"],
      rows: [
        ["ADA.05.653", "1 Output", "7", "12"], ["ADA.05.654", "1 Output", "10", "14"],
        ["ADA.05.655", "1 Output", "7", "12"], ["ADA.05.656", "1 Output", "10", "14"],
        ["ADA.05.651", "2 Outputs", "7", "12"], ["ADA.05.652 L", "2 Outputs", "10", "14"],
      ],
    }],
  },
  "emc-ip68-pirinc-kablo-rakor-nikel": {
    name: "EMC IP-68 Super Sealed Brass Cable Gland Nickel",
    summary:
      "A marine-certified nickel-plated brass cable gland with full IP-68 sealing that provides EMC protection by making full-surface contact with the cable shield.",
    description:
      "The EMC IP-68 Super Sealed Brass Cable Gland Nickel is a professional cable gland solution that provides superior protection against electromagnetic interference (EMC) and full sealing at IP-68 level. The brass body and nickel plating provide high mechanical strength, long life and corrosion resistance in heavy industrial environments.\n\nThe EMC structure makes full-surface contact with the cable's shielding braid, preventing electromagnetic interference. The IP-68 sealing level offers maximum resistance against dust, water, humidity and external effects. It is used safely in marine and port applications, automation, signal/communication cables and robotic systems.",
    applications: ["Marine and port applications", "Electrical and automation panels", "Telecom equipment", "Machine automation and sensor boxes", "Outdoor junction boxes"],
    specs: [
      { label: "IP Protection", value: "IP-68" },
      { label: "Certification", value: "DNV-GL & UL" },
      { label: "Thread Standards", value: THREADS },
      { label: "Material", value: "MS-58 Brass / Nickel" },
      { label: "Heat Resistance", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Size", "Code No", "Cable Diameter (mm)", "Mounting Diameter (mm)", "Thread Length (mm)"],
      rows: [
        ["PG-7", "ADA.RNM.05.151", "3-7", "12,5", "7,0"], ["PG-9", "ADA.RNM.05.152", "6-9", "15,5", "7,0"],
        ["PG-11", "ADA.RNM.05.153", "7-10", "19,0", "8,0"], ["PG-13,5", "ADA.RNM.05.154", "8-11", "20,5", "8,0"],
        ["PG-16", "ADA.RNM.05.155", "10-14", "22,5", "9,0"], ["PG-21", "ADA.RNM.05.156", "14-19", "28,5", "9,0"],
        ["PQ-25", "ADA.RNM.05.157", "18-24", "32,0", "10,0"], ["PG-29", "ADA.RNM.05.158", "23-28", "37,5", "10,0"],
        ["PG-36", "ADA.RNM.05.159", "28-34", "47,0", "12,0"], ["PG-42", "ADA.RNM.05.160", "35-41", "55,0", "14,0"],
        ["PG-48", "ADA.RNM.05.161", "38-44", "60,0", "14,0"], ["PØ-55", "ADA.RNM.05.162", "43-48", "65,0", "14,0"],
        ["PØ-60", "ADA.RNM.05.163", "47-54", "70,0", "18,0"], ["PØ-70", "ADA.RNM.05.164", "55-63", "80,0", "20,0"],
        ["PØ-80", "ADA.RNM.05.165", "64-72", "90,0", "20,0"], ["PØ-90", "ADA.RNM.05.166", "74-82", "100,0", "20,0"],
        ["PØ-100", "ADA.RNM.05.167", "85-91", "110,0", "21,0"], ["PØ-125", "ADA.RNM.05.168", "92-109", "135,0", "22,0"],
        ["PØ-150", "ADA.RNM.05.170", "130-150", "170,0", "30,0"],
      ],
    }],
  },
  "ip55-kelepceli-pirinc-kablo-rakor": {
    name: "IP-55 Clamped Brass Cable Gland",
    summary:
      "An IP-55 protected brass cable gland whose clamped clamping structure grips the cable over a wide surface and does not loosen against vibration and pulling.",
    description:
      "The IP-55 Clamped Brass Cable Gland is a durable metal gland designed for firm and safe fixing of cables in electrical panels, machine connection points and industrial systems. Its brass body, strong clamped retention mechanism and IP-55 protection protect the cable from mechanical loads and ensure safe operation against splashing water.\n\nThe clamped clamping structure grips the cable over a wide surface, preventing loosening in environments with pulling, vibration and moving loads. The brass body offers much higher mechanical strength, chemical and impact resistance than plastic glands.",
    applications: ["Industrial machine manufacturing", "Motor and pump connections", "Electrical and automation panels", "Oil, chemical and process plants", "Areas operating under vibration and high load", "Ship and marine electrical systems"],
    specs: [
      { label: "Protection Class", value: "IP-55" },
      { label: "Material", value: "MS-58 Brass + Nickel + Stainless" },
      { label: "Thread Standards", value: THREADS },
      { label: "Heat Resistance", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Size", "Code No", "Cable Diameter (mm)", "Mounting Diameter (mm)", "Thread Length (mm)"],
      rows: [
        ["PG-7", "ADA.RKM.05.176", "3-7", "12,5", "7,0"], ["PG-9", "ADA.RKM.05.177", "6-9", "15,5", "7,0"],
        ["PG-11", "ADA.RKM.05.178", "7-10", "19,0", "8,0"], ["PG-13,5", "ADA.RKM.05.179", "8-11", "20,5", "8,0"],
        ["PG-16", "ADA.RKM.05.180", "10-14", "22,5", "9,0"], ["PG-21", "ADA.RKM.05.181", "14-19", "28,5", "9,0"],
        ["PQ-25", "ADA.RKM.05.182", "18-24", "32,0", "10,0"], ["PG-29", "ADA.RKM.05.183", "23-28", "37,5", "10,0"],
        ["PG-36", "ADA.RKM.05.184", "28-34", "47,0", "12,0"], ["PG-42", "ADA.RKM.05.185", "35-41", "55,0", "14,0"],
        ["PG-48", "ADA.RKM.05.186", "38-44", "60,0", "14,0"], ["PØ-55", "ADA.RKM.05.187", "43-48", "65,0", "14,0"],
        ["PØ-60", "ADA.RKM.05.188", "47-54", "70,0", "18,0"], ["PØ-70", "ADA.RKM.05.189", "55-63", "80,0", "20,0"],
        ["PØ-80", "ADA.RKM.05.190", "64-72", "90,0", "20,0"], ["PØ-90", "ADA.RKM.05.191", "74-82", "100,0", "20,0"],
        ["PØ-100", "ADA.RKM.05.192", "85-91", "110,0", "21,0"], ["PØ-125", "ADA.RKM.05.193", "92-109", "135,0", "22,0"],
        ["PØ-150", "ADA.RKM.05.195", "130-150", "170,0", "30,0"],
      ],
    }],
  },
  "ip55-normal-pirinc-kablo-rakor": {
    name: "IP-55 Standard Brass Cable Gland",
    summary:
      "An IP-55 protected brass cable gland with a standard clamping mechanism and high mechanical strength, for indoor and light outdoor applications.",
    description:
      "The IP-55 Standard Brass Cable Gland is a metal gland designed for safe cable fixing in electrical panels, machine connection points and industrial cabling routes. The brass body offers high mechanical strength; the IP-55 protection class provides limited protection against dust and resistance to water splashing from all directions.\n\nIt delivers long-lasting performance in both indoor and light outdoor applications. It has a standard clamping mechanism that provides a stable connection in applications with vibration and intensive cable movement.",
    applications: ["Electrical and automation panels", "Machine bodies and chassis", "CNC, motor and pump connections", "Oil, chemical and process plants", "Light outdoor and splash-risk industrial lines", "Ship and marine electrical systems"],
    specs: [
      { label: "Protection Class", value: "IP-55" },
      { label: "Material", value: "MS-58 Brass & Nickel & Stainless" },
      { label: "Thread Standards", value: THREADS },
      { label: "Heat Resistance", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Code No", "Cable Diameter (mm)", "Mounting Diameter (mm)", "Thread Length (mm)"],
      rows: [
        ["ADA.RNM.05.151", "3-7", "12,5", "7,0"], ["ADA.RNM.05.152", "6-9", "15,5", "7,0"],
        ["ADA.RNM.05.153", "7-10", "19,0", "8,0"], ["ADA.RNM.05.154", "8-11", "20,5", "8,0"],
        ["ADA.RNM.05.155", "10-14", "22,5", "9,0"], ["ADA.RNM.05.156", "14-19", "28,5", "9,0"],
        ["ADA.RNM.05.157", "18-24", "32,0", "10,0"], ["ADA.RNM.05.158", "23-28", "37,5", "10,0"],
        ["ADA.RNM.05.159", "28-34", "47,0", "12,0"], ["ADA.RNM.05.160", "35-41", "55,0", "14,0"],
        ["ADA.RNM.05.161", "38-44", "60,0", "14,0"], ["ADA.RNM.05.162", "43-48", "65,0", "14,0"],
        ["ADA.RNM.05.163", "47-54", "70,0", "18,0"], ["ADA.RNM.05.164", "55-63", "80,0", "20,0"],
        ["ADA.RNM.05.165", "64-72", "90,0", "20,0"], ["ADA.RNM.05.166", "74-82", "100,0", "20,0"],
        ["ADA.RNM.05.167", "85-91", "110,0", "21,0"], ["ADA.RNM.05.168", "92-109", "135,0", "22,0"],
        ["ADA.RNM.05.170", "130-150", "170,0", "30,0"],
      ],
    }],
  },
  "topraklamali-pirinc-kablo-rakor": {
    name: "Earthing Brass Cable Gland (With/Without Gasket)",
    summary:
      "A nickel-plated brass cable gland with low-resistance earthing and safe cable fixing in metal panels; available with or without gasket.",
    description:
      "The Earthing Brass Cable Gland (With – Without Gasket) is a high-performance system designed for safe cable fixing and conductivity in metal-bodied panels, industrial machine connections and installations requiring earthing. With its MS-58 brass body, nickel plating and superior conductivity, it offers both mechanical strength and low-resistance earthing.\n\nThe gasketed version provides maximum insulation in outdoor and high-humidity areas, while the gasketless model offers fast assembly and an economic advantage for indoor use. Its earthing-function design increases electrical continuity in metal panels.",
    applications: ["Metal electrical panels", "Machine and automation cabinets", "Industrial production lines", "Chemical, oil, process plants", "Field boxes where earthing is mandatory", "Ship and marine electrical systems"],
    specs: [
      { label: "Material", value: "MS-58 Brass body · Nickel plated" },
      { label: "Thread Standards", value: THREADS },
      { label: "Standard", value: "DIN 89280 · VG 88812 · VG 88773" },
      { label: "Heat Resistance", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Nominal Size", "Code No", "C Standard Thread", "D Thread Length", "Cable Diameter Max (A)", "Cable Diameter Max (B)", "Ø Diameter Max"],
      rows: [
        ["12", "ADA.EDY.05.012", "M12x1,5", "7", "Ø6", "Ø9", "Ø20"],
        ["16", "ADA.EDY.05.016", "M16x1,5", "9", "Ø8", "Ø12", "Ø22"],
        ["20", "ADA.EDY.05.020", "M20x1,5", "13,5", "Ø11,5", "Ø13,5", "Ø26,5"],
        ["25", "ADA.EDY.05.025", "M25x1,5", "16", "Ø13", "Ø15", "Ø28"],
        ["28", "ADA.EDY.05.028", "M28x1,5", "21", "Ø14", "Ø20", "Ø33"],
        ["32", "ADA.EDY.05.032", "M32x1,5", "21", "Ø18", "Ø20", "Ø35"],
        ["40", "ADA.EDY.05.040", "M40x1,5", "36", "Ø25,5", "Ø31,5", "Ø51"],
        ["50", "ADA.EDY.05.050", "M50x1,5", "42", "Ø31,5", "Ø41", "Ø62"],
        ["63", "ADA.EDY.05.063", "M63x1,5", "48", "Ø35", "Ø44", "Ø71"],
        ["75", "ADA.EDY.05.075", "M75x1,5", "60", "Ø41", "Ø52", "Ø78"],
      ],
    }],
  },
  "pirinc-kortapa": {
    name: "Brass Blanking Plug",
    summary:
      "An MS-58 brass blanking element that safely seals unused cable entries; resistant to corrosion, vibration and temperature changes.",
    description:
      "The Brass Blanking Plug is a durable metal sealing element manufactured to provide safe blanking in electrical panels, machine bodies, junction boxes and unused cable entries. The MS-58 brass and nickel content offers high mechanical strength and reliable performance in indoor/outdoor conditions.\n\nIt is resistant to corrosion, vibration, impact and temperature changes; it offers a long-life solution in industrial facilities, power distribution systems and heavy operating conditions. It is a much more robust solution than plastic blanking plugs and complies with industrial standards.",
    applications: ["Power and automation facilities", "Production lines and CNC machines", "Field lighting boxes", "Power distribution systems", "Ship and marine electrical systems"],
    specs: [
      { label: "Material", value: "MS-58 Brass & Nickel" },
      { label: "Thread Standards", value: THREADS },
      { label: "Heat Resistance", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Size", "Code No", "Mounting Diameter (mm)", "Packaging (Pcs)"],
      rows: [
        ["PG-7", "ADA.RTM.06.226", "12,5", "50"], ["PG-9", "ADA.RTM.06.227", "15,5", "50"],
        ["PG-11", "ADA.RTM.06.228", "18,5", "50"], ["PG-13,5", "ADA.RTM.06.229", "20,5", "50"],
        ["PG-16", "ADA.RTM.06.230", "22,5", "50"], ["PG-21", "ADA.RTM.06.231", "28,5", "50"],
        ["PØ-25", "ADA.RTM.06.232", "32,0", "50"], ["PG-29", "ADA.RTM.06.233", "37,5", "20"],
        ["PG-36", "ADA.RTM.06.234", "47,0", "20"], ["PG-42", "ADA.RTM.06.235", "55,0", "20"],
        ["PG-48", "ADA.RTM.06.236", "60,0", "20"], ["PØ-55", "ADA.RTM.06.237", "65,0", "20"],
        ["M10x1,5", "ADA.RTM.06.010", "10,0", "50"], ["M12x1,5", "ADA.RTM.06.012", "12,0", "50"],
        ["M16x1,5", "ADA.RTM.06.016", "16,0", "50"],
        ['1/4″ NPT', "ADA.RTM.06.111", "—", "50"], ['3/8″ NPT', "ADA.RTM.06.112", "—", "50"],
        ['1/2″ NPT', "ADA.RTM.06.116", "—", "50"],
      ],
    }],
  },
};

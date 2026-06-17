/** Ürün İngilizce çevirileri (emt) — slug → ProductTextEn. Çeviri ajanı doldurur. */
import type { ProductTextEn } from "../products.i18n";

export const productsEmtEn: Record<string, ProductTextEn> = {
  "emt-dissiz-galvanizli-celik-boru": {
    name: "EMT Threadless Galvanized Steel Conduit",
    summary:
      "EMT Threadless Galvanized Steel Conduits are professional conductor conduit solutions designed to ensure safe, orderly and long-lasting cable runs in electrical installations.",
    description:
      "EMT Threadless Galvanized Steel Conduits are professional conductor conduit solutions designed to ensure safe, orderly and long-lasting cable runs in electrical installations. The high-quality steel construction used in production gives the conduits high mechanical strength, while the pre-galvanized coating provides effective protection against corrosion in both indoor and outdoor environments.\n\nThanks to their threadless structure, EMT conduits offer ease of installation, enable fast on-site application and save time in installation work. Their structure complies with the UL 797 and ANSI C80.3 standards, demonstrating that the product meets international quality requirements in terms of safety, durability and compatibility.\n\nDelivering trouble-free performance across a wide range of applications such as electrical panels, commercial buildings, industrial facilities and residential projects, EMT Threadless Galvanized Steel Conduits effectively protect cables against physical impacts, environmental conditions and external factors.",
    applications: ["Commercial and industrial electrical installations", "Residential projects", "Panel, riser, shaft and cable management applications", "Indoor and outdoor cable protection systems"],
    specs: [
      { label: "Raw Material", value: "Pre-galvanized coated steel" },
      { label: "Standard", value: "UL 797 · ANSI C80.3" },
      { label: "Size Range", value: '1/2″ – 4″' },
      { label: "Standard Length", value: "3.05 m" },
      { label: "Feature", value: "Threadless, bendable, impact- and crush-resistant" },
    ],
    tables: [{
      columns: ["Size (inch)", "Code No", "Inner Diameter ØA (mm)", "Outer Diameter ØB (mm)", "Wall Thickness (mm)", "Length (m)", "Weight (Kg/Piece)"],
      rows: [
        ['1/2″', "ADA.EMT.050P", "15,80", "17,9", "1,07", "3,05", "1,3"],
        ['3/4″', "ADA.EMT.075P", "20,90", "23,4", "1,24", "3,05", "1,9"],
        ['1″', "ADA.EMT.100P", "26,60", "29,5", "1,45", "3,05", "2,9"],
        ['1-1/4″', "ADA.EMT.125P", "35,10", "38,3", "1,65", "3,05", "4,1"],
        ['1-1/2″', "ADA.EMT.150P", "40,90", "44,2", "1,65", "3,05", "4,8"],
        ['2″', "ADA.EMT.200P", "51,90", "55,8", "1,65", "3,05", "6,1"],
        ['2-1/2″', "ADA.EMT.250P", "69,40", "73,0", "1,83", "3,05", "8,9"],
        ['3″', "ADA.EMT.300P", "85,20", "88,9", "1,83", "3,05", "11,3"],
        ['4″', "ADA.EMT.400P", "110,10", "114,3", "2,11", "3,05", "16,2"],
      ],
    }],
  },
  "imc-rsc-disli-galvanizli-boru": {
    name: "IMC & RSC Threaded Galvanized Conduit",
    summary:
      "RSC Heavy-Duty Steel Conduits are high-strength conduit systems manufactured from hot-dip galvanized and pre-galvanized steel.",
    description:
      "RSC Heavy-Duty Steel Conduits are high-strength conduit systems manufactured from hot-dip galvanized and pre-galvanized steel. Their inner surface is smooth and offers the flexibility suitable for pulling and bending applications. Thanks to their heavy-duty construction, they provide long-lasting performance against impact, pressure and corrosion.\n\nThey are widely used for cable runs requiring high safety in chemical plants, iron and steel factories, petroleum refineries, military bases and heavy industrial facilities.",
    applications: ["Chemical plants", "Iron and steel factories", "Petroleum refineries", "Military bases", "Heavy industrial electrical installations"],
    specs: [
      { label: "Raw Material", value: "Hot-dip galvanized / Pre-galvanized steel" },
      { label: "Construction", value: "Heavy-duty threaded, smooth inner surface" },
      { label: "Feature", value: "Bendable, high corrosion resistance" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "Nominal Diameter (mm)", "Wall Thickness (mm)", "Weight (m/kg)", "Length (cm)"],
      rows: [
        ["ADA.RSC-301", '1/2″', "16,02 x 21,30", "2,64", "1,10", "3029"],
        ["ADA.RSC-302", '3/4″', "21,26 x 26,70", "2,72", "1,40", "3029"],
        ["ADA.RSC-303", '1″', "27,00 x 33,40", "3,20", "2,20", "3029"],
        ["ADA.RSC-304", '1 1/4″', "35,44 x 42,20", "3,38", "3,10", "3029"],
        ["ADA.RSC-305", '1 1/2″', "41,28 x 48,30", "3,51", "3,60", "3029"],
        ["ADA.RSC-306", '2″', "52,58 x 60,30", "3,71", "4,90", "3029"],
        ["ADA.RSC-307", '2 1/2″', "63,20 x 73,00", "4,90", "7,60", "3029"],
        ["ADA.RSC-308", '3″', "78,48 x 88,90", "5,21", "9,80", "3029"],
        ["ADA.RSC-309", '4″', "102,86 x 114,30", "5,72", "14,10", "3029"],
        ["ADA.RSC-310", '5″', "128,86 x 141,30", "6,22", "19,00", "3029"],
        ["ADA.RSC-311", '6″', "154,78 x 168,30", "6,76", "24,90", "3029"],
      ],
    }],
  },
  "emt-90-dissiz-dirsekler-galvanizli-celik": {
    name: "EMT 90° Threadless Elbows – Galvanized Steel",
    summary:
      "The EMT 90° Elbow is a strong and reliable connection element used to provide a 90° turn at points where the cable route needs to be redirected in electrical installations.",
    description:
      "The EMT 90° Elbow is a strong and reliable connection element used to provide a 90° turn at points where the cable route needs to be redirected in electrical installations. Manufactured from high-quality galvanized-coated steel, the elbows offer long-term durability against corrosion in both indoor and outdoor applications.\n\nThanks to their fully compatible structure with EMT conduit systems, they are easy to install and reliably ensure installation continuity without the need for any additional processing. The product is manufactured in compliance with international standards such as UL 797, ANSI C80.3 and WW-C-563.\n\nProviding a durable solution when the cable direction needs to be turned 90 degrees within the installation, the EMT 90° Elbow forms an orderly line structure without interrupting cable protection.",
    applications: ["Commercial and industrial electrical installations", "Residential projects", "Shaft, riser and in-wall applications requiring cable redirection", "Safe turning points in outdoor electrical installations"],
    specs: [
      { label: "Raw Material", value: "Galvanized-coated high-strength steel" },
      { label: "Angle", value: "90°" },
      { label: "Standard", value: "UL 797 · ANSI C80.3 · WW-C-563 · CSA C22.2 No.83.1" },
      { label: "Size Range", value: '1/2″ – 4″' },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "Dimension A (inch)", "Dimension B (inch)", "Dimension C (inch)", "Box Quantity"],
      rows: [
        ["ADA.EMT.EL.201", '1/2″', "4.000", "6.875", "2.875", "50"],
        ["ADA.EMT.EL.202", '3/4″', "4.500", "7.437", "2.937", "50"],
        ["ADA.EMT.EL.203", '1″', "5.750", "8.750", "3.000", "25"],
        ["ADA.EMT.EL.204", '1-1/4″', "7.250", "10.562", "3.312", "20"],
        ["ADA.EMT.EL.205", '1-1/2″', "8.250", "11.937", "3.625", "15"],
        ["ADA.EMT.EL.206", '2″', "9.500", "13.750", "4.250", "10"],
        ["ADA.EMT.EL.207", '2-1/2″', "10.500", "15.750", "5.250", "–"],
        ["ADA.EMT.EL.208", '3″', "13.000", "19.125", "6.125", "–"],
        ["ADA.EMT.EL.209", '3-1/2″', "15.000", "21.750", "6.750", "–"],
        ["ADA.EMT.EL.210", '4″', "16.000", "23.125", "7.125", "–"],
      ],
    }],
  },
  "imc-90-disli-dirsekler-galvanizli-celik": {
    name: "IMC 90° Threaded Elbows – Galvanized Steel",
    summary:
      "The IMC 90° Elbow is a durable connection element used to change the direction of the line in IMC conduit installations in a proper, safe and standard-compliant manner.",
    description:
      "The IMC 90° Elbow is a durable connection element used to change the direction of the line in IMC conduit installations in a proper, safe and standard-compliant manner. Thanks to its pre-galvanized coated structure, it offers high resistance to corrosion and provides long-lasting use. The product also holds GOST-R, EAC and CE certificates.\n\nThese elbows, which also have UL-certified and hot-dip galvanized coated alternatives, provide a reliable solution especially in industrial facilities, outdoor applications and environments requiring corrosion resistance. They are manufactured with special bending radius values so that 90° turns can be made properly and to size.",
    applications: ["At the 90° turning points of IMC conduits", "Industrial facilities", "Outdoor electrical lines", "Professional electrical and mechanical installations"],
    specs: [
      { label: "Raw Material", value: "Pre-galvanized steel (hot-dip / UL alternative available)" },
      { label: "Angle", value: "90°" },
      { label: "Certificates", value: "GOST-R · EAC · CE" },
      { label: "Feature", value: "Manufactured in compliance with standard bending radii" },
    ],
    tables: [{
      columns: ["Code No", "Manufacturer Code", "Thread Size (inch)", "Package Quantity (Pieces)", "Bending Radius (r – mm)"],
      rows: [
        ["ADA.MI-541", "8320", '1/2″', "102", "100"],
        ["ADA.MI-542", "8321", '3/4″', "114", "50"],
        ["ADA.MI-543", "8322", '1″', "146", "40"],
        ["ADA.MI-544", "8323", '1 1/4″', "184", "30"],
        ["ADA.MI-545", "8324", '1 1/2″', "210", "20"],
        ["ADA.MI-546", "8325", '2″', "241", "8"],
        ["ADA.MI-547.H", "8326", '2 1/2″', "266", "4"],
        ["ADA.MI-548.H", "8327", '3″', "330", "2"],
        ["ADA.MI-549.H", "8328", '4″', "406", "1"],
      ],
    }],
  },
  "emt-imc-90-sirttan-kapakli-vidali-disli-dirsek-galvanizli-celik": {
    name: "EMT/IMC 90° Back-Cover Set-Screw/Threaded Elbow – Galvanized Steel",
    summary:
      "The Back-Cover 90° Set-Screw Type EMT Conduit Elbow is a professional connection element that allows angled turns to be made safely and neatly in EMT conduit installations.",
    description:
      "The Back-Cover 90° Set-Screw Type EMT Conduit Elbow is a professional connection element that allows angled turns to be made safely and neatly in EMT conduit installations. Thanks to its zamak body, it offers durability against corrosion and provides a long-lasting solution in electrical installations requiring heavy use.\n\nThe cover structure located on the upper part provides easy access during cable installation and maintenance processes. The set-screw and threaded connection structure allows the conduits to be firmly fixed. It is manufactured in compliance with the UL 514B, ANSI C80.1, WW-C-563 and C22.2 No. 18.3-12 standards.",
    applications: ["Angled turning points in EMT conduits", "Areas where the cable route changes", "Cable maintenance and routing operations", "Commercial and industrial installations"],
    specs: [
      { label: "Raw Material", value: "High-strength zamak alloy" },
      { label: "Angle", value: "90° back-cover" },
      { label: "Connection", value: "Set-screw and threaded" },
      { label: "Standard", value: "UL 514B · ANSI C80.1 · WW-C-563 · CSA C22.2 No. 18.3-12" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "A (inch)", "B (inch)", "Weight (Kg)"],
      rows: [
        ["ADA.EMT.SPE.050", '1/2″', "1.31", "1.10", "24"],
        ["ADA.EMT.SPE.075", '3/4″', "1.60", "1.24", "19"],
        ["ADA.EMT.SPE.100", '1″', "1.94", "1.59", "16"],
      ],
    }],
  },
  "emt-vidali-tip-ustten-kapakli-90-kose-dirsek": {
    name: "EMT Set-Screw Type Top-Cover 90° Corner Elbow",
    summary:
      "The EMT Set-Screw Type Top-Cover 90° Corner Elbow is a durable connection element designed to allow corner turns to be made safely and neatly in EMT conduit systems.",
    description:
      "The EMT Set-Screw Type Top-Cover 90° Corner Elbow is a durable connection element designed to allow corner turns to be made safely and neatly in EMT conduit systems. Manufactured from zamak material, it provides high corrosion resistance and offers long-lasting use. Its top-cover structure facilitates cable placement and maintenance operations during installation, while its set-screw connection system provides a tight and reliable assembly.\n\nManufactured in compliance with UL standards, these elbows provide high safety, durability and ease of installation in electrical installations.",
    applications: ["At the 90° corner turns of EMT conduits", "At box, panel and line points requiring direction change", "Easy access during cable laying and maintenance operations"],
    specs: [
      { label: "Raw Material", value: "Zamak alloy" },
      { label: "Design", value: "Top-cover, 90°" },
      { label: "Connection", value: "Set-screw" },
      { label: "Standard", value: "UL compliant" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "A (inch)", "B (inch)", "Packaging (Pieces)", "Weight (Kg)"],
      rows: [
        ["ADA.EMT.ESZ.050", '1/2″', "2.295", "0.933", "100", "9,9"],
        ["ADA.EMT.ESZ.075", '3/4″', "2.610", "1.122", "50", "9,0"],
        ["ADA.EMT.ESZ.100", '1″', "–", "–", "50", "10,4"],
      ],
    }],
  },
  "emt-vidali-tip-muf-celik": {
    name: "EMT Set-Screw Type Coupling – Steel",
    summary:
      "The EMT Set-Screw Type Coupling is a durable connection element used to join EMT conduit lines safely and firmly.",
    description:
      "The EMT Set-Screw Type Coupling is a durable connection element used to join EMT conduit lines safely and firmly. Its body, manufactured from galvanized-coated steel, offers high resistance to corrosion, providing long-lasting use in outdoor and industrial conditions.\n\nIts set-screw design makes it possible to join conduits quickly and obtain a tight grip. It is manufactured in compliance with the UL 514B and C22.2 No.18.3-12 standards.",
    applications: ["Joining EMT conduits at both ends", "Uninterrupted conduit continuity in installation lines", "Commercial and industrial electrical installations", "Indoor and outdoor applications"],
    specs: [
      { label: "Raw Material", value: "Galvanized-coated steel" },
      { label: "Connection", value: "Set-screw" },
      { label: "Standard", value: "UL 514B · CSA C22.2 No.18.3-12" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "A (inch)", "B (inch)", "Package Quantity", "Weight (g)"],
      rows: [
        ["ADA.EMT.SCP.111S", '1/2″', "1.614", "0.722", "50", "35"],
        ["ADA.EMT.SCP.112S", '3/4″', "1.811", "0.961", "25", "25"],
        ["ADA.EMT.SCP.113S", '1″', "2.126", "1.185", "10", "28"],
        ["ADA.EMT.SCP.114S", '1-1/4″', "2.874", "1.541", "10", "8"],
        ["ADA.EMT.SCP.115S", '1-1/2″', "3.071", "1.785", "10", "15"],
        ["ADA.EMT.SCP.116S", '2″', "3.189", "2.217", "5", "11"],
        ["ADA.EMT.SCP.117S", '2-1/2″', "3.937", "2.917", "–", "9"],
        ["ADA.EMT.SCP.118S", '3″', "4.331", "3.550", "–", "12"],
        ["ADA.EMT.SCP.119S", '4″', "4.724", "4.550", "–", "10"],
      ],
    }],
  },
  "emt-sikmali-tip-muf-celik": {
    name: "EMT Compression Type Coupling – Steel",
    summary:
      "The Compression Type EMT Conduit Coupling is a professional connection element used to join EMT conduits safely and durably, especially in outdoor conditions.",
    description:
      "The Compression Type EMT Conduit Coupling is a professional connection element used to join EMT conduits safely and durably, especially in outdoor conditions. Thanks to its structure made of high-quality steel and reinforced against corrosion with galvanized coating, it offers long-lasting performance.\n\nIts compression design facilitates the installation process by allowing conduits to be joined quickly, firmly and tightly. It is manufactured in compliance with the UL 514B and C22.2 No.18.3-12 standards.",
    applications: ["Joining EMT conduits outdoors", "Industrial and commercial installations", "Outdoor field cable lines", "Applications requiring line continuity"],
    specs: [
      { label: "Raw Material", value: "Galvanized-coated steel" },
      { label: "Connection", value: "Compression" },
      { label: "Environment", value: "Outdoor (exterior) environment" },
      { label: "Standard", value: "UL 514B · CSA C22.2 No.18.3-12" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "Body Length A (inch)", "Mounting Diameter ØB (inch)", "Weight (g)"],
      rows: [
        ["ADA.EMT.CCP.131S", '1/2″', "1.890", "1.125", "32"],
        ["ADA.EMT.CCP.132S", '3/4″', "2.052", "1.375", "40"],
        ["ADA.EMT.CCP.133S", '1″', "2.219", "1.688", "31"],
        ["ADA.EMT.CCP.134S", '1-1/4″', "2.558", "2.063", "15"],
        ["ADA.EMT.CCP.135S", '1-1/2″', "2.587", "2.250", "15"],
        ["ADA.EMT.CCP.136S", '2″', "2.746", "2.750", "18"],
        ["ADA.EMT.CCP.137S", '2-1/2″', "4.207", "3.625", "14"],
        ["ADA.EMT.CCP.138S", '3″', "4.500", "4.250", "19"],
        ["ADA.EMT.CCP.139S", '4″', "5.460", "5.188", "15"],
      ],
    }],
  },
  "emt-vidali-tip-rakor-celik": {
    name: "EMT Set-Screw Type Connector – Steel",
    summary:
      "The EMT Set-Screw Type Steel Connector is a durable connection element used for the safe assembly of EMT conduits to panels, junction boxes and similar equipment.",
    description:
      "The EMT Set-Screw Type Steel Connector is a durable connection element used for the safe assembly of EMT conduits to panels, junction boxes and similar equipment. Thanks to its galvanized-coated steel body, it shows high resistance to corrosion and provides long-lasting use in outdoor and industrial conditions.\n\nIts set-screw structure creates a fast and firm connection during installation. It is manufactured in compliance with the UL 514B and C22.2 No.18.3-12 standards.",
    applications: ["Assembly of EMT conduits to panel entries", "Connection to junction boxes, boxes and enclosures", "Commercial and industrial cable management lines", "Indoor and outdoor applications"],
    specs: [
      { label: "Raw Material", value: "Galvanized-coated high-strength steel" },
      { label: "Connection", value: "Set-screw" },
      { label: "Standard", value: "UL 514B · CSA C22.2 No.18.3-12" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "A (inch)", "B (inch)", "C (inch)", "Package Quantity"],
      rows: [
        ["ADA.EMT.SCN.101S", '1/2″', "1.314", "0.407", "0.848", "50"],
        ["ADA.EMT.SCN.102S", '3/4″', "1.468", "0.417", "1.057", "25"],
        ["ADA.EMT.SCN.103S", '1″', "1.685", "0.492", "1.338", "10"],
        ["ADA.EMT.SCN.104S", '1-1/4″', "2.106", "0.574", "1.688", "10"],
        ["ADA.EMT.SCN.105S", '1-1/2″', "2.283", "0.633", "1.929", "10"],
        ["ADA.EMT.SCN.106S", '2″', "2.598", "0.720", "2.381", "5"],
        ["ADA.EMT.SCN.107S", '2-1/2″', "3.299", "0.720", "3.161", "–"],
        ["ADA.EMT.SCN.108S", '3″', "3.779", "0.889", "3.787", "–"],
        ["ADA.EMT.SCN.109S", '3-1/2″', "3.921", "0.889", "4.283", "–"],
        ["ADA.EMT.SCN.110S", '4″', "4.039", "0.889", "4.803", "–"],
      ],
    }],
  },
  "emt-sikmali-tip-rakor-celik": {
    name: "EMT Compression Type Connector – Steel",
    summary:
      "The EMT Compression Type Connector is a durable connection element designed to join EMT conduits safely and firmly at panel and junction box entries in outdoor environments.",
    description:
      "The EMT Compression Type Connector is a durable connection element designed to join EMT conduits safely and firmly at panel and junction box entries in outdoor environments. The connector, manufactured from zamak material, offers a high level of corrosion resistance against outdoor conditions, providing long-lasting use.\n\nThanks to its compression structure, a fast, practical and reliable connection is obtained during installation. It is manufactured in compliance with UL standards.",
    applications: ["At panel and junction box entries", "In outdoor electrical installations", "Fixing EMT conduit in industrial applications"],
    specs: [
      { label: "Raw Material", value: "Zamak alloy" },
      { label: "Connection", value: "Compression" },
      { label: "Standard", value: "UL compliant" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)"],
      rows: [
        ["ADA.EMT.ZCN.121Z", '1/2″'], ["ADA.EMT.ZCN.122Z", '3/4″'],
        ["ADA.EMT.ZCN.123Z", '1″'], ["ADA.EMT.ZCN.124Z", '1-1/4″'],
        ["ADA.EMT.ZCN.125Z", '1-1/2″'], ["ADA.EMT.ZCN.126Z", '2″'],
        ["ADA.EMT.ZCN.127Z", '2-1/2″'], ["ADA.EMT.ZCN.128Z", '3″'],
        ["ADA.EMT.ZCN.129Z", '4″'],
      ],
    }],
  },
  "emt-vidali-offset-rakorlar-zamak": {
    name: "EMT Set-Screw Offset Connectors – Zamak",
    summary:
      "The EMT Set-Screw Offset Connector is a practical and reliable connection element designed to compensate for the small height differences that occur at panel and junction box entries.",
    description:
      "The EMT Set-Screw Offset Connector is a practical and reliable connection element designed to compensate for the small height differences that occur at panel and junction box entries. This connector, manufactured from zamak material, offers safe use in electrical installations with its durable structure and compliance with UL standards.\n\nThanks to its offset form, it ensures the correct alignment of the EMT conduit, especially at installation points where the junction box knockout holes remain a few centimeters above the line.",
    applications: ["EMT conduit termination operations", "Areas with height differences at panel and junction box entries", "Electrical installations requiring ease of installation"],
    specs: [
      { label: "Raw Material", value: "Zamak" },
      { label: "Connection", value: "Set-screw (offset alignment)" },
      { label: "Standard", value: "UL compliant" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "A (inch)", "B (inch)", "C (inch)"],
      rows: [
        ["ADA.EMT.OFC.050", '1/2″', "2.10", "0.94", "0.52"],
        ["ADA.EMT.OFC.075", '3/4″', "3.00", "1.16", "0.52"],
        ["ADA.EMT.OFC.100", '1″', "3.16", "1.42", "0.67"],
      ],
    }],
  },
  "emt-vidali-celik-spiral-rakoru": {
    name: "EMT Set-Screw Steel Flexible Conduit Connector",
    summary:
      "The Set-Screw Steel Flexible Conduit Connector is a durable connection element designed for the safe assembly of steel flexible conduits to panels and junction boxes.",
    description:
      "The Set-Screw Steel Flexible Conduit Connector is a durable connection element designed for the safe assembly of steel flexible conduits to panels and junction boxes. Manufactured from zamak material, it provides high safety with its UL-compliant structure. The set-screw connection system offers a firm and long-lasting assembly with different conduit types.\n\nFrequently preferred also in transitions between EMT conduit and Flex conduit, this connector offers the advantage of versatile use.",
    applications: ["Assembly of steel flexible conduits to panels and junction boxes", "In transitions from EMT conduit to flexible conduit", "Industrial installations", "Outdoor and heavy-duty applications"],
    specs: [
      { label: "Raw Material", value: "Zamak alloy" },
      { label: "Connection", value: "Set-screw" },
      { label: "Standard", value: "UL compliant" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "Weight (Kg)"],
      rows: [
        ["ADA.EMT.SC.050", '1/2″', "1,4"], ["ADA.EMT.SC.075", '3/4″', "2,2"],
        ["ADA.EMT.SC.100", '1″', "1,8"], ["ADA.EMT.SC.125", '1 1/4″', "2,8"],
        ["ADA.EMT.SC.150", '1 1/2″', "1,4"], ["ADA.EMT.SC.200", '2″', "2,0"],
      ],
    }],
  },
  "emt-celik-spiral-adaptor-vidali-tip": {
    name: "EMT Steel Flexible Conduit Adapter – Set-Screw Type",
    summary:
      "The EMT – Steel Flexible Conduit Connection Adapter is a durable connection element designed to join EMT conduits with steel flexible conduits safely and practically.",
    description:
      "The EMT – Steel Flexible Conduit Connection Adapter is a durable connection element designed to join EMT conduits with steel flexible conduits safely and practically. Its zamak alloy body offers high strength and long-lasting use while providing superior corrosion resistance against external factors.\n\nThanks to its set-screw and clamped design, installation operations can be completed quickly, safely and firmly. It is manufactured in compliance with UL standards.",
    applications: ["Joining EMT conduit with steel flexible conduits", "Industrial electrical installations", "Transition points on panels, junction boxes and cable routes"],
    specs: [
      { label: "Raw Material", value: "Zamak alloy" },
      { label: "Connection", value: "Set-screw and clamped" },
      { label: "Standard", value: "UL compliant" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "A (inch)", "B (inch)", "Packaging (Pieces)"],
      rows: [
        ["ADA.EMT.SCA.050", '1/2″ – 1/2″', "1,16", "1,05", "25"],
        ["ADA.EMT.SCA.075", '3/4″ – 3/4″', "1,64", "1,35", "20"],
        ["ADA.EMT.SCA.100", '1″ – 1″', "1,97", "1,54", "20"],
      ],
    }],
  },
  "harici-liquidtight-boru-tip-spiral-boru-rakoru-izoleli-zamak": {
    name: "Outdoor (Liquidtight) Conduit Type Flexible Conduit Connector – Insulated – Zamak",
    summary:
      "The IMC/RSC – Outdoor (Liquidtight) Flexible Conduit Adapter is a professional adapter designed to form a safe and leak-proof connection between IMC and RSC conduits and Liquidtight flexible conduits.",
    description:
      "The IMC/RSC – Outdoor (Liquidtight) Flexible Conduit Adapter is a professional adapter designed to form a safe and leak-proof connection between IMC and RSC conduits and Liquidtight flexible conduits. Manufactured from brass (MS58), steel and zamak materials, this adapter offers high durability against outdoor conditions. Thanks to its Liquidtight feature, it provides excellent protection against water, moisture and external factors.\n\nManufactured in compliance with UL standards, these adapters offer long-lasting and robust connection solutions in industrial installations, outdoor electrical lines and applications with harsh environmental conditions.",
    applications: ["Outdoor electrical installations", "Industrial cable protection applications", "Cable lines where water and moisture ingress must be prevented", "IMC/RSC conduit to Liquidtight flexible conduit interconnections"],
    specs: [
      { label: "Raw Material", value: "Brass (MS58) · Steel · Zamak" },
      { label: "Construction", value: "Liquidtight leak-proof" },
      { label: "Standard", value: "UL compliant" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "Weight (kg)"],
      rows: [
        ["ADA.LFC.050", '1/2″', "2,9"], ["ADA.LFC.075", '3/4″', "2,3"], ["ADA.LFC.100", '1″', "1,8"],
      ],
    }],
  },
  "harici-liquidtight-pano-tip-spiral-boru-rakoru-izoleli-zamak": {
    name: "Outdoor (Liquidtight) Panel Type Flexible Conduit Connector – Insulated – Zamak",
    summary:
      "Outdoor Type EMT – (Liquidtight) Flexible Conduit Adapters are durable connection elements designed to join EMT conduits with Liquidtight steel flexible conduits safely and leak-proof.",
    description:
      "Outdoor Type EMT – (Liquidtight) Flexible Conduit Adapters are durable connection elements designed to join EMT conduits with Liquidtight steel flexible conduits safely and leak-proof. Manufactured from zamak material, these adapters offer high corrosion resistance against harsh outdoor conditions.\n\nThanks to their compression and set-screw structure, they provide a fast, firm and trouble-free connection during installation processes. They are manufactured in compliance with UL standards.",
    applications: ["Outdoor electrical installations", "Lines exposed to water, moisture and dust", "Transitions from EMT conduit to Liquidtight flexible conduit", "Industrial cable protection applications"],
    specs: [
      { label: "Raw Material", value: "Zamak" },
      { label: "Connection", value: "Compression and set-screw" },
      { label: "Standard", value: "UL compliant" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "A (inch)", "B (inch)", "Packaging (Pieces)", "Weight (kg)"],
      rows: [
        ["ADA.LSC.050", '1/2″ – 1/2″', "1.100", "1.850", "20", "2,9"],
        ["ADA.LSC.075", '3/4″ – 3/4″', "1.430", "1.940", "10", "2,3"],
        ["ADA.LSC.100", '1″ – 1″', "1.760", "2.170", "5", "1,8"],
      ],
    }],
  },
  "emt-imc-rigid-kondulet": {
    name: "EMT & IMC & RIGID Condulet",
    summary:
      "LB, LC, LR, LL, X and T Type Cable Connection Boxes are professional connection elements used to safely carry out cable routing, splicing and line turns in EMT, IMC and RSC electrical installations.",
    description:
      "LB, LC, LR, LL, X and T Type Cable Connection Boxes are professional connection elements used to safely carry out cable routing, splicing and line turns in EMT, IMC and RSC electrical installations. Offering high durability with their cast aluminum body structure, these boxes provide long-lasting use in both indoor and outdoor installations.\n\nTheir gasketed and covered structure increases installation safety by preventing the entry of dust and moisture at connection points. Thanks to their set-screw and threaded connection mechanism, they provide a strong, leak-proof and firm assembly to conduit lines. Their electrostatic 7042 colored paint coating provides high protection against corrosion.\n\nManufactured in compliance with the UL 514A and CSA C22.2 No. 18.1-13 standards, these boxes provide reliable cable management in industrial, commercial and residential electrical installations.",
    applications: ["Turning, branching and cable splicing points in EMT, IMC and RSC conduit installations", "Industrial and commercial electrical projects", "Access and ease of maintenance along the conduit line route"],
    specs: [
      { label: "Raw Material", value: "Cast aluminum" },
      { label: "Surface", value: "7042 electrostatic paint" },
      { label: "Construction", value: "Gasketed cover, set-screw/threaded connection" },
      { label: "Standard", value: "UL 514A · CSA C22.2 No. 18.1-13" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)"],
      rows: [
        ["RLC-050", '½"'], ["RLC-075", '¾"'], ["RLC-100", '1"'],
        ["RLC-125", '1-¼"'], ["RLC-150", '1-½"'], ["RLC-200", '2"'],
        ["RLC-250", '2-½"'], ["RLC-300", '3"'], ["RLC-400", '4"'],
      ],
    }],
  },
  "emt-celik-buat-ve-kapaklari": {
    name: "EMT Steel Junction Boxes and Covers",
    summary:
      "Square, octagonal and rectangular junction boxes are durable, reliable and long-lasting connection elements used to form cable connection and routing points in EMT electrical installations.",
    description:
      "Square, octagonal and rectangular junction boxes are durable, reliable and long-lasting connection elements used to form cable connection and routing points in EMT electrical installations. Thanks to their galvanized-coated steel bodies, they provide high resistance to corrosion and can be safely used in indoor and outdoor applications.\n\nTheir weldless construction facilitates the installation process, while their knockout holes offer flexibility in cable runs. Manufactured in compliance with UL standards, the junction boxes provide high performance in terms of electrical insulation, mechanical strength and cable management. The product range also includes flat and perforated cover options.",
    applications: ["Cable connection points in EMT installations", "Interconnections of lighting, socket and distribution lines", "In-wall and surface-mounted installations", "Industrial and commercial electrical projects"],
    specs: [
      { label: "Raw Material", value: "Galvanized-coated steel, weldless single piece" },
      { label: "Types", value: "Square · Octagonal · Rectangular + covers" },
      { label: "Construction", value: "Knockout holes, large internal volume" },
      { label: "Standard", value: "UL compliant (CSA types available)" },
    ],
    tables: [{
      columns: ["Type", "Code No", "Size", "Side Holes", "Base Holes"],
      rows: [
        ["Square Box", "RSB-405", "102×102×38 mm", '8 × ½" + ¾"', '2 × ½" + 2 × ¾"'],
        ["Square Box", "RSB-410", "102×102×38 mm", '12 × ½"', '2 × ½" + 2 × ¾"'],
        ["Square Box", "RSB-412", "102×102×38 mm", '8 × ¾"', '2 × ½" + 2 × ¾"'],
        ["Square Box", "RSB-414", "102×102×38 mm", '8 × ½" + 4 × ¾"', '2 × ½" + 2 × ¾"'],
        ["Square Box", "RSB-403", "102×102×54 mm", '12 × ½"', '2 × ½" + 2 × ¾"'],
        ["Square Box", "RSB-432", "102×102×54 mm", '8 × ¾"', '2 × ½" + 2 × ¾"'],
        ["Square Box", "RSB-436", "102×102×54 mm", '8 × 1"', '2 × ½" + 2 × ¾"'],
        ["Square Cover", "RSBC-472", "102×102 Flat Cover", "–", "–"],
        ["Square Cover", "RSBC-478", "102×102 Perforated Cover", '½"', "–"],
        ["Rectangular Box", "RSB-594", "102×54×48 mm", '8 × ½"', '2 × ½"'],
        ["Rectangular Box", "RSB-596", "102×54×48 mm", '6 × ¾"', '¾"'],
        ["Rectangular Box", "RSB-604", "102×54×54 mm", '8 × ½"', '3 × ½"'],
        ["Rectangular Cover", "RSBC-608", "102×54 Flat Cover", "–", "–"],
        ["Octagonal Box", "RSB-274", "102×102×38 mm", '4 × ½"', '2 × ½" + 2 × ¾"'],
        ["Octagonal Box", "RSB-276", "102×102×38 mm", '4 × ¾"', '2 × ½" + 2 × ¾"'],
        ["Octagonal Box", "RSB-294", "102×102×54 mm", '4 × 1"', '2 × ½" + 2 × ¾"'],
        ["Octagonal Cover", "RSBC-322", "102×102 Flat Cover", "–", "–"],
        ["Octagonal Cover", "RSBC-328", "102×102 Perforated Cover", '½"', "–"],
      ],
    }],
  },
  "emt-tek-kulak-kroseler-celik": {
    name: "EMT Single-Hole Straps, Steel",
    summary:
      "The Single-Hole EMT Conduit Strap is a durable mounting element used to fix EMT conduits safely and firmly to wall surfaces.",
    description:
      "The Single-Hole EMT Conduit Strap is a durable mounting element used to fix EMT conduits safely and firmly to wall surfaces. Manufactured from galvanized-coated steel, the strap offers high corrosion resistance against external factors, providing long-lasting use.\n\nManufactured in compliance with the UL 2239 and CSA C22.2 No. 18.4-04 standards, this strap offers a professional solution in both indoor and outdoor applications.",
    applications: ["Fixing EMT conduits to walls", "In indoor and outdoor electrical installations", "In light- and heavy-duty applications"],
    specs: [
      { label: "Raw Material", value: "Galvanized-coated steel" },
      { label: "Type", value: "Single-hole" },
      { label: "Standard", value: "UL 2239 · CSA C22.2 No. 18.4-04" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "A (inch)", "B (inch)", "Packaging (Pieces)"],
      rows: [
        ["ADA.EMT.OHS.141", '1/2″', "1.911", "0.876", "100"],
        ["ADA.EMT.OHS.142", '3/4″', "2.226", "1.045", "100"],
        ["ADA.EMT.OHS.143", '1″', "2.615", "1.292", "50"],
        ["ADA.EMT.OHS.144", '1-1/4″', "2.978", "1.631", "25"],
        ["ADA.EMT.OHS.145", '1-1/2″', "3.658", "1.858", "10"],
        ["ADA.EMT.OHS.146", '2″', "4.151", "2.242", "10"],
        ["ADA.EMT.OHS.147", '2-1/2″', "5.000", "1.300", "5"],
        ["ADA.EMT.OHS.148", '3″', "5.551", "1.300", "5"],
        ["ADA.EMT.OHS.149", '4″', "6.860", "1.300", "5"],
      ],
    }],
  },
  "emt-cift-kulak-kroseler-celik": {
    name: "EMT Two-Hole Straps, Steel",
    summary:
      "The Two-Hole EMT Conduit Strap is a durable mounting element used to firmly fix EMT conduits to walls, columns or surfaces.",
    description:
      "The Two-Hole EMT Conduit Strap is a durable mounting element used to firmly fix EMT conduits to walls, columns or surfaces. Manufactured from high-quality steel, the strap offers strong resistance to corrosion thanks to its galvanized coating.\n\nIts two-hole design ensures that the conduit sits fully and stably on the surface, achieving a secure assembly against vibration, impact and external factors. It is manufactured in compliance with the UL 2239 and CSA C22.2 No.18.4-04 standards.",
    applications: ["Fixing EMT conduits to walls, columns and surfaces", "Forming orderly and secure lines in installations", "Indoor and outdoor mounting applications"],
    specs: [
      { label: "Raw Material", value: "Galvanized-coated high-strength steel" },
      { label: "Type", value: "Two-hole" },
      { label: "Standard", value: "UL 2239 · CSA C22.2 No.18.4-04" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "A (inch)", "B (inch)", "C (inch)", "Package Quantity"],
      rows: [
        ["ADA.EMT.THS.151", '½"', "2.240", "0.574", "0.732", "50"],
        ["ADA.EMT.THS.152", '¾"', "2.756", "0.636", "0.965", "50"],
        ["ADA.EMT.THS.153", '1"', "3.252", "0.713", "1.157", "50"],
        ["ADA.EMT.THS.154", '1-¼"', "3.831", "0.748", "1.453", "20"],
        ["ADA.EMT.THS.155", '1-½"', "4.323", "0.791", "1.957", "20"],
        ["ADA.EMT.THS.156", '2"', "4.925", "1.040", "2.205", "–"],
        ["ADA.EMT.THS.157", '2-½"', "6.106", "1.004", "2.969", "–"],
        ["ADA.EMT.THS.158", '3"', "6.772", "1.004", "3.539", "–"],
        ["ADA.EMT.THS.159", '3-½"', "7.425", "1.004", "4.110", "–"],
        ["ADA.EMT.THS.160", '4"', "9.366", "1.016", "4.508", "–"],
      ],
    }],
  },
  "emt-boru-asma-kelepcesi": {
    name: "EMT Conduit Hanging Clamp",
    summary:
      "The Conduit Hanging Clamp is a durable mounting element used to fix conduits safely, stably and durably.",
    description:
      "The Conduit Hanging Clamp is a durable mounting element used to fix conduits safely, stably and durably. Thanks to its steel body and galvanized coating, it offers high corrosion resistance and provides reliable performance in both indoor and outdoor environments.\n\nIts structure, which can be easily assembled with bolts and nuts, makes it practical to fix conduits to hanging or carrier surfaces. It is manufactured in compliance with the UL 2239 and CSA C22.2 No. 18.4-04 standards.",
    applications: ["Conduit hanging and fixing applications", "Electrical and mechanical installations", "Industrial mounting systems"],
    specs: [
      { label: "Raw Material", value: "Galvanized-coated steel" },
      { label: "Connection", value: "Bolt and nut" },
      { label: "Standard", value: "UL 2239 · CSA C22.2 No. 18.4-04" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "A (inch)", "B (inch)", "C (inch)", "Packaging (Pieces)"],
      rows: [
        ["ADA.EMT.CH.161", '½"', "1.929", "0.752", "0.752", "100"],
        ["ADA.EMT.CH.162", '¾"', "2.280", "0.886", "0.945", "100"],
        ["ADA.EMT.CH.163", '1"', "2.516", "0.886", "0.913", "100"],
        ["ADA.EMT.CH.164", '1-¼"', "3.024", "0.886", "1.051", "100"],
        ["ADA.EMT.CH.165", '1-½"', "3.386", "0.967", "1.126", "100"],
        ["ADA.EMT.CH.166", '2"', "4.213", "1.185", "1.386", "50"],
        ["ADA.EMT.CH.167", '2-½"', "4.882", "1.228", "1.098", "50"],
        ["ADA.EMT.CH.168", '3"', "5.276", "1.220", "1.244", "25"],
        ["ADA.EMT.CH.169", '3-½"', "5.750", "1.250", "1.275", "25"],
        ["ADA.EMT.CH.170", '4"', "6.591", "1.154", "1.114", "25"],
      ],
    }],
  },
  "izoleli-topraklamali-metal-bushing": {
    name: "Insulated – Grounding Metal Bushing",
    summary:
      "The Grounding Metal Bushing is a professional connection element used for the termination and safe grounding of IMC and Rigid conduits.",
    description:
      "The Grounding Metal Bushing is a professional connection element used for the termination and safe grounding of IMC and Rigid conduits. Manufactured from durable materials such as steel, zamak and aluminum, this bushing provides both mechanical strength and electrical safety. Thanks to its insulated structure, it makes the contact between the conduit and the cable safe.\n\nIts compression and set-screw design creates a fast and firm connection during installation. It complies with the UL 467, ANSI C80.1, WW-C-563 and CSA C22.2 No. 41-13 standards.",
    applications: ["Termination of IMC or Rigid conduits to boxes or enclosures", "Fast assembly of the grounding cable", "Protection of cable insulation", "Industrial facilities, panels and outdoor electrical installations"],
    specs: [
      { label: "Raw Material", value: "Steel · Zamak · Aluminum" },
      { label: "Construction", value: "Insulated, compression and set-screw" },
      { label: "Compatibility", value: "IMC and Rigid conduits" },
      { label: "Standard", value: "UL 467 · ANSI C80.1 · WW-C-563 · CSA C22.2 No. 41-13" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "A (inch)", "B (inch)", "C (inch)", "Weight (Kg)"],
      rows: [
        ["ADA.RCB-050MG", '1/2″', "1.039", "0.500", "0.547", "30"],
        ["ADA.RCB-075MG", '3/4″', "1.268", "0.500", "0.732", "35"],
        ["ADA.RCB-100MG", '1″', "1.535", "0.591", "0.953", "23"],
        ["ADA.RCB-125MG", '1-1/4″', "1.866", "0.606", "1.323", "26"],
        ["ADA.RCB-150MG", '1-1/2″', "2.165", "0.606", "1.512", "16"],
        ["ADA.RCB-200MG", '2″', "2.665", "0.591", "1.890", "21"],
        ["ADA.RCB-250MG", '2-1/2″', "3.220", "0.827", "2.315", "20"],
        ["ADA.RCB-300MG", '3″', "3.850", "0.827", "2.917", "29"],
        ["ADA.RCB-400MG", '4″', "4.843", "0.827", "3.862", "15"],
        ["ADA.RCB-500MG", '5″', "–", "–", "–", "25"],
        ["ADA.RCB-600MG", '6″', "–", "–", "–", "35"],
      ],
    }],
  },
  "emt-boru-bukme-aparati": {
    name: "EMT Conduit Bender",
    summary:
      "The Conduit Bender is a portable bending tool designed for bending EMT and IMC conduits quickly, accurately and in a controlled manner in the field.",
    description:
      "The Conduit Bender is a portable bending tool designed for bending EMT and IMC conduits quickly, accurately and in a controlled manner in the field. Its lightweight aluminum body offers both durability and ease of transport. Thanks to its steel handle, it provides the user with a strong grip and gives high control during bending.\n\nWith its detachable structure, it facilitates storage and transportation processes. Ideal for professional use in electrical installations, this bending tool is a long-lasting and reliable solution.",
    applications: ["Bending EMT conduits", "Controlled bending of IMC conduits", "Electrical installation field applications"],
    specs: [
      { label: "Raw Material", value: "Aluminum body, steel handle" },
      { label: "Design", value: "Detachable, portable, ergonomic" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "Weight (kg/piece)"],
      rows: [
        ["ADA.EMT.EF.171", '1/2″ EMT', "2.57"],
        ["ADA.EMT.EF.172", '3/4″ EMT, 1/2″ IMC', "1.89"],
        ["ADA.EMT.EF.173", '1″ EMT, 3/4″ IMC', "2.50"],
      ],
    }],
  },
  "emt-boru-kaucuk-entul": {
    name: "EMT Conduit Rubber Insulating Bushing",
    summary:
      "The EMT Conduit Rubber Insulating Bushing is a protective equipment used to prevent cables from being cut, abraded and damaged at the termination points of EMT conduits.",
    description:
      "The EMT Conduit Rubber Insulating Bushing is fitted to conduit openings to form a safe barrier between cables and the metal surface, increasing installation safety. It is manufactured in compliance with the UL 797, ANSI C80.1 and WW-C-563 norms.\n\nThanks to being made of rubber material, it provides both high flexibility and long-lasting durability. Its flexible body structure offers easy and fast assembly to EMT conduit ends.",
    applications: ["Safe termination of cables at the ends of EMT conduits", "Preventing cables from contacting sharp conduit edges", "Indoor and outdoor electrical installation applications"],
    specs: [
      { label: "Raw Material", value: "Rubber" },
      { label: "Use", value: "Cable protection at EMT conduit terminations" },
      { label: "Standard", value: "UL 797 · ANSI C80.1 · WW-C-563" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)"],
      rows: [
        ["ADA.SENT.30.01", '1/2″'], ["ADA.SENT.30.02", '3/4″'], ["ADA.SENT.30.03", '1″'],
        ["ADA.SENT.30.04", '1 1/4″'], ["ADA.SENT.30.05", '1 1/2″'], ["ADA.SENT.30.06", '2″'],
        ["ADA.SENT.30.07", '2 1/2″'], ["ADA.SENT.30.08", '3″'], ["ADA.SENT.30.09", '4″'],
      ],
    }],
  },
  "emt-seffaf-entul": {
    name: "EMT Transparent Insulating Bushing",
    summary:
      "The EMT Transparent Insulating Bushing is a protective end-cap element manufactured from PVC material. Fitted to the ends of EMT conduits, it prevents the cables inside the conduit from contacting sharp edges.",
    description:
      "The EMT Transparent Insulating Bushing is a protective end-cap element manufactured from PVC material. Fitted to the ends of EMT conduits, it prevents the cables inside the conduit from contacting sharp edges and prevents damage to the cable insulation. Thanks to its flexible PVC structure, it fits easily onto the conduit end.\n\nBy its nature, it ensures that cables are protected against wear, abrasion and impact-related damage. It offers a safe, practical and long-lasting solution in indoor and outdoor electrical installations.",
    applications: ["Cable protection at the ends of EMT conduits", "Preventing cables from contacting sharp conduit edges", "Indoor and outdoor installation applications"],
    specs: [
      { label: "Raw Material", value: "Polyvinyl Chloride (PVC)" },
      { label: "Construction", value: "Flexible body" },
      { label: "Installation", value: "Easy assembly onto EMT conduit ends" },
    ],
    tables: [{
      columns: ["Code No", "Size (inch)", "A (mm)", "B (mm)", "C (mm)", "Packaging (Pieces)"],
      rows: [
        ["ADA.SENT.30.01", '1/2″', "23,00", "21,00", "14,70", "50"],
        ["ADA.SENT.30.02", '3/4″', "23,00", "26,70", "20,50", "50"],
        ["ADA.SENT.30.03", '1″', "21,25", "34,10", "26,00", "50"],
        ["ADA.SENT.30.04", '1 1/4″', "35,00", "42,00", "34,50", "50"],
        ["ADA.SENT.30.05", '1 1/2″', "38,00", "49,50", "40,75", "50"],
        ["ADA.SENT.30.06", '2″', "45,00", "60,50", "48,50", "25"],
        ["ADA.SENT.30.07", '2 1/2″', "—", "—", "—", "10"],
        ["ADA.SENT.30.08", '3″', "—", "—", "—", "10"],
        ["ADA.SENT.30.09", '4″', "—", "—", "—", "10"],
      ],
    }],
  },
};

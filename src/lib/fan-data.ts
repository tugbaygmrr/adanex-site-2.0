/**
 * Exproof Fan Grubu (ALBATROX) — kaynak: adanex.com.tr ürün sayfaları (birebir).
 * Yapı emt-data.ts / spiral-data.ts ile aynı. `image` kaynak (uzak) URL'dir;
 * products.ts yerel PNG'ye çevirir.
 */
import type { ProductTable } from "./product-tables";

export type FanEntry = {
  name: string;
  zone: "0" | "1" | "2" | "genel";
  image: string;
  summary: string;
  description: string;
  applications: string[];
  specs: { label: string; value: string }[];
  tables: ProductTable[];
};

const U = "https://www.adanex.com.tr/wp-content/uploads/2026/05";

export const fanOrder: string[] = [
  "albatrox-ex-bp-hucreli-radyal-fan",
  "albatrox-ex-c-hucreli-aksiyal-fan",
  "albatrox-ex-reb-dikdortgen-kanal-fan",
  "albatrox-ex-rrh-yatay-cati-radyal-fan",
  "albatrox-ex-rrv-dikey-cati-radyal-fan",
  "albatrox-ex-t-aksiyal-kovan-fan",
  "albatrox-lpf-salyangoz-fan",
  "albatrox-w-aksiyal-fan",
  "albatrox-r-aksiyal-cati-fan",
];

export const fanData: Record<string, FanEntry> = {
  "albatrox-ex-bp-hucreli-radyal-fan": {
    name: "ALBATROX EX-BP Hücreli Exproof Radyal Fan",
    zone: "1",
    image: `${U}/WhatsApp-Image-2026-05-04-at-14.29.52.jpeg`,
    summary:
      "Patlayıcı gaz ve toz ortamlarında güvenli hava sirkülasyonu için tasarlanmış, hücreli gövdeli yüksek basınçlı exproof radyal fan.",
    description:
      "ALBATROX EX-BP Hücreli Exproof Radyal Fan, patlayıcı gaz ve toz ortamlarında güvenli hava sirkülasyonu sağlamak amacıyla tasarlanmış yüksek performanslı bir endüstriyel fan çözümüdür. Exproof gövde yapısı kıvılcım oluşumunu engeller ve tehlikeli ortamlarda güvenli çalışma imkânı sunar. Hücreli (cell type) tasarımı kontrollü hava akışı sağlayarak verimli bir basınç üretir.\n\nAğır sanayi koşullarına uygun gövde darbe ve titreşime dayanıklıdır. Motor yapısı exproof standartlara uygun olup ATEX gereksinimlerini karşılar. Düşük bakım ihtiyacı, uzun ömürlü rulman sistemi ve dengeli çalışma yapısıyla işletme maliyetlerini minimize eder; yüksek sıcaklık ve kimyasal ortamlarda stabil performans sunar.",
    applications: ["Proses tesisleri", "Kimya sanayi", "Petrol türevi üretim alanları"],
    specs: [
      { label: "Marka / Model", value: "ALBATROX EX-BP Serisi" },
      { label: "Fan Tipi", value: "Hücreli Exproof Radyal Fan" },
      { label: "Ex Koruma", value: "Ex d / Ex e / Ex tb" },
      { label: "Çalışma Ortamı", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Koruma Sınıfı", value: "IP55 / IP65 (ops.)" },
      { label: "Gerilim / Frekans", value: "380–400V · 50/60 Hz" },
      { label: "Çalışma Sıcaklığı", value: "-20°C / +60°C" },
    ],
    tables: [{
      columns: ["Kod No", "Çark Çapı (mm)", "Debi (m³/h)", "Basınç (Pa)", "Güç (kW)", "Devir (RPM)"],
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
    name: "ALBATROX EX-C Hücreli Exproof Aksiyal Fan",
    zone: "1",
    image: `${U}/WhatsApp-Image-2026-05-04-at-14.29.51.jpeg`,
    summary:
      "Hücreli (kasa tipi) gövdesiyle kanal ve panolara kolay entegre olan, tehlikeli alanlar için yüksek debili exproof aksiyal fan.",
    description:
      "ALBATROX EX-C Hücreli Exproof Aksiyal Fan, patlayıcı gaz ve toz ortamlarında güvenli hava sirkülasyonu sağlamak amacıyla tasarlanmış, hücreli gövde yapısına sahip yüksek performanslı bir exproof aksiyal fan modelidir. Exproof sertifikalı motor ve kıvılcım oluşturmayacak özel malzeme kombinasyonu sayesinde ATEX direktiflerine uygun olarak Zone 1, 2, 21 ve 22 alanlarda güvenli kullanım sunar.\n\nHücreli yapısı fanın pano, kanal veya sistem içerisine entegrasyonunu kolaylaştırırken mekanik koruma sağlar. Yüksek verimli pervane tasarımı düşük enerji tüketimiyle maksimum hava debisi üretir; dayanıklı metal gövde uzun ömürlü ve stabil çalışma sağlar. Kimya tesisleri, rafineriler, boya üretim alanları ve LPG dolum istasyonları için geliştirilmiştir.",
    applications: ["Kimya tesisleri", "Rafineriler", "Boya üretim alanları", "LPG dolum istasyonları", "Exproof gereksinimi olan tüm alanlar"],
    specs: [
      { label: "Marka / Model", value: "ALBATROX EX-C Serisi" },
      { label: "Fan Tipi", value: "Hücreli Exproof Aksiyal Fan" },
      { label: "Ex Koruma", value: "Ex d IIB T4 / Ex tb IIIC T135°C" },
      { label: "Çalışma Ortamı", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Koruma Sınıfı", value: "IP55 / IP66 (ops.)" },
      { label: "Çalışma Sıcaklığı", value: "-20°C / +60°C" },
    ],
    tables: [{
      columns: ["Kod No", "Çap (mm)", "Debi (m³/h)", "Basınç (Pa)", "Güç (kW)", "Devir (RPM)"],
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
    name: "ALBATROX EX-REB Dikdörtgen Kanal Tipi Exproof Fan",
    zone: "1",
    image: `${U}/WhatsApp-Image-2026-05-04-at-14.29.54-1-1024x683.jpeg`,
    summary:
      "Dikdörtgen kanal sistemlerine tam uyum sağlayan gövdesiyle hava akışını kayıpsız yönlendiren, tehlikeli alanlar için kanal tipi exproof fan.",
    description:
      "ALBATROX EX-REB Dikdörtgen Kanal Tipi Exproof Fan, patlayıcı gaz ve toz bulunan ortamlarda güvenli hava transferi sağlamak amacıyla geliştirilmiş yüksek performanslı bir kanal tipi havalandırma çözümüdür. Dikdörtgen kanal yapısına tam uyum sağlayan gövde tasarımı mevcut havalandırma sistemlerine kolay entegrasyon sunar ve hava akışını kayıpsız yönlendirir.\n\nExproof yapısı ATEX ve IECEx standartlarına uygun olarak tasarlanmıştır; Zone 1, 2, 21 ve 22 alanlarında güvenle çalışır. Gövde yüksek dayanımlı çelik veya galvanizden üretilir; opsiyonel paslanmaz çelik ile agresif kimyasal ortamlarda uzun ömür sunar. Kompakt ve modüler yapısı kanal sistemlerinde minimum yer kaplar.",
    applications: ["Petrokimya tesisleri", "Rafineriler", "Boya üretim alanları", "LPG–CNG istasyonları", "Kimyasal proses hatları"],
    specs: [
      { label: "Marka / Model", value: "ALBATROX EX-REB" },
      { label: "Fan Tipi", value: "Dikdörtgen Kanal Tipi Exproof Fan" },
      { label: "Ex Koruma", value: "Ex d IIB T4 / Ex tb IIIC T135°C" },
      { label: "Çalışma Ortamı", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Koruma Sınıfı", value: "IP55 / IP66 (ops.)" },
      { label: "Çalışma Sıcaklığı", value: "-20°C / +60°C" },
    ],
    tables: [{
      columns: ["Kod No", "Kanal Ölçüsü (mm)", "Debi (m³/h)", "Güç (kW)", "Devir (RPM)", "Basınç (Pa)"],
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
    name: "ALBATROX EX-RRH Yatay Atışlı Çatı Tipi Exproof Radyal Fan",
    zone: "1",
    image: `${U}/WhatsApp-Image-2026-05-04-at-14.29.53.jpeg`,
    summary:
      "Çatı montajına uygun kompakt tasarımıyla havayı yatay yönlendirerek dış ortama tahliye eden, tehlikeli alanlar için exproof radyal fan.",
    description:
      "ALBATROX EX-RRH Yatay Atışlı Çatı Tipi Exproof Radyal Fan, patlayıcı gaz ve toz ortamlarında güvenli hava tahliyesi sağlamak amacıyla tasarlanmış yüksek performanslı bir exproof havalandırma çözümüdür. Radyal fan yapısı yüksek basınçlı hava transferi sağlarken, yatay atışlı tasarımı hava akışını kontrollü ve yönlendirilmiş şekilde dış ortama aktarır.\n\nExproof gövde ve ATEX uyumlu bileşenleri sayesinde Zone 1, 2, 21 ve 22 ortamlarında güvenle kullanılır. Çatı montajına uygun kompakt tasarımı alan tasarrufu sağlarken maksimum performans sunar. Gövde çelik veya galvaniz sacdan üretilir; opsiyonel paslanmaz çelik ile korozyona karşı uzun ömür sağlar. Opsiyonel frekans invertörü (VFD) ile debi ayarı ve enerji verimliliği sunar.",
    applications: ["Kimya tesisleri", "Rafineriler", "Boya üretim alanları", "LPG–CNG sistemleri", "Patlayıcı atmosfer riski bulunan tüm ortamlar"],
    specs: [
      { label: "Marka / Model", value: "ALBATROX EX-RRH Serisi" },
      { label: "Fan Tipi", value: "Yatay Atışlı Çatı Tipi Radyal Fan" },
      { label: "Ex Koruma", value: "Ex d / Ex e / Ex tb" },
      { label: "Çalışma Ortamı", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Koruma Sınıfı", value: "IP55 / IP65 (ops.)" },
      { label: "Gerilim / Frekans", value: "380–400V · 50/60 Hz" },
      { label: "Çalışma Sıcaklığı", value: "-20°C / +60°C" },
    ],
    tables: [{
      columns: ["Kod No", "Çap (mm)", "Debi (m³/h)", "Basınç (Pa)", "Güç (kW)", "Devir (RPM)"],
      rows: [
        ["EX-RRH-400", "400", "2.500–5.000", "300–600", "0,75–1,10", "1400"],
        ["EX-RRH-500", "500", "5.000–10.000", "400–800", "1,50–2,20", "1400"],
        ["EX-RRH-630", "630", "10.000–18.000", "500–1000", "3,00–4,00", "1400"],
        ["EX-RRH-800", "800", "18.000–30.000", "700–1500", "5,50–7,50", "1400"],
      ],
    }],
  },
  "albatrox-ex-rrv-dikey-cati-radyal-fan": {
    name: "ALBATROX EX-RRV Dikey Atışlı Çatı Tipi Exproof Radyal Fan",
    zone: "1",
    image: `${U}/WhatsApp-Image-2026-05-04-at-14.29.56.jpeg`,
    summary:
      "Kirli havayı doğrudan yukarı tahliye eden dikey atışlı çatı tipi tasarımıyla tehlikeli alanlar için yüksek basınçlı exproof radyal fan.",
    description:
      "ALBATROX EX-RRV Dikey Atışlı Çatı Tipi Exproof Radyal Fan, patlayıcı gaz ve toz ortamlarında güvenli hava tahliyesi için geliştirilmiş yüksek performanslı bir havalandırma çözümüdür. Radyal fan teknolojisi yüksek basınçlı hava transferi gerçekleştirirken, dikey atışlı yapısı kirli havayı doğrudan yukarı yönlendirerek ortamdan hızlı ve etkili şekilde uzaklaştırır.\n\nExproof gövde ve motor yapısı ATEX ve IECEx standartlarına uygundur; Zone 1, 2, 21 ve 22 alanlarında güvenle kullanılır. Çatı tipi montaj yapısı fabrika, rafineri ve kimya tesislerinde yerden tasarruf sağlar. Yüksek verimli radyal pervane titreşimi minimize ederek sessiz ve stabil çalışma sunar.",
    applications: ["Fabrikalar", "Rafineriler", "Kimya tesisleri", "Üretim alanları"],
    specs: [
      { label: "Marka / Model", value: "ALBATROX EX-RRV Serisi" },
      { label: "Fan Tipi", value: "Dikey Atışlı Çatı Tipi Radyal Fan" },
      { label: "Ex Koruma", value: "Ex d / Ex e / Ex tb" },
      { label: "Çalışma Ortamı", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Koruma Sınıfı", value: "IP55 / IP65" },
      { label: "Gerilim / Frekans", value: "380–400V · 50/60 Hz" },
      { label: "Çalışma Sıcaklığı", value: "-20°C / +60°C" },
    ],
    tables: [{
      columns: ["Kod No", "Çap (mm)", "Debi (m³/h)", "Basınç (Pa)", "Güç (kW)", "Devir (RPM)"],
      rows: [
        ["EX-RRV-400", "400", "2.500–5.000", "300–600", "0,75–1,1", "1400"],
        ["EX-RRV-500", "500", "5.000–10.000", "400–800", "1,5–2,2", "1400"],
        ["EX-RRV-630", "630", "10.000–18.000", "500–1000", "3–4", "1400"],
        ["EX-RRV-800", "800", "18.000–30.000", "700–1500", "5,5–7,5", "1400"],
      ],
    }],
  },
  "albatrox-ex-t-aksiyal-kovan-fan": {
    name: "ALBATROX EX-T Aksiyal Kovan Tipi Exproof Fan",
    zone: "1",
    image: `${U}/WhatsApp-Image-2026-05-04-at-14.29.55.jpeg`,
    summary:
      "Kovan (tüp) tipi aksiyal tasarımıyla kanal ve tünel havalandırmasına uygun, tehlikeli alanlar için yüksek debili exproof fan.",
    description:
      "ALBATROX EX-T Aksiyal Kovan Tipi Exproof Fan, patlayıcı gaz ve toz bulunan endüstriyel ortamlarda güvenli ve yüksek verimli havalandırma sağlamak amacıyla geliştirilmiş profesyonel bir fan çözümüdür.\n\nAksiyal fan tasarımı ve ATEX/IECEx standartlarına uygun üretimi ile patlayıcı ortamlarda güvenle kullanılır; kimya tesisleri, rafineriler, boya üretim alanları, LPG–CNG sistemleri, madenler ve ağır sanayi uygulamalarında, tünel tipi havalandırma ve kanal içi uygulamalarda ideal bir çözümdür.",
    applications: ["Kimya tesisleri", "Rafineriler", "Boya üretim alanları", "LPG–CNG sistemleri", "Madenler ve ağır sanayi", "Tünel tipi havalandırma ve kanal içi uygulamalar"],
    specs: [
      { label: "Marka / Model", value: "ALBATROX EX-T Serisi" },
      { label: "Fan Tipi", value: "Aksiyal Kovan Tipi Exproof Fan" },
      { label: "Ex Koruma", value: "Ex d IIB T4 / Ex tb IIIC T135°C" },
      { label: "Çalışma Ortamı", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Koruma Sınıfı", value: "IP55 / IP66 (ops.)" },
      { label: "Çalışma Sıcaklığı", value: "-20°C / +60°C" },
    ],
    tables: [{
      columns: ["Kod No", "Çap (mm)", "Debi (m³/h)", "Basınç (Pa)", "Güç (kW)", "Devir (RPM)"],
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
    name: "ALBATROX LPF Salyangoz Tipi Ex-Proof Fan",
    zone: "1",
    image: `${U}/WhatsApp-Image-2026-05-04-at-14.29.50.jpeg`,
    summary:
      "Salyangoz (radyal) gövdesiyle yüksek basınçlı hava transferi yapan, kapalı sistemlerde etkin tahliye sağlayan ağır hizmet tipi exproof fan.",
    description:
      "ALBATROX LPF Salyangoz Tipi Ex-Proof Fan, patlayıcı gaz ve toz ortamlarında güvenli hava sirkülasyonu için geliştirilmiş yüksek performanslı ve ağır hizmet tipi bir endüstriyel fan çözümüdür.\n\nSalyangoz (radyal) tasarımı yüksek basınçlı hava transferi gerçekleştirir ve kapalı sistemlerde etkin hava tahliyesi sağlar. Ex-proof gövde yapısı ve ATEX standartlarına uygun üretimi sayesinde Zone 1, 2, 21 ve 22 ortamlarında güvenle kullanılır. Dayanıklı metal gövde, yüksek verimli motor ve optimize kanat geometrisi ile uzun ömürlü, düşük bakım gerektiren stabil performans sunar.",
    applications: ["Kimya tesisleri", "Rafineriler", "Boya üretim hatları", "Gaz dolum tesisleri", "Maden sahaları"],
    specs: [
      { label: "Marka / Model", value: "ALBATROX LPF Serisi" },
      { label: "Fan Tipi", value: "Salyangoz (Radyal) Ex-Proof Fan" },
      { label: "Ex Koruma", value: "Ex d IIB/IIC T4 · Ex tb IIIC T135°C" },
      { label: "Gövde", value: "Çelik / Galvaniz" },
    ],
    tables: [{
      columns: ["Kod No", "Debi (m³/h)", "Basınç (Pa)", "Güç (kW)", "Koruma Sınıfı"],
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
    name: "ALBATROX W Ex-Proof Aksiyal Fan",
    zone: "1",
    image: `${U}/WhatsApp-Image-2026-05-04-at-14.29.48.jpeg`,
    summary:
      "Yüksek hava debisini düşük enerjiyle sağlayan, korozyona dayanıklı gövdeli tehlikeli alan tipi exproof aksiyal fan.",
    description:
      "ALBATROX W Ex-Proof Aksiyal Fan, patlayıcı gaz, buhar ve toz bulunan tehlikeli ortamlardaki hava sirkülasyonu için tasarlanmış bir sistemdir. ATEX direktiflerine uygun olup Zone 1, 2, 21 ve 22'de kullanılabilir; aksiyel tasarım yüksek hava debisini düşük enerji ile sağlar.\n\nRafineriler, kimya tesisleri, boya üretim alanları, LPG istasyonları ve maden sahalarında uygulanır. Korozyona dayanıklı gövde ve Ex-proof motor kıvılcım oluşumunu engeller; optimize kanat geometrisi maksimum akış ve minimum ses sağlar. Bakım ihtiyacı minimum düzeydedir.",
    applications: ["Rafineriler", "Kimya tesisleri", "Boya üretim alanları", "LPG dolum istasyonları", "Maden sahaları", "Exproof gereksinimi olan tüm endüstriyel ortamlar"],
    specs: [
      { label: "Marka / Model", value: "ALBATROX W Serisi" },
      { label: "Fan Tipi", value: "Ex-Proof Aksiyel Fan" },
      { label: "Ex Koruma", value: "Ex d IIB T4 / Ex tb IIIC T135°C" },
      { label: "Çalışma Ortamı", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Koruma Sınıfı", value: "IP55 / IP66 (ops.)" },
      { label: "Çalışma Sıcaklığı", value: "-20°C / +60°C" },
    ],
    tables: [{
      columns: ["Kod No", "Çap (mm)", "Debi (m³/h)", "Basınç (Pa)", "Güç (kW)", "Devir (RPM)"],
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
    name: "ALBATROX R Aksiyal Çatı Tipi Fan",
    zone: "genel",
    image: `${U}/WhatsApp-Image-2026-05-04-at-14.29.49.jpeg`,
    summary:
      "Endüstriyel ve ticari yapılarda çatı üzerinden etkin hava tahliyesi sağlayan, enerji verimli ve sessiz aksiyal çatı tipi fan.",
    description:
      "ALBATROX R Aksiyal Çatı Tipi Fan, endüstriyel ve ticari yapılarda çatı üzerinden etkin hava tahliyesi sağlamak amacıyla geliştirilmiş yüksek performanslı bir havalandırma çözümüdür.\n\nAksiyal fan teknolojisi, dayanıklı gövde yapısı ve optimize edilmiş kanat tasarımı ile enerji verimliliği ve düşük ses seviyesinde çalışır. Fabrikalar, depo alanları, alışveriş merkezleri, otoparklar, üretim tesisleri ve endüstriyel binalarda farklı çap ve kapasite seçenekleriyle kullanıma uygundur.",
    applications: ["Fabrikalar", "Depo alanları", "Alışveriş merkezleri", "Otoparklar", "Üretim tesisleri", "Endüstriyel binalar"],
    specs: [
      { label: "Marka / Model", value: "ALBATROX R Serisi" },
      { label: "Fan Tipi", value: "Aksiyal Çatı Tipi Fan" },
      { label: "Koruma Sınıfı", value: "IP55 / IP66 (ops.)" },
      { label: "Gövde", value: "Elektrostatik boyalı / galvaniz çelik" },
      { label: "Gerilim / Frekans", value: "220–400V · 50/60 Hz" },
      { label: "Çalışma Sıcaklığı", value: "-20°C / +60°C" },
    ],
    tables: [{
      columns: ["Kod No", "Çap (mm)", "Basınç (Pa)", "Güç (kW)", "Devir (RPM)"],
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

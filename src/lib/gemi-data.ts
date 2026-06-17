/**
 * Gemi Malzemeleri — kaynak: adanex.com.tr ürün sayfaları (birebir).
 * Yapı emt-data.ts / spiral-data.ts ile aynı. `image` kaynak (uzak) URL'dir;
 * products.ts yerel PNG'ye çevirir.
 */
import type { ProductTable } from "./product-tables";

export type GemiEntry = {
  name: string;
  zone: "0" | "1" | "2" | "genel";
  image: string;
  summary: string;
  description: string;
  applications: string[];
  specs: { label: string; value: string }[];
  tables: ProductTable[];
};

const U = "https://www.adanex.com.tr/wp-content/uploads";
const THREADS = "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228";

export const gemiOrder: string[] = [
  "ip56-caretta-bigayt-armatur",
  "ip56-caretta-anahtar-vaviyen-komitator",
  "ip56-caretta-buat",
  "ip56-caretta-priz",
  "emc-ip68-pirinc-kablo-rakor-nikel",
  "ip55-kelepceli-pirinc-kablo-rakor",
  "ip55-normal-pirinc-kablo-rakor",
  "topraklamali-pirinc-kablo-rakor",
  "pirinc-kortapa",
];

export const gemiData: Record<string, GemiEntry> = {
  "ip56-caretta-bigayt-armatur": {
    name: "IP-56 Caretta Pirinç & Alüminyum Bigayt Armatür",
    zone: "genel",
    image: `${U}/2025/12/IP-56-Caretta-Pirinc-Aluminyum-Bigayt-Anahtar.png`,
    summary:
      "Tuzlu su ve dış ortam etkilerine dayanıklı, pirinç/alüminyum gövdeli; gemi ve ağır sanayi için IP-56 korumalı bigayt aydınlatma armatürü.",
    description:
      "IP-56 Caretta Pirinç & Alüminyum Bigayt Armatür, endüstriyel aydınlatma çözümleri arasında yüksek dayanım gerektiren uygulamalar için geliştirilmiş özel bir armatür tipidir. Gövdesindeki MS-58 pirinç, nikel kaplama ve alüminyum bileşimi sayesinde uzun ömürlü ve çevresel etkilerden minimum etkilenen bir yapı sunar. Tuzlu su, petrol türevleri ve kimyasal etkilere yüksek direnç sağlayarak gemi, tersane, fabrika ve ağır sanayi alanlarında güvenle kullanılır.\n\nIP-56 koruma sınıfı ürünü yoğun toz, su sıçraması ve dış etmenlere karşı güvenli kılar; hem kapalı hem açık alanlarda dayanıklı bir aydınlatma elemanıdır. -40°C ile +80°C arasında verimli çalışır ve çeşitli diş standartlarıyla geniş bağlantı uyumluluğu sunar.",
    applications: ["Gemi ve tersane uygulamaları", "Ağır sanayi tesisleri", "Marin ve dış ortam aydınlatma", "Zorlu koşullarda endüstriyel aydınlatma"],
    specs: [
      { label: "Hammadde", value: "Pirinç (MS58) / Alüminyum (AL)" },
      { label: "Standart", value: "DIN 89267" },
      { label: "Sızdırmazlık", value: "IP 56" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Voltaj", value: "220 V" },
      { label: "Kontak Kapasitesi", value: "16 A · 2 Faz + 1 Mp" },
    ],
    tables: [{
      columns: ["Kod No", "Malzeme Cinsi", "Kablo Çapı Min (mm)", "Kablo Çapı Max (mm)", "Ampul – Duy"],
      rows: [
        ["RAG.05.701", "Pirinç", "5,0", "11,0", "75 Watt – E27"],
        ["RAG.05.702", "Alüminyum", "5,0", "11,0", "75 Watt – E27"],
      ],
    }],
  },
  "ip56-caretta-anahtar-vaviyen-komitator": {
    name: "IP-56 Caretta Pirinç Anahtar / Vaviyen / Komitatör",
    zone: "genel",
    image: `${U}/2025/12/IP-56-Caretta-Pirinc-Anahtar-Vaviyen-Komitator.png`,
    summary:
      "Toz, su sıçraması ve neme karşı IP-56 korumalı, MS-58 pirinç gövdeli; gemi ve ağır hizmet ortamları için anahtar / vaviyen / komitatör grubu.",
    description:
      "IP-56 Caretta Pirinç Anahtar / Vaviyen / Komitatör, zorlu endüstriyel koşullarda kullanılmak üzere tasarlanmış yüksek dayanımlı bir anahtar grubudur. MS-58 pirinç ve nikel kaplama gövde hem mekanik dayanıklılık hem de uzun ömürlü koruma sağlar.\n\nIP-56 koruma sınıfı ürünü toza, su sıçramalarına, nemli ortamlara ve kimyasal etkilere karşı dirençli kılar; -40°C ile +80°C arasında güvenle çalışır. PG, metrik, NPT ve GAS diş seçenekleri sayesinde birçok endüstriyel uygulamaya sorunsuz entegre edilir.",
    applications: ["Gemi uygulamaları ve tersaneler", "Ağır hizmet alanları", "Endüstriyel tesisler", "Dış ortam kullanımı"],
    specs: [
      { label: "Hammadde", value: "MS-58 Pirinç & Nikel / Alüminyum" },
      { label: "Sızdırmazlık", value: "IP 56" },
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Kod No", "Tip", "Kablo Çapı Min (mm)", "Kablo Çapı Max (mm)"],
      rows: [
        ["ADA.05.601", "Tek Çıkış", "7,0", "12,0"], ["ADA.05.602", "Tek Çıkış", "10,0", "14,0"],
        ["ADA.05.603", "Çift Çıkışlı", "7,0", "12,0"], ["ADA.05.604", "Çift Çıkışlı", "10,0", "14,0"],
        ["ADA.05.605", "Çift Çıkışlı", "7,0", "12,0"], ["ADA.05.606", "Çift Çıkışlı", "10,0", "14,0"],
      ],
    }],
  },
  "ip56-caretta-buat": {
    name: "IP-56 Caretta Pirinç Buat",
    zone: "genel",
    image: `${U}/2025/12/IP-56-Caretta-Pirinc-Buat.png`,
    summary:
      "Nem, tuzlu su ve darbeye dayanıklı MS-58 pirinç gövdeli; 1–8 çıkış seçenekli, gemi ve marin ortamlar için IP-56 korumalı bağlantı buatı.",
    description:
      "IP-56 Caretta Pirinç Buat, zorlu endüstriyel ortamlarda güvenilir bağlantı sağlamak için tasarlanmış dayanıklı bir buat çözümüdür. MS-58 pirinç ve nikel kaplama gövde uzun süreli korozyon direnci sunar ve dış etkenlere karşı yüksek dayanıklılık sağlar.\n\nNem, tuzlu su, darbe, kimyasal maddeler ve sıcaklık değişimlerinde üstün performans gösterir; IP-56 yapısıyla toza ve güçlü su sıçramalarına karşı güvenli kullanım sunar. Ağır sanayi, gemi inşa, marin ortamlar, petrokimya, enerji santralleri ve liman yapılarında tercih edilir.",
    applications: ["Ağır sanayi", "Gemi inşa sektörleri", "Marin ortamlar", "Petrokimya tesisleri", "Enerji santralleri", "Liman yapıları"],
    specs: [
      { label: "Hammadde", value: "MS-58 Pirinç & Nikel Kaplama" },
      { label: "Sızdırmazlık", value: "IP 56" },
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Kod No", "Çıkış", "Kablo Çapı Min (mm)", "Kablo Çapı Max (mm)"],
      rows: [
        ["ADA.05.576 / 576 L", "1 Çıkışlı", "7", "12"], ["ADA.05.577 / 577 L", "2 Çıkışlı", "7", "12"],
        ["ADA.05.585 / 585 L", "2 Çıkışlı", "7", "12"], ["ADA.05.578 / 578 L", "2 Çıkışlı", "7", "12"],
        ["ADA.05.579 / 579 L", "3 Çıkışlı", "7", "12"], ["ADA.05.580 / 580 L", "4 Çıkışlı", "7", "12"],
        ["ADA.05.581", "5 Çıkışlı", "8", "15"], ["ADA.05.582", "6 Çıkışlı", "8", "15"],
        ["ADA.05.583", "7 Çıkışlı", "8", "15"], ["ADA.05.584", "8 Çıkışlı", "8", "15"],
      ],
    }],
  },
  "ip56-caretta-priz": {
    name: "IP-56 Caretta Pirinç Priz",
    zone: "genel",
    image: `${U}/2025/12/IP-56-Caretta-Pirinc-Priz.png`,
    summary:
      "Toz, su ve yağa karşı IP-56 korumalı, MS-58 pirinç gövdeli; gemi ve ağır hizmet ortamları için dayanıklı endüstriyel priz.",
    description:
      "IP-56 Caretta Pirinç Priz, zorlu ortam koşullarında güvenilir enerji bağlantısı sunmak için tasarlanmış dayanıklı bir endüstriyel priz çözümüdür. MS-58 pirinç ve nikel kaplama gövde yüksek mekanik dayanım, uzun ömür ve korozyon direnci sağlar. Güçlendirilmiş tasarımı ve yüksek sızdırmazlık standardı ile toz, su, yağ ve çevresel faktörlere karşı maksimum koruma sunar.\n\nBağlantı bölümleri uluslararası diş normlarına uygundur; PG, metrik, NPT ve GAS standartlarıyla farklı kablo rakorlarına entegre olur. -40°C ile +80°C arasında hem iç hem dış mekânda stabil performans sergiler.",
    applications: ["Gemi, tersane ve marin uygulamaları", "Endüstriyel tesisler", "Ağır hizmet ortamları", "Zorlu koşullarda enerji bağlantısı"],
    specs: [
      { label: "Hammadde", value: "Pirinç / Metal Gövde (MS-58)" },
      { label: "Sızdırmazlık", value: "IP 56" },
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Kod No", "Tip", "Kablo Çapı Min (mm)", "Kablo Çapı Max (mm)"],
      rows: [
        ["ADA.05.653", "1 Çıkışlı", "7", "12"], ["ADA.05.654", "1 Çıkışlı", "10", "14"],
        ["ADA.05.655", "1 Çıkışlı", "7", "12"], ["ADA.05.656", "1 Çıkışlı", "10", "14"],
        ["ADA.05.651", "2 Çıkışlı", "7", "12"], ["ADA.05.652 L", "2 Çıkışlı", "10", "14"],
      ],
    }],
  },
  "emc-ip68-pirinc-kablo-rakor-nikel": {
    name: "EMC IP-68 Süper Etanj Pirinç Kablo Rakor Nikel",
    zone: "genel",
    image: `${U}/2025/11/EMC-IP-68-Super-Etanj-Pirinc-Kablo-Rakor-Nikel.png`,
    summary:
      "Kablo ekranıyla tam yüzey temas kurarak EMC koruması sağlayan, IP-68 tam sızdırmaz, denizcilik sertifikalı nikel kaplı pirinç kablo rakoru.",
    description:
      "EMC IP-68 Süper Etanj Pirinç Kablo Rakor Nikel, elektromanyetik parazitlere (EMC) karşı üstün koruma sağlayan ve IP-68 seviyesinde tam sızdırmazlık sunan profesyonel bir kablo rakoru çözümüdür. Pirinç gövde ve nikel kaplama ağır endüstriyel ortamlarda yüksek mekanik dayanım, uzun ömür ve korozyon direnci sağlar.\n\nEMC yapısı kablonun ekranlama örgüsü ile tam yüzey temas kurarak elektromanyetik girişimleri engeller. IP-68 sızdırmazlık seviyesi toza, suya, neme ve dış etkilere karşı maksimum dayanım sunar. Denizcilik ve liman uygulamaları, otomasyon, sinyal/haberleşme kabloları ve robotik sistemlerde güvenle kullanılır.",
    applications: ["Denizcilik ve liman uygulamaları", "Elektrik ve otomasyon panoları", "Telekom ekipmanları", "Makine otomasyonu ve sensör kutuları", "Dış ortam bağlantı kutuları"],
    specs: [
      { label: "IP Koruma", value: "IP-68" },
      { label: "Sertifika", value: "DNV-GL & UL" },
      { label: "Diş Normları", value: THREADS },
      { label: "Hammadde", value: "MS-58 Pirinç / Nikel" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Boy", "Kod No", "Kablo Çapı (mm)", "Montaj Çapı (mm)", "Diş Boyu (mm)"],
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
    name: "IP-55 Kelepçeli Pirinç Kablo Rakor",
    zone: "genel",
    image: `${U}/2025/11/IP-55-Kelepceli-Pirinc-Kablo-Rakor.png`,
    summary:
      "Kelepçeli sıkma yapısıyla kabloyu geniş yüzeyden kavrayan, titreşim ve çekmeye karşı gevşemeyen IP-55 korumalı pirinç kablo rakoru.",
    description:
      "IP-55 Kelepçeli Pirinç Kablo Rakor, elektrik panoları, makine bağlantı noktaları ve endüstriyel sistemlerde kabloların sağlam ve güvenli sabitlenmesi için tasarlanmış dayanıklı bir metal rakordur. Pirinç gövdesi, güçlü kelepçeli tutma mekanizması ve IP-55 koruması kabloyu mekanik yüklerden korur ve sıçrayan suya karşı güvenli çalışma sağlar.\n\nKelepçeli sıkma yapısı kabloyu geniş bir yüzeyden kavrayarak çekme, titreşim ve hareketli yüklerin bulunduğu ortamlarda gevşemeyi önler. Pirinç gövde plastik rakorlara göre çok daha yüksek mekanik dayanım, kimyasal ve darbe direnci sunar.",
    applications: ["Endüstriyel makine imalatı", "Motor ve pompa bağlantıları", "Elektrik ve otomasyon panoları", "Petrol, kimya ve proses tesisleri", "Titreşimli ve yüksek yük altında çalışan alanlar", "Gemi ve marin elektrik sistemleri"],
    specs: [
      { label: "Koruma Sınıfı", value: "IP-55" },
      { label: "Hammadde", value: "MS-58 Pirinç + Nikel + Paslanmaz" },
      { label: "Diş Normları", value: THREADS },
      { label: "Isı Dayanımı", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Boy", "Kod No", "Kablo Çapı (mm)", "Montaj Çapı (mm)", "Diş Boyu (mm)"],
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
    name: "IP-55 Normal Pirinç Kablo Rakor",
    zone: "genel",
    image: `${U}/2025/11/IP-55-Normal-Pirinc-Kablo-Rakor-1.png`,
    summary:
      "Standart sıkma mekanizmalı, yüksek mekanik dayanımlı; iç ve hafif dış ortam uygulamaları için IP-55 korumalı pirinç kablo rakoru.",
    description:
      "IP-55 Normal Pirinç Kablo Rakor, elektrik panolarında, makine bağlantı noktalarında ve endüstriyel kablolama hatlarında güvenli kablo sabitleme için tasarlanmış bir metal rakordur. Pirinç gövde yüksek mekanik dayanım sunar; IP-55 koruma sınıfı toza karşı sınırlı koruma ve her yönden su sıçramalarına dayanıklılık sağlar.\n\nHem iç ortam hem de hafif dış ortam uygulamalarında uzun ömürlü performans sunar. Titreşimli ve yoğun kablo hareketinin olduğu uygulamalarda stabil bağlantı sağlayan standart sıkma mekanizmasına sahiptir.",
    applications: ["Elektrik ve otomasyon panoları", "Makine gövdeleri ve şaseleri", "CNC, motor ve pompa bağlantıları", "Petrol, kimya ve proses tesisleri", "Hafif dış ortam ve sıçrama riski olan sanayi hatları", "Gemi ve marin elektrik sistemleri"],
    specs: [
      { label: "Koruma Sınıfı", value: "IP-55" },
      { label: "Hammadde", value: "MS-58 Pirinç & Nikel & Paslanmaz" },
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Kod No", "Kablo Çapı (mm)", "Montaj Çapı (mm)", "Diş Boyu (mm)"],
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
    name: "Topraklamalı Pirinç Kablo Rakor (Contalı-Contasız)",
    zone: "genel",
    image: `${U}/2025/11/Topraklamali-Pirinc-Kablo-Rakor-Contali-Contasiz.png`,
    summary:
      "Metal panolarda düşük dirençli topraklama ve güvenli kablo sabitleme sağlayan; contalı/contasız seçenekli nikel kaplı pirinç kablo rakoru.",
    description:
      "Topraklamalı Pirinç Kablo Rakoru (Contalı – Contasız), metal gövdeli panolarda, endüstriyel makine bağlantılarında ve topraklama gerektiren tesisatlarda güvenli kablo sabitleme ve iletkenlik için tasarlanmış yüksek performanslı bir sistemdir. MS-58 pirinç gövde, nikel kaplama ve üstün iletkenlik ile hem mekanik dayanım hem de düşük dirençli topraklama sunar.\n\nContalı versiyon dış ortam ve yüksek nemli alanlarda maksimum izolasyon sağlarken, contasız model iç ortam kullanımda hızlı montaj ve ekonomik avantaj sunar. Topraklama fonksiyonlu tasarımı metal panolarda elektriksel sürekliliği artırır.",
    applications: ["Metal elektrik panoları", "Makine ve otomasyon kabinleri", "Endüstriyel üretim hatları", "Kimya, petrol, proses tesisleri", "Topraklamanın zorunlu olduğu saha kutuları", "Gemi ve marin elektrik sistemleri"],
    specs: [
      { label: "Hammadde", value: "MS-58 Pirinç gövde · Nikel kaplama" },
      { label: "Diş Normları", value: THREADS },
      { label: "Norm", value: "DIN 89280 · VG 88812 · VG 88773" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Anma Ölçüsü", "Kod No", "C Standart Diş", "D Diş Boyu", "Kablo Çapı Max (A)", "Kablo Çapı Max (B)", "Ø Çapı Max"],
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
    name: "Pirinç Körtapa",
    zone: "genel",
    image: `${U}/2025/11/Pirinc-Kortapa.png`,
    summary:
      "Kullanılmayan kablo girişlerini güvenle körleyen; korozyon, titreşim ve ısı değişimine dayanıklı MS-58 pirinç kapama elemanı.",
    description:
      "Pirinç Körtapa, elektrik panolarında, makine gövdelerinde, bağlantı kutularında ve kullanılmayan kablo girişlerinde güvenli körleme sağlamak amacıyla üretilmiş dayanıklı bir metal kapama elemanıdır. MS-58 pirinç ve nikel içeriği yüksek mekanik dayanım sunar ve iç/dış ortam koşullarında güvenilir performans sağlar.\n\nKorozyona, titreşime, darbelere ve ısı değişimlerine dirençlidir; endüstriyel tesislerde, enerji dağıtım sistemlerinde ve ağır çalışma şartlarında uzun ömürlü çözüm sunar. Plastik kör tapalara göre çok daha sağlam, endüstriyel standartlara uygun bir çözümdür.",
    applications: ["Enerji ve otomasyon tesisleri", "Üretim hatları ve CNC makineleri", "Saha aydınlatma kutuları", "Enerji dağıtım sistemleri", "Gemi ve marin elektrik sistemleri"],
    specs: [
      { label: "Hammadde", value: "MS-58 Pirinç & Nikel" },
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Boy", "Kod No", "Montaj Çapı (mm)", "Ambalaj (Adet)"],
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

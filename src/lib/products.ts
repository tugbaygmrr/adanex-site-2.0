/**
 * Ürün kataloğu — 7 ana kategori + kategori altında ATEX bölgesine göre gruplanan ürünler.
 * Kaynak: adanex.com.tr kategori sayfalarından çıkarılan ürün listeleri.
 *
 * Zone mantığı (gaz ortamı):
 *  - "genel": Patlayıcı olmayan (Ex gerektirmeyen) genel endüstriyel alan.
 *  - "1": Zone 1 — patlayıcı ortam normal çalışmada ara sıra oluşur (Ex d / Ex e, 2G).
 *  - "2": Zone 2 — nadiren / kısa süreli oluşur (Ex ec, 3G).
 *  - "0": Zone 0 — sürekli patlayıcı ortam (Ex ia, 1G).
 */

import { kabloRakorDetails } from "./product-details";
import { kabloRakorTables, type ProductTable } from "./product-tables";
import { exproofOrder, exproofData } from "./exproof-data";
import { emtOrder, emtData } from "./emt-data";
import { spiralOrder, spiralData } from "./spiral-data";
import { fanOrder, fanData } from "./fan-data";
import { gemiOrder, gemiData } from "./gemi-data";
import { kanalOrder, kanalData } from "./kanal-data";
import type { Locale } from "@/i18n/config";
import { categoryTextEn, productTextEn, zoneInfoEn } from "./products.i18n";

export type Zone = "genel" | "0" | "1" | "2";

export type Spec = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  category: string; // kategori slug
  zone: Zone;
  image: string;
  summary: string;
  features: string[];
  specs: Spec[];
  /** Detay sayfası — Adanex ürün sayfasından alınan tam açıklama. */
  description?: string;
  /** Detay sayfası — kullanım alanları. */
  applications?: string[];
  /** Detay sayfası — ölçü / kod tabloları. */
  tables?: ProductTable[];
};

export type Category = {
  slug: string;
  title: string;
  short: string;
  /** Hero altındaki uzun tanıtım paragrafı (yoksa `short` kullanılır). */
  intro?: string;
  /** Ürünlerin üstündeki "Genel Bakış" metni — giriş cümlesi + paragraflar. */
  about?: { lead: string; body: string[] };
  /** Ürün kodu öneki — örn. "KR" → ADX-KR-01. Yoksa slug baş harflerinden türetilir. */
  codePrefix?: string;
  image: string;
  /** Hero görseli — verilirse hero'da çerçeveli olarak gösterilir (yoksa `image` yüzer kompozisyon). */
  heroImage?: string;
  /** Katalogdaki yaklaşık ürün sayısı — kart üzerinde "200+ Ürün" rozeti. */
  count: number;
  /** Harici (eski site) link — yerel sayfası henüz yoksa kullanılır */
  externalHref: string;
  /** Yerel kategori sayfası hazır mı? */
  ready: boolean;
};

/** Bölge meta — başlık, risk rengi, kısa açıklama. */
export const zoneInfo: Record<
  Zone,
  { label: string; category: string; color: string; tagline: string; description: string }
> = {
  genel: {
    label: "Genel Alan",
    category: "Ex'siz · Endüstriyel",
    color: "#01ACD3",
    tagline: "Patlayıcı olmayan ortam",
    description:
      "Patlama riski bulunmayan genel endüstriyel alanlarda kullanılan, IP korumalı standart ürünler. ATEX sertifikası gerektirmez.",
  },
  "0": {
    label: "Zone 0",
    category: "Kategori 1G · Ex ia",
    color: "#E5484D",
    tagline: "Sürekli patlayıcı ortam",
    description:
      "Patlayıcı gaz karışımının sürekli bulunduğu en yüksek riskli bölge. Yalnızca kendinden güvenli (Ex ia) ekipman kullanılır.",
  },
  "1": {
    label: "Zone 1–2",
    category: "Kategori 2G · Ex d / Ex e",
    color: "#F76808",
    tagline: "Zone 1 & 2 gaz ortamı",
    description:
      "Patlayıcı ortamın normal çalışmada zaman zaman (Zone 1) veya nadiren/kısa süreli (Zone 2) oluşabildiği bölgeler. ATEX II 2G işaretli, alev sızdırmaz (Ex d) ve artırılmış güvenlikli (Ex e) exproof ekipman kullanılır.",
  },
  "2": {
    label: "Zone 2",
    category: "Kategori 3G · Ex ec",
    color: "#46A758",
    tagline: "Nadiren / kısa süreli",
    description:
      "Patlayıcı ortamın normalde oluşmadığı, oluşsa da kısa sürdüğü düşük riskli bölge. Kıvılcım çıkarmayan (Ex ec) ekipman yeterlidir.",
  },
};

export const categories: Category[] = [
  {
    slug: "kablo-rakor",
    title: "Kablo Rakor ve Aksesuarları",
    short: "Kabloları güvenli ve sızdırmaz bağlayan dayanıklı rakor çözümleri.",
    intro:
      "Adanex kablo rakorları, zorlu endüstriyel ortamlarda maksimum güvenlik, sızdırmazlık ve mekanik dayanım sağlar. ATEX ve IECEx standartlarına uygun olarak üretilen rakorlarımız farklı kablo tipleri ve uygulamalar için geniş bir çözüm yelpazesi sunar.",
    codePrefix: "KR",
    about: {
      lead: "Kablo rakor ve aksesuarları, kabloları sağlam bağlayan güvenli, dayanıklı ve profesyonel endüstriyel çözümler sunar.",
      body: [
        "Kablo rakor ve aksesuarları, elektrik kablolarını güvenle sabitleyip tesisat boyunca korur. Yüksek sızdırmazlıkları kabloları dış etkenlerden; çekilme, bükülme ve titreşimden korur.",
        "Pirinç, nikel kaplama ve polyamid seçenekleri farklı dayanım seviyeleri sunar; IP koruma sınıflarıyla su ve toza karşı güvenlik sağlar. Exproof modeller patlayıcı ortamlarda güvenli kablo geçişi sunar.",
        "Adanex'in geniş ürün yelpazesi, uzun ömürlü ve yüksek performanslı çözümlerle endüstriyel projelerin ihtiyaçlarını karşılar ve tesis güvenliğini artırır.",
      ],
    },
    image: "/products/rakor-orig.png",
    heroImage: "/products/kablo-rakor-hero-v2.png",
    count: 200,
    externalHref: "https://www.adanex.com.tr/urun-kategori/kablo-rakor-ve-aksesuarlari/",
    ready: true,
  },
  {
    slug: "exproof-urunler",
    title: "Exproof Elektrik Malzemeleri",
    short: "Tehlikeli alanlar için ATEX belgeli patlama korumalı ürünler.",
    intro:
      "Adanex exproof elektrik malzemeleri; patlayıcı gaz ve toz ortamlarında güvenli aydınlatma, kontrol, bağlantı ve sinyalizasyon için ATEX ve IECEx standartlarına uygun sunulur. Armatürden buat kutusuna geniş bir ürün yelpazesi içerir.",
    codePrefix: "EX",
    about: {
      lead: "ATEX belgeli exproof ürünlerle tehlikeli alanlar için güvenli ve dayanıklı çözümler sunuyoruz.",
      body: [
        "Exproof ürünler, patlayıcı gaz ve toz bulunan tehlikeli alanlarda güvenli enerji aktarımı sağlar. ATEX standartlarına uygun tasarımları, yangın ve patlama riskini önemli ölçüde azaltır.",
        "Kimya tesisleri, rafineriler, petrol sahaları, gemi sanayi ve enerji santrallerinde yoğun kullanılır; sıcaklık, basınç ve darbelere karşı yüksek koruma sunar.",
        "Exproof armatür, junction box ve kablo giriş sistemleri kritik bölgelerde güvenli bağlantı kurar; sızdırmaz gövde ve özel contalar alev iletimini engeller.",
      ],
    },
    image: "/products/exproof-orig.png",
    heroImage: "/products/exproof-hero.png",
    count: 120,
    externalHref: "https://www.adanex.com.tr/urun-kategori/exproof-urunler/",
    ready: true,
  },
  {
    slug: "emt-boru",
    title: "EMT Boru ve Aksesuarları",
    short: "Dayanıklı galvaniz çelik boru ve bağlantı aksesuarları.",
    intro:
      "Adanex EMT boru ve aksesuarları; iç ve dış mekân elektrik tesisatlarında kabloları mekanik darbe ve dış etkenlere karşı korur. Borular, bağlantı elemanları, dirsek ve kelepçelerle eksiksiz bir tesisat sistemi sunar.",
    about: {
      lead: "Dayanıklı galvaniz çelik EMT boru ve aksesuarlarıyla güvenli, hızlı ve uzun ömürlü kablo koruma çözümleri sunuyoruz.",
      body: [
        "EMT (Electrical Metallic Tubing) boru, kabloları darbe, ezilme ve dış etkenlere karşı koruyan ince cidarlı galvaniz çelik borudur. Sıcak daldırma galvaniz kaplama iç ve dış yüzeyde korozyona karşı uzun ömür sağlar.",
        "Set‑vidalı (gegme) ve sıkıştırmalı bağlantı elemanları kaynak gerektirmeden hızlı montaj sunar; dirsek ve kelepçeler güzergâhın düzgün ve sağlam ilerlemesini sağlar. Ürünler EN 61386 ve UL 797 standartlarına uygundur.",
        "Ticari binalar, endüstriyel tesisler, otoparklar, depolar ve açık saha kablo güzergâhlarında yaygın olarak kullanılır ve güvenli bir elektrik altyapısı oluşturur.",
      ],
    },
    codePrefix: "EMT",
    image: "/products/emt-orig.png",
    heroImage: "/products/emt-hero-v9.png",
    count: 24,
    externalHref: "https://www.adanex.com.tr/urun-kategori/emt-boru-ve-aksesuarlari/",
    ready: true,
  },
  {
    slug: "spiral-boru",
    title: "Spiral Boru ve Aksesuarları",
    short: "Kabloları koruyan esnek ve dayanıklı spiral borular.",
    intro:
      "Adanex spiral boru ve aksesuarları; hareketli ve titreşimli hatlarda kabloları darbe, sürtünme ve dış etkenlere karşı korur. Polyamid, polypropylene ve galvaniz çelik borular, rakorlar ve kelepçelerle eksiksiz çözüm sunar.",
    about: {
      lead: "Esnek ve dayanıklı spiral borular, rakorlar ve aksesuarlarla güvenli, hızlı ve uzun ömürlü kablo koruma çözümleri sunuyoruz.",
      body: [
        "Spiral borular, hareketli makine aksamları ve titreşimli hatlarda kabloları aşınma, darbe ve sürtünmeye karşı korur. Polyamid (PA6) ve polypropylene (PP) modeller halojensiz ve alev yaymaz yapıdadır; galvaniz çelik ve PVC izoleli modeller ağır hizmet koşullarına dayanır.",
        "Geçmeli, döner/sabit dişli ve liquidtight rakorlar spiral boruları ekipmanlara sızdırmaz şekilde bağlar; klips ve kroşeler güzergâhı düzenli tutar. Ürünler UL94 ve EN 61386 standartlarına uygundur.",
        "Otomasyon sistemleri, tersaneler, raylı sistemler, otomotiv hatları ve ağır sanayi tesislerinde yaygın olarak kullanılır ve güvenli bir kablo altyapısı oluşturur.",
      ],
    },
    codePrefix: "SPR",
    image: "/products/spiral-orig.png",
    heroImage: "/products/spiral-hero-v3.png",
    count: 29,
    externalHref: "https://www.adanex.com.tr/urun-kategori/spiral-boru-ve-aksesuarlari/",
    ready: true,
  },
  {
    slug: "gemi-malzemeleri",
    title: "Gemi Malzemeleri",
    short: "Denizcilik için korozyona dayanıklı pirinç elektrik bağlantı ürünleri.",
    intro:
      "Adanex gemi malzemeleri; tuzlu su, nem ve titreşimin yoğun olduğu denizcilik ortamları için MS-58 pirinç gövdeli, IP-56/IP-68 korumalı armatür, anahtar, priz, buat ve kablo rakorları sunar.",
    about: {
      lead: "Tuzlu su ve zorlu deniz koşullarına dayanıklı pirinç gövdeli armatür, anahtar, priz, buat ve kablo rakorlarıyla güvenli denizcilik elektrik çözümleri sunuyoruz.",
      body: [
        "Gemi ve tersane elektrik tesisatları, tuzlu su ve nemin yoğun olduğu korozif bir ortamda çalışır. MS-58 pirinç gövde ve nikel kaplama, bu koşullarda yüksek mekanik dayanım ve uzun ömürlü korozyon direnci sağlar.",
        "Caretta serisi IP-56 korumalı bigayt armatür, anahtar/vaviyen, priz ve buatlar ile IP-55/IP-68 pirinç kablo rakorları, denizcilik standartlarına (DIN 89267, DNV-GL) uygun güvenli bağlantı sunar.",
        "Gemi inşa, tersaneler, marin ortamlar, liman yapıları ve ağır sanayi tesislerinde güvenli aydınlatma, kumanda ve kablo bağlantısı için tercih edilir.",
      ],
    },
    codePrefix: "GM",
    image: "/products/gemi-orig.png",
    heroImage: "/products/gemi-hero-v1.png",
    count: 9,
    externalHref: "https://www.adanex.com.tr/urun-kategori/gemi-malzemeleri/",
    ready: true,
  },
  {
    slug: "hareketli-kablo-kanallari",
    title: "Hareketli Kablo Kanalları",
    short: "Makinelerde kablo hareketini düzenleyen dayanıklı taşıyıcı kanallar.",
    intro:
      "Adanex hareketli kablo kanalları (enerji zinciri); hareketli makine eksenlerinde kabloları darbe, aşınma ve sürekli bükülmeye karşı korur. PA6, alüminyum ve çelik seçenekleriyle hafif, orta ve ağır seri taşıyıcılar sunar.",
    about: {
      lead: "Hafif, orta ve ağır seri hareketli kablo kanallarıyla dinamik makine eksenlerinde güvenli, uzun ömürlü ve düşük bakımlı kablo taşıma çözümleri sunuyoruz.",
      body: [
        "Hareketli kablo kanalları (enerji zincirleri), sürekli hareket eden makine bileşenlerinde kabloları ve hortumları kontrollü şekilde taşıyarak aşınma, sıkışma ve dış etkilerden korur. Polyamid 6 (PA6) modeller darbe ve titreşime, -40°C ile +105°C arası sıcaklığa dayanıklıdır.",
        "Açık, yarı kapalı ve kapalı tasarımlar ile hafif, orta ve ağır seri seçenekleri her yük ve hareket ihtiyacına çözüm üretir. Alüminyum çıtalı ve çelik (Tubiflex) modeller ağır sanayi koşullarında ekstra mukavemet sağlar.",
        "Makine imalatı, tersaneler, raylı sistemler, otomotiv hatları, otomasyon ve baskı-ambalaj makinelerinde güvenilir enerji iletim hatları için tercih edilir.",
      ],
    },
    codePrefix: "HKK",
    image: "/products/kanal-orig.png",
    heroImage: "/products/kanal-hero-v1.png",
    count: 7,
    externalHref: "https://www.adanex.com.tr/urun-kategori/hareketli-kablo-kanallari/",
    ready: true,
  },
  {
    slug: "exproof-fan",
    title: "Exproof Fan Grubu",
    short: "Patlayıcı ortamlar için güvenli ALBATROX exproof havalandırma fanları.",
    intro:
      "Adanex ALBATROX exproof fan grubu; patlayıcı gaz ve toz ortamlarında güvenli havalandırma için ATEX/IECEx uyumlu radyal, aksiyal, çatı ve kanal tipi fanlar sunar.",
    about: {
      lead: "ATEX/IECEx uyumlu ALBATROX exproof fanlarla tehlikeli alanlarda güvenli, verimli ve uzun ömürlü havalandırma çözümleri sunuyoruz.",
      body: [
        "Exproof fanlar, patlayıcı gaz ve toz ortamlarında kıvılcım oluşumunu engelleyen özel gövde ve motor yapısıyla güvenli hava sirkülasyonu ve tahliyesi sağlar. Radyal modeller yüksek basınç, aksiyal modeller yüksek debi sunar.",
        "Hücreli, kanal tipi, çatı tipi (yatay/dikey atışlı), kovan ve salyangoz tipi seçenekleriyle her tesis ihtiyacına çözüm üretir. Gövdeler çelik, galvaniz veya opsiyonel paslanmaz çelikten üretilir; Zone 1, 2, 21 ve 22 alanlarına uygundur.",
        "Kimya tesisleri, rafineriler, boya üretim alanları, LPG–CNG istasyonları ve maden sahalarında güvenli ve kesintisiz havalandırma için tercih edilir.",
      ],
    },
    codePrefix: "FAN",
    image: "/products/fan-orig.png",
    heroImage: "/products/fan-hero-v1.png",
    count: 9,
    externalHref: "https://www.adanex.com.tr/urun-kategori/exproof-fan/",
    ready: true,
  },
];

const RAKOR_IMG = "/products/rakor-orig.png";

/** Kablo Rakor kategorisi ürünleri. */
const kabloRakor: Product[] = [
  /* ---------------- GENEL ALAN — standart / IP korumalı ---------------- */
  {
    slug: "ip68-super-etanj-polyamid-kablo-rakor",
    name: "IP-68 Süper Etanj Polyamid Kablo Rakor",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Yüksek sızdırmazlık sınıfına sahip polyamid gövdeli kablo rakoru. Toz ve suya karşı IP-68 koruması ile nemli ve dış saha uygulamaları için idealdir.",
    features: ["IP-68 toz/su sızdırmazlığı", "UV dayanımlı polyamid gövde", "Geniş kablo çapı aralığı", "Vibrasyona karşı çözülmez yapı"],
    specs: [
      { label: "Malzeme", value: "Polyamid (PA6)" },
      { label: "Koruma Sınıfı", value: "IP-68" },
      { label: "Diş Ölçüsü", value: "PG / Metrik" },
      { label: "Kullanım Alanı", value: "Genel endüstriyel" },
    ],
  },
  {
    slug: "ip68-super-etanj-polyamid-ventilli-kablo-rakor",
    name: "IP-68 Süper Etanj Polyamid Ventilli Kablo Rakor",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Basınç dengeleme ventili sayesinde pano içi nem ve yoğuşmayı önleyen polyamid kablo rakoru. Sıcaklık değişimi yaşanan kapalı hacimler için uygundur.",
    features: ["Entegre basınç dengeleme ventili", "Yoğuşma ve nem kontrolü", "IP-68 sızdırmazlık", "Membran filtreli nefes alma"],
    specs: [
      { label: "Malzeme", value: "Polyamid (PA6)" },
      { label: "Koruma Sınıfı", value: "IP-68" },
      { label: "Özellik", value: "Basınç dengeleme ventilli" },
      { label: "Diş Ölçüsü", value: "Metrik" },
    ],
  },
  {
    slug: "ip68-super-etanj-pirinc-kablo-rakor-nikel",
    name: "IP-68 Süper Etanj Pirinç Kablo Rakor Nikel",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Nikel kaplı pirinç gövdeli, yüksek dayanımlı kablo rakoru. Korozyona dayanıklı yüzeyi ile ağır endüstriyel koşullarda uzun ömür sağlar.",
    features: ["Nikel kaplı pirinç gövde", "IP-68 sızdırmazlık", "Korozyon direnci", "Yüksek mekanik dayanım"],
    specs: [
      { label: "Malzeme", value: "Pirinç (nikel kaplı)" },
      { label: "Koruma Sınıfı", value: "IP-68" },
      { label: "Diş Ölçüsü", value: "PG / Metrik" },
      { label: "Yüzey", value: "Nikel kaplama" },
    ],
  },
  {
    slug: "ip68-waterproof-pirinc-kablo-rakor-nikel",
    name: "IP-68 Süper Etanj Waterproof Pirinç Kablo Rakor Nikel",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Su altı ve sürekli ıslak koşullar için tasarlanmış, çift contalı nikel kaplı pirinç kablo rakoru. Maksimum sızdırmazlık gerektiren uygulamalara yöneliktir.",
    features: ["Çift conta sızdırmazlık", "Su altı uygulamaya uygun", "Nikel kaplı pirinç gövde", "IP-68 koruma"],
    specs: [
      { label: "Malzeme", value: "Pirinç (nikel kaplı)" },
      { label: "Koruma Sınıfı", value: "IP-68 (Waterproof)" },
      { label: "Sızdırmazlık", value: "Çift conta" },
      { label: "Diş Ölçüsü", value: "Metrik" },
    ],
  },
  {
    slug: "ip55-kelepceli-pirinc-kablo-rakor",
    name: "IP-55 Kelepçeli Pirinç Kablo Rakor",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Kabloyu kelepçe ile mekanik olarak sabitleyen pirinç kablo rakoru. Çekme kuvvetine maruz kalan bağlantılarda kabloyu güvenle tutar.",
    features: ["Mekanik kelepçe tutuşu", "Çekme kuvvetine dayanım", "Pirinç gövde", "IP-55 koruma"],
    specs: [
      { label: "Malzeme", value: "Pirinç" },
      { label: "Koruma Sınıfı", value: "IP-55" },
      { label: "Özellik", value: "Kelepçeli kablo tutucu" },
      { label: "Diş Ölçüsü", value: "PG / Metrik" },
    ],
  },
  {
    slug: "ip55-normal-pirinc-kablo-rakor",
    name: "IP-55 Normal Pirinç Kablo Rakor",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Genel amaçlı, ekonomik pirinç kablo rakoru. Standart endüstriyel pano ve bağlantı kutusu uygulamaları için uygundur.",
    features: ["Standart pirinç gövde", "Ekonomik çözüm", "Kolay montaj", "IP-55 koruma"],
    specs: [
      { label: "Malzeme", value: "Pirinç" },
      { label: "Koruma Sınıfı", value: "IP-55" },
      { label: "Diş Ölçüsü", value: "PG / Metrik" },
      { label: "Kullanım Alanı", value: "Genel endüstriyel" },
    ],
  },
  {
    slug: "emc-ip68-pirinc-kablo-rakor-nikel",
    name: "EMC IP-68 Süper Etanj Pirinç Kablo Rakor Nikel",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Elektromanyetik girişimi (EMC) önleyen, kablo ekranını 360° temasla topraklayan nikel kaplı pirinç rakor. Frekans invertörü ve hassas ekipman hatlarında kullanılır.",
    features: ["360° EMC ekran teması", "Elektromanyetik girişim koruması", "IP-68 sızdırmazlık", "Nikel kaplı pirinç gövde"],
    specs: [
      { label: "Malzeme", value: "Pirinç (nikel kaplı)" },
      { label: "Koruma Sınıfı", value: "IP-68" },
      { label: "Özellik", value: "EMC ekran temaslı" },
      { label: "Diş Ölçüsü", value: "Metrik" },
    ],
  },
  {
    slug: "topraklamali-pirinc-kablo-rakor",
    name: "Topraklamalı Pirinç Kablo Rakor (Contalı-Contasız)",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Entegre topraklama terminali ile kablo ekranını veya zırhını güvenle topraklayan pirinç rakor. Contalı ve contasız seçenekleriyle sunulur.",
    features: ["Entegre topraklama terminali", "Contalı / contasız seçenek", "Pirinç gövde", "Güvenli ekran topraklaması"],
    specs: [
      { label: "Malzeme", value: "Pirinç" },
      { label: "Koruma Sınıfı", value: "IP-68" },
      { label: "Özellik", value: "Topraklama terminalli" },
      { label: "Seçenek", value: "Contalı / Contasız" },
    ],
  },
  {
    slug: "trafo-pirinc-kablo-rakor",
    name: "Trafo Pirinç Kablo Rakor (Wiping Brass Gland)",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Yağlı tip transformatör ve sızdırmazlık gerektiren özel uygulamalar için tasarlanmış pirinç kablo rakoru. Yağ sızdırmazlığı sağlayan özel conta yapısına sahiptir.",
    features: ["Yağ sızdırmaz yapı", "Transformatör uygulamaları", "Pirinç gövde", "Özel conta sistemi"],
    specs: [
      { label: "Malzeme", value: "Pirinç" },
      { label: "Kullanım Alanı", value: "Transformatör / yağlı tip" },
      { label: "Özellik", value: "Yağ sızdırmaz" },
      { label: "Diş Ölçüsü", value: "Metrik" },
    ],
  },
  {
    slug: "bwl-bwlx-zirhli-pirinc-kablo-rakor",
    name: "BWL & BWLX Zırhlı Pirinç Kablo Rakor",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Çelik tel zırhlı (SWA) kablolar için BWL ve BWLX tip pirinç rakorlar. Zırhı mekanik olarak kavrar ve topraklama sürekliliği sağlar.",
    features: ["SWA zırhlı kablo uyumu", "Mekanik zırh kavrama", "Topraklama sürekliliği", "Pirinç gövde"],
    specs: [
      { label: "Malzeme", value: "Pirinç" },
      { label: "Tip", value: "BWL / BWLX" },
      { label: "Kablo", value: "Çelik tel zırhlı (SWA)" },
      { label: "Diş Ölçüsü", value: "Metrik" },
    ],
  },
  {
    slug: "pirinc-kortapa",
    name: "Pirinç Körtapa",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Kullanılmayan rakor deliklerini kapatan pirinç kör tapa. Pano ve kutu sızdırmazlığını korur.",
    features: ["Sızdırmazlık koruması", "Pirinç gövde", "Çeşitli diş ölçüleri", "Kolay montaj"],
    specs: [
      { label: "Malzeme", value: "Pirinç" },
      { label: "Ürün Tipi", value: "Kör tapa (aksesuar)" },
      { label: "Diş Ölçüsü", value: "PG / Metrik" },
    ],
  },
  {
    slug: "polyamid-kortapa",
    name: "Polyamid Körtapa",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Kullanılmayan delikleri kapatan hafif ve korozyona dayanıklı polyamid kör tapa.",
    features: ["Hafif polyamid yapı", "Korozyona dayanıklı", "Ekonomik", "IP korumalı sızdırmazlık"],
    specs: [
      { label: "Malzeme", value: "Polyamid" },
      { label: "Ürün Tipi", value: "Kör tapa (aksesuar)" },
      { label: "Diş Ölçüsü", value: "Metrik" },
    ],
  },
  {
    slug: "polyamid-pano-havalandirma-tapasi",
    name: "IP-54 & IP-68 Polyamid Pano Havalandırma Tapası",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Pano içindeki basınç ve nemi dengeleyen havalandırma tapası. IP-54 ve IP-68 koruma sınıfı seçenekleriyle sunulur.",
    features: ["Nem ve basınç dengeleme", "Membran filtreli", "IP-54 / IP-68 seçenek", "Polyamid gövde"],
    specs: [
      { label: "Malzeme", value: "Polyamid" },
      { label: "Koruma Sınıfı", value: "IP-54 / IP-68" },
      { label: "Ürün Tipi", value: "Havalandırma tapası" },
    ],
  },
  {
    slug: "polyamid-paslanmaz-drenaj-tapasi",
    name: "IP-54 Polyamid & Paslanmaz Drenaj Tapası",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Pano tabanında biriken yoğuşma suyunu tahliye eden drenaj tapası. Polyamid ve paslanmaz çelik gövde seçenekleri mevcuttur.",
    features: ["Yoğuşma suyu tahliyesi", "Polyamid / paslanmaz seçenek", "IP-54 koruma", "Toz girişine kapalı"],
    specs: [
      { label: "Malzeme", value: "Polyamid / Paslanmaz çelik" },
      { label: "Koruma Sınıfı", value: "IP-54" },
      { label: "Ürün Tipi", value: "Drenaj tapası" },
    ],
  },
  {
    slug: "tp-kaucuk-kortapa",
    name: "Tp & Kauçuk Körtapa",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Esnek kauçuk yapısıyla deliklere geçmeli olarak takılan kör tapa. Pratik montaj ve sızdırmazlık sağlar.",
    features: ["Geçmeli montaj", "Esnek kauçuk yapı", "Sızdırmazlık", "Ekonomik aksesuar"],
    specs: [
      { label: "Malzeme", value: "Kauçuk / TP" },
      { label: "Ürün Tipi", value: "Kör tapa (aksesuar)" },
      { label: "Montaj", value: "Geçmeli" },
    ],
  },
  {
    slug: "pirinc-somun",
    name: "Pirinç Somun",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary: "Kablo rakorlarının panoya sabitlenmesinde kullanılan pirinç kontra somun.",
    features: ["Pirinç gövde", "Çeşitli diş ölçüleri", "Sağlam sabitleme", "Korozyon direnci"],
    specs: [
      { label: "Malzeme", value: "Pirinç" },
      { label: "Ürün Tipi", value: "Somun (aksesuar)" },
      { label: "Diş Ölçüsü", value: "PG / Metrik" },
    ],
  },
  {
    slug: "polyamid-somun",
    name: "Polyamid Somun",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary: "Hafif ve korozyona dayanıklı polyamid kontra somun.",
    features: ["Hafif polyamid yapı", "Korozyona dayanıklı", "Ekonomik", "Kolay montaj"],
    specs: [
      { label: "Malzeme", value: "Polyamid" },
      { label: "Ürün Tipi", value: "Somun (aksesuar)" },
      { label: "Diş Ölçüsü", value: "Metrik" },
    ],
  },
  {
    slug: "adaptor-reduksiyon-nipel",
    name: "Adaptör / Redüksiyon / Nipel",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Farklı diş ölçüleri arasında geçiş sağlayan adaptör, redüksiyon ve nipel grubu. Montaj esnekliği sunar.",
    features: ["Diş ölçüsü dönüştürme", "Pirinç gövde", "Geniş ölçü yelpazesi", "Montaj esnekliği"],
    specs: [
      { label: "Malzeme", value: "Pirinç" },
      { label: "Ürün Tipi", value: "Adaptör / redüksiyon / nipel" },
      { label: "Diş Ölçüsü", value: "PG / Metrik (dönüştürücü)" },
    ],
  },
  {
    slug: "epdm-rakor-kilifi",
    name: "EPDM Rakor Kılıfı",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Rakor bağlantısını dış etkenlerden koruyan esnek EPDM kılıf. UV ve hava koşullarına dayanıklıdır.",
    features: ["UV ve hava direnci", "Esnek EPDM malzeme", "Ek sızdırmazlık", "Kolay geçirme"],
    specs: [
      { label: "Malzeme", value: "EPDM" },
      { label: "Ürün Tipi", value: "Koruma kılıfı (aksesuar)" },
      { label: "Dayanım", value: "UV / hava koşulları" },
    ],
  },
  {
    slug: "topraklama-ekipmani",
    name: "Topraklama Ekipmanı",
    category: "kablo-rakor",
    zone: "genel",
    image: RAKOR_IMG,
    summary:
      "Kablo ekranı ve zırhının topraklanmasında kullanılan tamamlayıcı topraklama aksesuarları (pul, klips, terminal).",
    features: ["Güvenli topraklama", "Rakorlarla uyumlu", "İletken malzeme", "Çeşitli ölçüler"],
    specs: [
      { label: "Malzeme", value: "Pirinç / iletken" },
      { label: "Ürün Tipi", value: "Topraklama aksesuarı" },
      { label: "Kullanım", value: "Ekran / zırh topraklama" },
    ],
  },

  /* ---------------- ZONE 1 — Exproof rakorlar ---------------- */
  {
    slug: "exproof-zirhsiz-kablo-rakoru",
    name: "Exproof Zırhsız Kablo Rakoru",
    category: "kablo-rakor",
    zone: "1",
    image: RAKOR_IMG,
    summary:
      "Zırhsız kablolar için ATEX sertifikalı exproof kablo rakoru. Patlayıcı ortamlarda alev sızdırmaz bağlantı sağlar.",
    features: ["ATEX sertifikalı", "Alev sızdırmaz (Ex d) bağlantı", "Zırhsız kablo uyumu", "Toz/su sızdırmazlığı"],
    specs: [
      { label: "Malzeme", value: "Pirinç" },
      { label: "Ex İşareti", value: "Ex d / Ex e" },
      { label: "Bölge", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Kablo", value: "Zırhsız" },
    ],
  },
  {
    slug: "a2-exproof-zirhsiz-pirinc-kablo-rakor",
    name: "A2 Exproof Zırhsız Pirinç Kablo Rakor",
    category: "kablo-rakor",
    zone: "1",
    image: RAKOR_IMG,
    summary:
      "A2 tip, zırhsız kablolar için exproof pirinç kablo rakoru. İç ve dış conta ile çift sızdırmazlık sunar.",
    features: ["A2 tip exproof tasarım", "ATEX sertifikalı", "Çift conta sızdırmazlık", "Pirinç gövde"],
    specs: [
      { label: "Malzeme", value: "Pirinç" },
      { label: "Tip", value: "A2 (zırhsız)" },
      { label: "Ex İşareti", value: "Ex d / Ex e" },
      { label: "Bölge", value: "Zone 1 / 2 / 21 / 22" },
    ],
  },
  {
    slug: "exproof-zirhsiz-pirinc-kablo-rakor-spiral-tutuculu",
    name: "Exproof Zırhsız Pirinç Kablo Rakor Spiral Tutuculu",
    category: "kablo-rakor",
    zone: "1",
    image: RAKOR_IMG,
    summary:
      "Spiral koruma borusuna bağlantı için spiral tutuculu exproof pirinç rakor. Mekanik koruma gereken hatlarda kullanılır.",
    features: ["Spiral boru tutucu", "ATEX sertifikalı", "Ek mekanik koruma", "Pirinç gövde"],
    specs: [
      { label: "Malzeme", value: "Pirinç" },
      { label: "Özellik", value: "Spiral tutuculu" },
      { label: "Ex İşareti", value: "Ex d / Ex e" },
      { label: "Bölge", value: "Zone 1 / 2 / 21 / 22" },
    ],
  },
  {
    slug: "exproof-zirhsiz-pirinc-kablo-rakor",
    name: "Exproof Zırhsız Pirinç Kablo Rakor",
    category: "kablo-rakor",
    zone: "1",
    image: RAKOR_IMG,
    summary:
      "Zırhsız kablolar için standart exproof pirinç kablo rakoru. Geniş kablo çapı aralığında ATEX uyumlu bağlantı sağlar.",
    features: ["ATEX sertifikalı", "Geniş çap aralığı", "Pirinç gövde", "Alev sızdırmaz bağlantı"],
    specs: [
      { label: "Malzeme", value: "Pirinç" },
      { label: "Ex İşareti", value: "Ex d / Ex e" },
      { label: "Bölge", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Kablo", value: "Zırhsız" },
    ],
  },
  {
    slug: "e1w-exproof-zirhli-pirinc-kablo-rakor",
    name: "E1W Exproof Zırhlı Pirinç Kablo Rakor",
    category: "kablo-rakor",
    zone: "1",
    image: RAKOR_IMG,
    summary:
      "E1W tip, çelik tel zırhlı (SWA) kablolar için exproof pirinç rakor. Zırhı kavrar, topraklama ve sızdırmazlık sağlar.",
    features: ["E1W tip zırh kavrama", "ATEX sertifikalı", "Topraklama sürekliliği", "Çift conta"],
    specs: [
      { label: "Malzeme", value: "Pirinç" },
      { label: "Tip", value: "E1W (zırhlı)" },
      { label: "Ex İşareti", value: "Ex d / Ex e" },
      { label: "Kablo", value: "Çelik tel zırhlı (SWA)" },
    ],
  },
  {
    slug: "cwy-exproof-zirhli-pirinc-kablo-rakor",
    name: "CWY Exproof Zırhlı Pirinç Kablo Rakor",
    category: "kablo-rakor",
    zone: "1",
    image: RAKOR_IMG,
    summary:
      "CWY tip exproof zırhlı kablo rakoru. Dış conta ile ilave su sızdırmazlığı sağlayarak dış saha kullanımına uygundur.",
    features: ["CWY tip zırhlı tasarım", "Dış conta sızdırmazlığı", "ATEX sertifikalı", "Dış saha kullanımı"],
    specs: [
      { label: "Malzeme", value: "Pirinç" },
      { label: "Tip", value: "CWY (zırhlı)" },
      { label: "Ex İşareti", value: "Ex d / Ex e" },
      { label: "Kablo", value: "Çelik tel zırhlı (SWA)" },
    ],
  },
  {
    slug: "cw-exproof-zirhli-pirinc-kablo-rakor",
    name: "CW Exproof Zırhlı Pirinç Kablo Rakor",
    category: "kablo-rakor",
    zone: "1",
    image: RAKOR_IMG,
    summary:
      "CW tip exproof zırhlı kablo rakoru. Çelik tel zırhlı kablolarda mekanik tutuş ve topraklama sağlar.",
    features: ["CW tip zırh kavrama", "ATEX sertifikalı", "Topraklama sürekliliği", "Pirinç gövde"],
    specs: [
      { label: "Malzeme", value: "Pirinç" },
      { label: "Tip", value: "CW (zırhlı)" },
      { label: "Ex İşareti", value: "Ex d / Ex e" },
      { label: "Kablo", value: "Çelik tel zırhlı (SWA)" },
    ],
  },
  {
    slug: "agir-hizmet-spiral-boru-pirinc-kablo-rakor",
    name: "Ağır Hizmet Kablo Tutuculu Spiral Boru Pirinç Kablo Rakor",
    category: "kablo-rakor",
    zone: "1",
    image: RAKOR_IMG,
    summary:
      "Ağır hizmet koşulları için kablo tutuculu, spiral boru bağlantılı exproof pirinç rakor. Yüksek mekanik dayanım sunar.",
    features: ["Ağır hizmet tasarımı", "Kablo tutuculu", "Spiral boru bağlantısı", "ATEX sertifikalı"],
    specs: [
      { label: "Malzeme", value: "Pirinç" },
      { label: "Özellik", value: "Kablo tutuculu / spiral bağlantılı" },
      { label: "Ex İşareti", value: "Ex d / Ex e" },
      { label: "Bölge", value: "Zone 1 / 2 / 21 / 22" },
    ],
  },
  {
    slug: "exproof-kortapa-pirinc-nikel",
    name: "Exproof Körtapa Pirinç Nikel",
    category: "kablo-rakor",
    zone: "1",
    image: RAKOR_IMG,
    summary:
      "Patlayıcı ortamlarda kullanılmayan delikleri kapatan ATEX sertifikalı nikel kaplı pirinç kör tapa.",
    features: ["ATEX sertifikalı", "Nikel kaplı pirinç", "Alev sızdırmaz kapatma", "Korozyon direnci"],
    specs: [
      { label: "Malzeme", value: "Pirinç (nikel kaplı)" },
      { label: "Ürün Tipi", value: "Exproof kör tapa" },
      { label: "Ex İşareti", value: "Ex d / Ex e" },
      { label: "Bölge", value: "Zone 1 / 2 / 21 / 22" },
    ],
  },
  {
    slug: "exproof-pirinc-nikel-reduksiyon-adaptor",
    name: "Exproof Pirinç Nikel Redüksiyon ve Adaptör",
    category: "kablo-rakor",
    zone: "1",
    image: RAKOR_IMG,
    summary:
      "Patlayıcı ortam montajlarında diş ölçüsü dönüşümü sağlayan ATEX sertifikalı nikel kaplı pirinç redüksiyon ve adaptör.",
    features: ["ATEX sertifikalı", "Diş ölçüsü dönüştürme", "Nikel kaplı pirinç", "Alev sızdırmaz"],
    specs: [
      { label: "Malzeme", value: "Pirinç (nikel kaplı)" },
      { label: "Ürün Tipi", value: "Exproof redüksiyon / adaptör" },
      { label: "Ex İşareti", value: "Ex d / Ex e" },
      { label: "Bölge", value: "Zone 1 / 2 / 21 / 22" },
    ],
  },
  {
    slug: "exproof-polyamid-kablo-rakor",
    name: "Exproof Polyamid Kablo Rakor",
    category: "kablo-rakor",
    zone: "1",
    image: RAKOR_IMG,
    summary:
      "Hafif yapısıyla öne çıkan ATEX sertifikalı polyamid exproof kablo rakoru. Korozif ortamlarda metal alternatifi olarak kullanılır.",
    features: ["ATEX sertifikalı", "Hafif polyamid gövde", "Korozyona dayanıklı", "Ex e artırılmış güvenlik"],
    specs: [
      { label: "Malzeme", value: "Polyamid" },
      { label: "Ex İşareti", value: "Ex e" },
      { label: "Bölge", value: "Zone 1 / 2 / 21 / 22" },
      { label: "Kablo", value: "Zırhsız" },
    ],
  },
  {
    slug: "exproof-polyamid-kortapa",
    name: "Exproof Polyamid Körtapa",
    category: "kablo-rakor",
    zone: "1",
    image: RAKOR_IMG,
    summary:
      "Patlayıcı ortamlarda kullanılmayan delikleri kapatan ATEX sertifikalı hafif polyamid kör tapa.",
    features: ["ATEX sertifikalı", "Hafif polyamid yapı", "Korozyona dayanıklı", "Sızdırmaz kapatma"],
    specs: [
      { label: "Malzeme", value: "Polyamid" },
      { label: "Ürün Tipi", value: "Exproof kör tapa" },
      { label: "Ex İşareti", value: "Ex e" },
      { label: "Bölge", value: "Zone 1 / 2 / 21 / 22" },
    ],
  },
];

/** Gerçek Adanex ürün görselleri — kaynak: adanex.com.tr/wp-content/uploads/2025/11 */
const ADX_UPLOADS = "https://www.adanex.com.tr/wp-content/uploads/2025/11";
const kabloRakorImages: Record<string, string> = {
  "ip68-super-etanj-polyamid-kablo-rakor": `${ADX_UPLOADS}/DSC00328.png`,
  "ip68-super-etanj-polyamid-ventilli-kablo-rakor": `${ADX_UPLOADS}/DSC00329.png`,
  "ip68-super-etanj-pirinc-kablo-rakor-nikel": `${ADX_UPLOADS}/IP-68-Super-Etanj-Pirinc-Kablo-Rakor-Nikel-4.png`,
  "ip68-waterproof-pirinc-kablo-rakor-nikel": `${ADX_UPLOADS}/IP-68-Super-Etanj-Waterproof-Pirinc-Kablo-Rakor-Nikel.png`,
  "ip55-kelepceli-pirinc-kablo-rakor": `${ADX_UPLOADS}/IP-55-Kelepceli-Pirinc-Kablo-Rakor.png`,
  "ip55-normal-pirinc-kablo-rakor": `${ADX_UPLOADS}/IP-55-Normal-Pirinc-Kablo-Rakor-1.png`,
  "emc-ip68-pirinc-kablo-rakor-nikel": `${ADX_UPLOADS}/EMC-IP-68-Super-Etanj-Pirinc-Kablo-Rakor-Nikel.png`,
  "topraklamali-pirinc-kablo-rakor": `${ADX_UPLOADS}/Topraklamali-Pirinc-Kablo-Rakor-Contali-Contasiz.png`,
  "trafo-pirinc-kablo-rakor": `${ADX_UPLOADS}/Wiping-Trafo-Pirinc-Kablo-Rakor.png`,
  "bwl-bwlx-zirhli-pirinc-kablo-rakor": `${ADX_UPLOADS}/BWL-BWLX-Zirhli-Pirinc-Kablo-Rakor.png`,
  "pirinc-kortapa": `${ADX_UPLOADS}/Pirinc-Kortapa.png`,
  "polyamid-kortapa": `${ADX_UPLOADS}/polyamid-kortapa.png`,
  "polyamid-pano-havalandirma-tapasi": `${ADX_UPLOADS}/IP-54-IP-68-Polyamid-Pano-Havalandirma-Tapasi.png`,
  "polyamid-paslanmaz-drenaj-tapasi": `${ADX_UPLOADS}/IP-54-Polyamid-Paslanmaz-Pano-Drenaj-Tapasi.png`,
  "tp-kaucuk-kortapa": `${ADX_UPLOADS}/kaucuk.png`,
  "pirinc-somun": `${ADX_UPLOADS}/Pirinc-Somun.png`,
  "polyamid-somun": `${ADX_UPLOADS}/polyamid-somun.png`,
  "adaptor-reduksiyon-nipel": `${ADX_UPLOADS}/Adaptor-Reduksiyon-Nipel.png`,
  "epdm-rakor-kilifi": `${ADX_UPLOADS}/EPDM-Rakor-Kilifi.png`,
  "topraklama-ekipmani": `${ADX_UPLOADS}/Topraklama-Ekipmani.png`,
  "exproof-zirhsiz-kablo-rakoru": `${ADX_UPLOADS}/Exproof-Zirhsiz-Kablo-Rakoru2.png`,
  "a2-exproof-zirhsiz-pirinc-kablo-rakor": `${ADX_UPLOADS}/A2-Exproof-Zirhsiz-Pirinc-Kablo-Rakor-2.png`,
  "exproof-zirhsiz-pirinc-kablo-rakor-spiral-tutuculu": `${ADX_UPLOADS}/Exproof-Zirhsiz-Pirinc-Kablo-Rakor-Spiral-Tutuculu2.png`,
  "exproof-zirhsiz-pirinc-kablo-rakor": `${ADX_UPLOADS}/Exproof-Zirhsiz-Pirinc-Kablo-Rakor2.png`,
  "e1w-exproof-zirhli-pirinc-kablo-rakor": `${ADX_UPLOADS}/E1W-Exproof-Zirhli-Pirinc-Kablo-Rakor2.png`,
  "cwy-exproof-zirhli-pirinc-kablo-rakor": `${ADX_UPLOADS}/CWY-Exproof-Zirhli-Pirinc-Kablo-Rakor.png`,
  "cw-exproof-zirhli-pirinc-kablo-rakor": `${ADX_UPLOADS}/CW-Exproof-Zirhli-Pirinc-Kablo-Rakor2.png`,
  "agir-hizmet-spiral-boru-pirinc-kablo-rakor": `${ADX_UPLOADS}/Agir-Hizmet-Kablo-Tutuculu-Spiral-Boru-Pirinc-Kablo-Rakor2.png`,
  "exproof-kortapa-pirinc-nikel": `${ADX_UPLOADS}/Exproof-Kortapa-Pirinc-Nikel.png`,
  "exproof-pirinc-nikel-reduksiyon-adaptor": `${ADX_UPLOADS}/Exproof-Pirinc-Nikel-Reduksiyon-Ve-Adaptor.png`,
  "exproof-polyamid-kablo-rakor": `${ADX_UPLOADS}/Exproof-Polyamid-Kablo-Rakor.png`,
  "exproof-polyamid-kortapa": `${ADX_UPLOADS}/Exproof-Polyamid-Kortapa.png`,
};

const exproofUrunler: Product[] = exproofOrder.map((slug) => {
  const d = exproofData[slug];
  return {
    slug,
    name: d.name,
    category: "exproof-urunler",
    zone: d.zone,
    image: d.image,
    summary: d.summary,
    features: [],
    description: d.description,
    applications: d.applications,
    specs: d.specs,
    ...(d.tables.length ? { tables: d.tables } : {}),
  };
});

const emtUrunler: Product[] = emtOrder.map((slug) => {
  const d = emtData[slug];
  return {
    slug,
    name: d.name,
    category: "emt-boru",
    zone: d.zone,
    image: `/products/emt/v2/${slug}.png`,
    summary: d.summary,
    features: [],
    description: d.description,
    applications: d.applications,
    specs: d.specs,
    ...(d.tables.length ? { tables: d.tables } : {}),
  };
});

const spiralUrunler: Product[] = spiralOrder.map((slug) => {
  const d = spiralData[slug];
  return {
    slug,
    name: d.name,
    category: "spiral-boru",
    zone: d.zone,
    image: `/products/spiral/${slug}.png`,
    summary: d.summary,
    features: [],
    description: d.description,
    applications: d.applications,
    specs: d.specs,
    ...(d.tables.length ? { tables: d.tables } : {}),
  };
});

const fanUrunler: Product[] = fanOrder.map((slug) => {
  const d = fanData[slug];
  return {
    slug,
    name: d.name,
    category: "exproof-fan",
    zone: d.zone,
    image: `/products/fan/${slug}.png`,
    summary: d.summary,
    features: [],
    description: d.description,
    applications: d.applications,
    specs: d.specs,
    ...(d.tables.length ? { tables: d.tables } : {}),
  };
});

const gemiUrunler: Product[] = gemiOrder.map((slug) => {
  const d = gemiData[slug];
  return {
    slug,
    name: d.name,
    category: "gemi-malzemeleri",
    zone: d.zone,
    image: `/products/gemi/${slug}.png`,
    summary: d.summary,
    features: [],
    description: d.description,
    applications: d.applications,
    specs: d.specs,
    ...(d.tables.length ? { tables: d.tables } : {}),
  };
});

const kanalUrunler: Product[] = kanalOrder.map((slug) => {
  const d = kanalData[slug];
  return {
    slug,
    name: d.name,
    category: "hareketli-kablo-kanallari",
    zone: d.zone,
    image: `/products/kanal/${slug}.png`,
    summary: d.summary,
    features: [],
    description: d.description,
    applications: d.applications,
    specs: d.specs,
    ...(d.tables.length ? { tables: d.tables } : {}),
  };
});

export const productsByCategorySlug: Record<string, Product[]> = {
  "exproof-urunler": exproofUrunler,
  "emt-boru": emtUrunler,
  "spiral-boru": spiralUrunler,
  "exproof-fan": fanUrunler,
  "gemi-malzemeleri": gemiUrunler,
  "hareketli-kablo-kanallari": kanalUrunler,
  "kablo-rakor": kabloRakor.map((p) => {
    const d = kabloRakorDetails[p.slug];
    return {
      ...p,
      image: kabloRakorImages[p.slug] ?? p.image,
      ...(d
        ? {
            description: d.description,
            applications: d.applications,
            specs: d.specs.length ? d.specs : p.specs,
          }
        : {}),
      ...(kabloRakorTables[p.slug] ? { tables: kabloRakorTables[p.slug] } : {}),
    };
  }),
};

export const allProducts: Product[] = Object.values(productsByCategorySlug).flat();

/* ------------------------------------------------------------------ */
/* Locale-aware erişimciler — EN'de products.i18n overlay'i uygulanır  */
/* ------------------------------------------------------------------ */

function localizeCategory(cat: Category, locale: Locale): Category {
  if (locale === "tr") return cat;
  const t = categoryTextEn[cat.slug];
  if (!t) return cat;
  return {
    ...cat,
    title: t.title,
    short: t.short,
    ...(t.intro ? { intro: t.intro } : {}),
    ...(t.about ? { about: t.about } : {}),
  };
}

function localizeProduct(product: Product, locale: Locale): Product {
  if (locale === "tr") return product;
  const t = productTextEn[product.slug];
  if (!t) return product;
  return {
    ...product,
    name: t.name ?? product.name,
    summary: t.summary ?? product.summary,
    ...(t.features ? { features: t.features } : {}),
    ...(t.description !== undefined ? { description: t.description } : {}),
    ...(t.applications ? { applications: t.applications } : {}),
    ...(t.specs ? { specs: t.specs } : {}),
    ...(t.tables ? { tables: t.tables } : {}),
  };
}

/** Bölge meta — locale'e göre TR ya da EN. */
export function getZoneInfo(locale: Locale) {
  return locale === "en" ? zoneInfoEn : zoneInfo;
}

/** Tüm kategoriler — locale'e göre başlık/özet/giriş çevrilmiş. */
export function getCategories(locale: Locale = "tr"): Category[] {
  return categories.map((c) => localizeCategory(c, locale));
}

export function getCategory(slug: string, locale: Locale = "tr"): Category | undefined {
  const cat = categories.find((c) => c.slug === slug);
  return cat ? localizeCategory(cat, locale) : undefined;
}

export function productsForCategory(slug: string, locale: Locale = "tr"): Product[] {
  const list = productsByCategorySlug[slug] ?? [];
  return locale === "tr" ? list : list.map((p) => localizeProduct(p, locale));
}

export function getProduct(
  categorySlug: string,
  productSlug: string,
  locale: Locale = "tr",
): Product | undefined {
  return productsForCategory(categorySlug, locale).find((p) => p.slug === productSlug);
}

/** Bir kategorideki ürünleri bölgeye göre gruplar (sıralı: genel, 0, 1, 2). */
export function groupByZone(products: Product[]): { zone: Zone; items: Product[] }[] {
  const order: Zone[] = ["genel", "0", "1", "2"];
  return order
    .map((zone) => ({ zone, items: products.filter((p) => p.zone === zone) }))
    .filter((g) => g.items.length > 0);
}

/** Kategori kodu öneki — `codePrefix` yoksa slug kelime baş harflerinden türetilir. */
export function categoryPrefix(cat: Category): string {
  if (cat.codePrefix) return cat.codePrefix;
  return cat.slug
    .split("-")
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("")
    .slice(0, 3);
}

/** Sıralı ürün kodu — örn. ADX-KR-01. */
export function productCode(cat: Category, index: number): string {
  return `ADX-${categoryPrefix(cat)}-${String(index + 1).padStart(2, "0")}`;
}

/** Bir spec değerini etikete göre (kısmi eşleşme) döndürür. */
export function specValue(product: Product, labelIncludes: string): string | undefined {
  return product.specs.find((s) =>
    s.label.toLocaleLowerCase("tr").includes(labelIncludes.toLocaleLowerCase("tr")),
  )?.value;
}

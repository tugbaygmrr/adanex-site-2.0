/**
 * Hareketli Kablo Kanalları — kaynak: adanex.com.tr ürün sayfaları (birebir).
 * Yapı emt-data.ts / spiral-data.ts ile aynı. `image` kaynak (uzak) URL'dir;
 * products.ts yerel PNG'ye çevirir.
 */
import type { ProductTable } from "./product-tables";

export type KanalEntry = {
  name: string;
  zone: "0" | "1" | "2" | "genel";
  image: string;
  summary: string;
  description: string;
  applications: string[];
  specs: { label: string; value: string }[];
  tables: ProductTable[];
};

const U = "https://www.adanex.com.tr/wp-content/uploads/2025/12";

const APPS = [
  "Makine ekipmanları", "Tersaneler ve gemi imalatı", "Raylı ulaşım sistemleri",
  "Otomotiv sanayi", "Endüstriyel otomasyon sistemleri", "Baskı ve ambalaj makineleri",
  "İnşaat makineleri ve ağır sanayi",
];

export const kanalOrder: string[] = [
  "hafif-seri-acik-kanal",
  "orta-seri-acik-yari-kapali-kanal",
  "orta-seri-kapali-kanal",
  "agir-seri-acik-kapali-kanal",
  "aluminyum-citali-seri-kanal",
  "celik-aluminyum-seri-kanal",
  "kapali-celik-tasiyici-tubiflex",
];

export const kanalData: Record<string, KanalEntry> = {
  "hafif-seri-acik-kanal": {
    name: "Hafif Seri Açık Hareketli Kablo Kanalı (Taşıyıcı)",
    zone: "genel",
    image: `${U}/Hafif-Seri-Acik-Hareketli-Kablo-Kanali-Tasiyici.png`,
    summary:
      "PA6'dan üretilen, hafif yapısına rağmen yüksek dayanımlı; açık tasarımıyla kolay kablo yerleştirme ve hızlı bakım sunan hareketli kablo taşıyıcı.",
    description:
      "Hafif Seri Açık Hareketli Kablo Kanalı, modern endüstriyel tesislerde hareketli sistemler üzerindeki kabloların güvenli taşınması için geliştirilmiş özel bir taşıyıcı yapıdır. Polyamid 6 (PA6) mühendislik plastiğinden üretilen kanal, hafif yapısına rağmen yüksek dayanım sunar. Açık tasarımı kabloların kolay yerleştirilmesini ve bakımda hızlı erişimi sağlar.\n\n-40°C ile +105°C arasında stabil performans gösterir; kısa süreli +150°C dayanımı anlık ısıl yüklenmelerde deformasyonu önler. PA6 malzemenin darbeye dayanıklı yapısı mekanik zorlanmaları absorbe eder; hareketli enerji iletim hatları için uzun ömürlü, güvenli ve düşük bakımlı çözüm sunar.",
    applications: APPS,
    specs: [
      { label: "Hammadde", value: "Polyamid 6 (PA6)" },
      { label: "Sürekli Çalışma Sıcaklığı", value: "-40°C / +105°C" },
      { label: "Kısa Süreli Dayanım", value: "+150°C" },
      { label: "Tip", value: "Hafif seri · Açık" },
      { label: "Renk", value: "Siyah" },
    ],
    tables: [],
  },
  "orta-seri-acik-yari-kapali-kanal": {
    name: "Orta Seri Açık ve Yarı Kapalı Hareketli Kablo Kanalı (Taşıyıcı)",
    zone: "genel",
    image: `${U}/Orta-Seri-Acik-Ve-Yari-Kapali-Hareketli-Kablo-Kanali-Tasiyici.png`,
    summary:
      "PA6'dan üretilen, açık ve yarı kapalı tasarım seçenekleriyle hem kolay erişim hem koruma sunan orta seri hareketli kablo taşıyıcı.",
    description:
      "Orta Seri Açık ve Yarı Kapalı Hareketli Kablo Kanalı, endüstriyel tesislerde kabloların dinamik ortamlarda güvenli taşınması ve korunması için geliştirilmiştir. Polyamid 6 (PA6) malzeme darbelere, titreşime, sürekli harekete ve yoğun çalışma koşullarına karşı dayanıklılık gösterir. Açık ve yarı kapalı tasarım seçenekleri kolay yerleştirme ve hızlı bakım sağlarken çalışırken dış etkenlere karşı koruma sunar.\n\nGeniş sıcaklık dayanımı ürünü yüksek ısılı veya düşük sıcaklıklı ortamlar için ideal kılar. PA6'nın esnekliği tekrarlayan bükülmelere karşı uzun ömür sağlar; siyah gövde UV ve kimyasal dayanım sunar. Orta ağırlıktaki kablo demetleri için uygundur.",
    applications: APPS,
    specs: [
      { label: "Hammadde", value: "Polyamid 6 (PA6)" },
      { label: "Sürekli Çalışma Sıcaklığı", value: "-40°C / +105°C" },
      { label: "Kısa Süreli Dayanım", value: "+150°C" },
      { label: "Tip", value: "Orta seri · Açık / Yarı kapalı" },
      { label: "Renk", value: "Siyah" },
    ],
    tables: [],
  },
  "orta-seri-kapali-kanal": {
    name: "Orta Seri Kapalı Hareketli Kablo Kanalı (Taşıyıcı)",
    zone: "genel",
    image: `${U}/Orta-Kapali-Hareketli-Kablo-Kanali-Tasiyici.png`,
    summary:
      "Kapalı tasarımıyla kabloları dış etkilerden koruyan, PA6'dan üretilmiş dayanıklı orta seri hareketli kablo taşıyıcı.",
    description:
      "Orta Seri Kapalı Hareketli Kablo Kanalı, endüstriyel ortamlarda kabloların güvenli taşınması, korunması ve yönlendirilmesi için geliştirilmiş dayanıklı bir taşıyıcı sistemidir. Polyamid 6 (PA6) yapısı darbelere, titreşime ve çevresel etkilere karşı yüksek dayanım sağlar.\n\nGeniş sıcaklık dayanımı sayesinde düşük sıcaklıklarda esnekliğini korur, yüksek sıcaklıklarda deformasyon riskini azaltır. Kapalı tasarımı kabloları dış ortam etkilerinden korur ve özellikle hareketli makine parçaları üzerinde güvenilir çözüm sunar.",
    applications: APPS,
    specs: [
      { label: "Hammadde", value: "Polyamid 6 (PA6)" },
      { label: "Sürekli Çalışma Sıcaklığı", value: "-40°C / +105°C" },
      { label: "Kısa Süreli Dayanım", value: "+150°C" },
      { label: "Tip", value: "Orta seri · Kapalı" },
      { label: "Renk", value: "Siyah" },
    ],
    tables: [],
  },
  "agir-seri-acik-kapali-kanal": {
    name: "Ağır Seri Açık ve Kapalı Hareketli Kablo Kanalı (Taşıyıcı)",
    zone: "genel",
    image: `${U}/Agir-Seri-Acik-Ve-Kapali-Hareketli-Kablo-Kanali-Tasiyici.png`,
    summary:
      "Zorlu uygulamalar için PA6'dan üretilen, yüksek yük ve harekete dayanıklı; açık ve kapalı seçenekli ağır seri hareketli kablo taşıyıcı.",
    description:
      "Ağır Seri Açık ve Kapalı Hareketli Kablo Kanalları, zorlu endüstriyel uygulamalarda kabloların güvenli taşınması ve korunması için tasarlanmış yüksek dayanımlı taşıyıcılardır. Polyamid 6 (PA6) mühendislik plastiği darbelere, titreşime ve çevresel koşullara karşı üstün direnç sağlar.\n\nGeniş sıcaklık aralığı düşük sıcaklıkta kırılma riskini azaltır, yüksek sıcaklıkta form stabilitesini korur. Siyah gövde UV dayanımı ve yüzey stabilitesi sunar. Ağır seri yapısı yüksek hareket ve yük gerektiren uygulamalar için idealdir.",
    applications: APPS,
    specs: [
      { label: "Hammadde", value: "Polyamid 6 (PA6)" },
      { label: "Sürekli Çalışma Sıcaklığı", value: "-40°C / +105°C" },
      { label: "Kısa Süreli Dayanım", value: "+150°C" },
      { label: "Tip", value: "Ağır seri · Açık / Kapalı" },
      { label: "Renk", value: "Siyah" },
    ],
    tables: [],
  },
  "aluminyum-citali-seri-kanal": {
    name: "Alüminyum Çıtalı Seri Hareketli Kablo Kanalı (Taşıyıcı)",
    zone: "genel",
    image: `${U}/Aluminyum-Citali-Seri-Hareketli-Kablo-Kanali-Tasiyici.png`,
    summary:
      "Alüminyum çıtalı yapısıyla yüksek mekanik dayanım sunan, ağır endüstriyel hareketli ve sabit kablo taşıma uygulamaları için seri.",
    description:
      "Alüminyum Çıtalı Seri Hareketli Kablo Kanalı, Polyamid 6 (PA6) mühendislik plastiği ve alüminyum çıta yapısıyla yüksek mekanik dayanım, çevresel etkenlere direnç ve uzun ömürlü kullanım sunar. Geniş sıcaklık toleransı düşük sıcaklıkta kırılma riskini azaltır, yüksek sıcaklıkta formunu korur.\n\nMakine imalatı, tersaneler, otomotiv, raylı sistemler ve endüstriyel otomasyon hatlarında güvenilir performans sağlar. Dayanıklı yapısı hareketli veya sabit kablo taşıma çözümlerinde uzun süreli ve güvenli kullanım sunar.",
    applications: APPS,
    specs: [
      { label: "Hammadde", value: "Polyamid 6 (PA6) + Alüminyum çıta" },
      { label: "Sürekli Çalışma Sıcaklığı", value: "-40°C / +105°C" },
      { label: "Kısa Süreli Dayanım", value: "+150°C" },
      { label: "Tip", value: "Alüminyum çıtalı seri" },
      { label: "Renk", value: "Siyah" },
    ],
    tables: [],
  },
  "celik-aluminyum-seri-kanal": {
    name: "Çelik & Alüminyum Seri Hareketli Kablo Kanalı (Taşıyıcı)",
    zone: "genel",
    image: `${U}/Celik-Aluminyum-Seri-Hareketli-Kablo-Kanali-Tasiyici.png`,
    summary:
      "Çelik gövdenin sağlamlığı ve alüminyumun hafifliğini birleştiren, ağır sanayi için yüksek dayanımlı hareketli kablo taşıyıcı.",
    description:
      "Çelik & Alüminyum Seri Hareketli Kablo Kanalı (Taşıyıcı), endüstriyel ortamlarda hareketli ekipmanların kablo ve hortumlarını güvenli taşımak için tasarlanmış dayanıklı bir taşıyıcı sistemidir. Alüminyum ve çelik malzeme yüksek mekanik dayanım ve uzun ömürlü, stabil kullanım sağlar. Hareketli eksenlerde ve sürekli dinamik hareket gerektiren uygulamalarda kabloların zarar görmesini engeller.\n\nÇelik gövdenin sağlamlığı ve alüminyum yapının hafifliği sayesinde hem dayanıklılık hem kolay kurulum avantajı sunar. Demir-çelik tesisleri, maden ve ağır sanayi ortamlarında güvenilir çözümdür.",
    applications: [...APPS, "Demir–çelik ve maden tesisleri"],
    specs: [
      { label: "Hammadde", value: "Çelik & Alüminyum gövde" },
      { label: "Yapı", value: "Yüksek mekanik dayanım, ağır sanayiye uygun" },
      { label: "Renk", value: "Standart kaplama" },
    ],
    tables: [],
  },
  "kapali-celik-tasiyici-tubiflex": {
    name: "Kapalı Model Çelik Kablo Taşıyıcı (Tubiflex)",
    zone: "genel",
    image: `${U}/Kapali-Model-Celik-Kablo-Tasiyici-Tubiflex.png`,
    summary:
      "Çelik gövdeli, kapalı (Tubiflex) tasarımıyla titreşim, darbe ve yüksek sıcaklığa dayanıklı ağır hizmet kablo taşıyıcı.",
    description:
      "Kapalı Model Çelik Kablo Taşıyıcı (Tubiflex), çelik malzemeden üretilmiş olup makine ekipmanları, tersaneler, raylı sistemler, otomotiv, endüstriyel otomasyon, demir-çelik tesisleri ve maden uygulamaları gibi zorlu ortamlarda güvenli kullanım için tasarlanmıştır.\n\nDayanıklı yapısı sayesinde titreşim, darbe, yüksek sıcaklık ve çevresel etkilere karşı uzun ömürlü performans sunar. Kapalı tasarımı kabloları dış etkilerden korur; geniş kullanım alanı ile pek çok endüstriyel sistemde tercih edilir.",
    applications: [...APPS, "Demir–çelik ve maden tesisleri"],
    specs: [
      { label: "Hammadde", value: "Çelik" },
      { label: "Tip", value: "Kapalı model (Tubiflex)" },
      { label: "Renk", value: "Standart metalik yüzey" },
    ],
    tables: [],
  },
};

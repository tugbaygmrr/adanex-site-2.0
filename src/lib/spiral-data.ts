/**
 * Spiral Boru ve Aksesuarları — kaynak: adanex.com.tr ürün sayfaları (birebir).
 * Yapı exproof-data.ts / emt-data.ts ile aynı: order + data map.
 * `image` alanı kaynak (uzak) URL'dir; products.ts yerel PNG'ye çevirir.
 */
import type { ProductTable } from "./product-tables";

export type SpiralEntry = {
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

export const spiralOrder: string[] = [
  "polyamid-spiral-boru-pa6-hf",
  "polyamid-spiral-boru-pa6-uv-v0",
  "polypropylene-spiral-boru-pp-hf",
  "polypropylene-spiral-boru-pp-uv-v0",
  "yarikli-polyamid-spiral-boru-pa6",
  "yarikli-polypropylene-spiral-boru-pp",
  "celik-spiral-boru",
  "kilavuz-telli-celik-spiral-boru",
  "pvc-izoleli-celik-spiral-boru",
  "kilavuz-telli-pvc-izoleli-celik-spiral-boru",
  "celik-tel-orgulu-galvaniz-celik-spiral-boru",
  "celik-tel-orgulu-pvc-izoleli-galvaniz-celik-spiral-boru",
  "agir-hizmet-liquidtight-pvc-izoleli-galvaniz-celik-spiral-boru",
  "exproof-kablo-koruma-spiralleri",
  "exproof-flex-boru",
  "polyamid-gecmeli-spiral-boru-rakor",
  "polyamid-90-dirsek-gecmeli-spiral-boru-rakor",
  "doner-disli-celik-spiral-boru-pirinc-rakor-nikel",
  "sabit-disli-celik-spiral-boru-pirinc-rakor-nikel",
  "sivamali-doner-disli-celik-spiral-boru-pirinc-rakor",
  "sivamali-sabit-disli-celik-spiral-boru-pirinc-rakor",
  "agir-hizmet-kablo-tutuculu-spiral-pirinc-rakor",
  "pvc-kapli-celik-spiral-rakoru-90-izoleli-zamak",
  "harici-liquidtight-boru-tip-spiral-rakor",
  "harici-liquidtight-pano-tip-spiral-rakor",
  "emt-celik-spiral-adaptor-vidali",
  "emt-vidali-celik-spiral-rakoru",
  "polyamid-spiral-boru-klips-krose",
  "p-klips-krose",
];

/** PA / PP spiral boru ölçü tablosu (PG serisi, ortak). */
function paPpTable(gri: string, siyah: string): ProductTable {
  const codes = [
    ["PG-5", "5", "8", "100"], ["PG-7", "6,5", "10", "100"], ["PG-8", "8,5", "12", "100"],
    ["PG-9", "10", "13", "100"], ["PG-11", "12", "16", "50"], ["PG-13,5", "14", "18,5", "50"],
    ["PG-16", "16,5", "21,5", "50"], ["PG-19", "19,5", "24", "50"], ["PG-22", "22", "27,5", "50"],
    ["PG-21", "23", "28,7", "50"], ["PG-26", "26", "31", "25"], ["PG-29", "29", "34,5", "25"],
    ["PG-36", "36", "42,5", "25"], ["PG-48", "48", "54,5", "25"],
  ];
  return {
    columns: ["Ölçü (PG)", `Kod No (${gri})`, `Kod No (${siyah})`, "İç Çap Ø (mm)", "Dış Çap Ø (mm)", "Ambalaj (mt)"],
    rows: codes.map(([pg, ic, dis, amb], i) => {
      const n = String(i + 1).padStart(3, "0");
      return [pg, `ADA.${gri}.${n}`, `ADA.${siyah}.${n}`, ic, dis, amb];
    }),
  };
}

const APPS_PLASTIC = [
  "Makine ekipmanları", "Endüstriyel otomasyon sistemleri", "Tersaneler ve gemi imalatı",
  "Raylı ulaşım sistemleri", "Otomotiv sanayi", "Baskı ve ambalaj makineleri", "İnşaat ve ağır sanayi makineleri",
];
const APPS_STEEL = [
  "Makine ekipmanları", "Endüstriyel otomasyon sistemleri", "Tersaneler ve gemi imalatı",
  "Demir–çelik ve ağır sanayi tesisleri", "Petrokimya alanları", "Otomotiv üretim hatları",
];

export const spiralData: Record<string, SpiralEntry> = {
  "polyamid-spiral-boru-pa6-hf": {
    name: "Polyamid Spiral Boru PA-6 (-40°~+120°) Alev Yaymaz-Halogen Free",
    zone: "genel",
    image: `${U}/2025/12/Polyamid-Spiral-Boru-PA-6-40°120°-Alev-Yaymaz-Halogen-Free.png`,
    summary:
      "Endüstriyel kablo taşıma sistemlerinde yüksek dayanım ve güvenlik gerektiren uygulamalar için Polyamid PA6 hammaddesinden üretilen, alev yaymaz ve halojensiz esnek spiral koruma borusu.",
    description:
      "Polyamid Spiral Boru PA-6, endüstriyel kablo taşıma sistemlerinde yüksek dayanım ve güvenlik gerektiren uygulamalar için geliştirilmiş üstün performanslı bir kablo koruma çözümüdür. Polyamid PA6 V2 hammaddesi hem mekanik açıdan güçlü bir yapı sunar hem de uzun süre deformasyona uğramadan çalışır. Yüksek aşınma dayanımı sayesinde sürekli hareket eden makinelerde ve tekrarlı zorlanmaların bulunduğu hatlarda tercih edilir.\n\nHalojensiz yapısı sayesinde yanma durumunda korozif veya toksik gaz çıkarmaz; alev tutmazlık özelliğiyle yangın riski bulunan ortamlarda güvenle kullanılır. -40°C ile +120°C arası geniş sıcaklık aralığında kararlı performans sergiler.\n\nPortatif paketleme yapısı nakliye, depolama ve montaj kolaylığı sunar. Gri (RAL7031) ve siyah (RAL9005) renk seçenekleri estetik ve fonksiyonel çeşitlilik sağlar.",
    applications: APPS_PLASTIC,
    specs: [
      { label: "Hammadde", value: "Polyamid PA6 V2" },
      { label: "Isıya Dayanımı", value: "-40°C / +120°C" },
      { label: "Yanmazlık Sınıfı", value: "UL94 V2" },
      { label: "Özellik", value: "Alev Yaymaz · Halogen Free" },
      { label: "Renk", value: "Gri (RAL7031) · Siyah (RAL9005)" },
    ],
    tables: [paPpTable("01", "02")],
  },
  "polyamid-spiral-boru-pa6-uv-v0": {
    name: "Polyamid Spiral Boru PA-6 UV V0 Halogen Free (-40°~+150°) Alev Yaymaz-Yanmaz",
    zone: "genel",
    image: `${U}/2025/12/Polyamid-Spiral-Boru-PA-6-40°120°-Alev-Yaymaz-Halogen-Free-2.png`,
    summary:
      "Yüksek dayanım gerektiren endüstriyel uygulamalar için Polyamid PA6 V0 hammaddesinden üretilen; UV dayanımlı, alev yaymaz-yanmaz ve halojensiz spiral koruma borusu.",
    description:
      "Polyamid Spiral Boru PA-6 UV V0 Halogen Free, yüksek dayanım gerektiren endüstriyel uygulamalarda kullanılan profesyonel bir kablo koruma çözümüdür. Mühendislik plastiği PA6 malzemeden üretilen borular mekanik zorlanmalara ve dış etkenlere karşı olağanüstü mukavemet sunar; titreşimli makinelerde bile kabloları güvenle korur.\n\nAlev yaymaz yapısı, UL94 V0 sınıfı ve halojensiz güvenli yapısı yangın güvenliğinin ön planda olduğu tesislerde tercih edilmesini sağlar. UV dayanımlı yüzeyi açık alanlarda uzun süre formunu korur. -40°C ile +150°C geniş çalışma aralığı ağır sanayi koşullarında esneklik sunar.",
    applications: APPS_PLASTIC,
    specs: [
      { label: "Hammadde", value: "Polyamid PA6 V0" },
      { label: "Isıya Dayanımı", value: "-40°C / +150°C" },
      { label: "Özellik", value: "Alev Yaymaz · Yanmaz · UV · Halogen Free" },
      { label: "Renk", value: "RAL 7001 (Gri) · RAL 9005 (Siyah)" },
    ],
    tables: [paPpTable("21", "22")],
  },
  "polypropylene-spiral-boru-pp-hf": {
    name: "Polypropylene Spiral Boru PP Halogen Free (-40°~+120°)",
    zone: "genel",
    image: `${U}/2025/12/Polyamid-Spiral-Boru-PA-6-40°120°-Alev-Yaymaz-Halogen-Free-3.png`,
    summary:
      "Endüstriyel tesislerde kablo koruma amacıyla kullanılan, Polypropylene PP hammaddesinden üretilen hafif, alev yaymaz ve halojensiz spiral boru sistemi.",
    description:
      "Polypropylene Spiral Boru PP Halogen Free, endüstriyel tesislerde kablo koruma amacıyla kullanılan yüksek performanslı spiral bir boru sistemidir. Polypropylene PP V2 hammaddesi hem hafif hem de yüksek mekanik dayanım sunar; hareketli makine aksamlarında ve titreşimli hatlarda kabloları aşınma ve sürtünmeye karşı korur.\n\nHalojensiz yapısı yangın anında zehirli gaz çıkışını önler; alev tutmazlık özelliği UL94 V2 standartlarına uygundur. -40°C ile +120°C aralığında güvenle kullanılır.\n\nGri (RAL7031) ve siyah (RAL9005) renk seçenekleriyle sunulur; yüksek sürtünme dayanımı ve esnek yapısı keskin dönüşlerde bile kabloların zarar görmesini engeller.",
    applications: APPS_PLASTIC,
    specs: [
      { label: "Hammadde", value: "Polipropilen (PP) V2" },
      { label: "Isıya Dayanımı", value: "-40°C / +120°C" },
      { label: "Özellik", value: "Alev Yaymaz · Halogen Free" },
      { label: "Renk", value: "RAL 7001 (Gri) · RAL 9005 (Siyah)" },
    ],
    tables: [paPpTable("11", "12")],
  },
  "polypropylene-spiral-boru-pp-uv-v0": {
    name: "Polypropylene Spiral Boru PP UV V0 Halogen Free (-40°~+125°) Alev Yaymaz-Yanmaz",
    zone: "genel",
    image: `${U}/2025/12/Polyamid-Spiral-Boru-PA-6-40°120°-Alev-Yaymaz-Halogen-Free-1.png`,
    summary:
      "Polypropylene PP V0 mühendislik plastiğinden üretilen; UV dayanımlı, alev yaymaz-yanmaz ve halojensiz yüksek performanslı spiral kablo koruma borusu.",
    description:
      "Polypropylene Spiral Boru PP UV V0 Halogen Free, yüksek dayanım gerektiren kablo koruma uygulamaları için geliştirilmiş özel bir spiral boru sistemidir. PP V0 mühendislik plastiği mekanik yüklere ve zorlayıcı çevresel koşullara karşı üstün direnç gösterir; UV dayanımı sayesinde dış ortamlarda çatlama riskini en aza indirir.\n\nUL94 V0 yanmazlık sınıfı, alev temasında damlama yapmaması ve alev ilerlemesini durdurması önemli avantaj sağlar. -40°C ile +125°C arasında stabil performans sergiler. Hafif ve portatif yapısı montajı hızlandırır.\n\nGri (RAL7031) ve siyah (RAL9005) renk seçenekleri farklı uygulama standartlarına uyum sağlar.",
    applications: APPS_PLASTIC,
    specs: [
      { label: "Hammadde", value: "Polypropylene PP V0" },
      { label: "Isıya Dayanımı", value: "-40°C / +125°C" },
      { label: "Yanmazlık Sınıfı", value: "UL94 V0" },
      { label: "Özellik", value: "Alev Yaymaz · Yanmaz · UV · Halogen Free" },
      { label: "Renk", value: "Gri (RAL7031) · Siyah (RAL9005)" },
    ],
    tables: [paPpTable("11", "12")],
  },
  "yarikli-polyamid-spiral-boru-pa6": {
    name: "Yarıklı Polyamid Spiral Boru PA-6 (-40°~+120°) Alev Yaymaz-Halogen Free",
    zone: "genel",
    image: `${U}/2025/12/Yarikli-Rex-Flex-Polyamid-Spiral-Boru-PA-6-40°120°-Alev-Yaymaz-Halogen-Free.png`,
    summary:
      "Kabloların hızlı, pratik ve güvenli toparlanması gereken uygulamalar için yarıklı (boylamasına açık) Polyamid PA6 spiral koruma borusu.",
    description:
      "Yarıklı Polyamid Spiral Boru PA-6, kabloların hızlı, pratik ve güvenli şekilde toparlanması gereken endüstriyel uygulamalarda kullanılan esnek bir koruma çözümüdür. Yarıklı tasarımı, kabloların boru içerisinden geçirilmesini kolaylaştırarak bakım, onarım ve revizyon çalışmalarında zaman avantajı sağlar.\n\nHalojensiz yapısıyla yangın anında toksik gaz oluşumunu en aza indirir; UL94 yanmazlık sınıfı alev yayılımını sınırlandırır. -40°C ile +120°C arası geniş sıcaklık dayanımı ürünü hem iç hem dış ortamlarda kullanılabilir kılar; kimyasallara ve yağlara dirençli yüzeyi kabloları etkin korur.",
    applications: APPS_PLASTIC,
    specs: [
      { label: "Hammadde", value: "Polyamid PA6" },
      { label: "Isıya Dayanımı", value: "-40°C / +120°C" },
      { label: "Özellik", value: "Yarıklı · Alev Yaymaz · Halogen Free" },
      { label: "Yanmazlık Sınıfı", value: "UL94" },
      { label: "Renk", value: "RAL 7001 (Gri) · RAL 9005 (Siyah)" },
    ],
    tables: [paPpTable("01", "02")],
  },
  "yarikli-polypropylene-spiral-boru-pp": {
    name: "Yarıklı Polypropylene Spiral Boru PP Halogen Free (-40°~+120°)",
    zone: "genel",
    image: `${U}/2025/12/Yarikli-Rex-Flex-Polyamid-Spiral-Boru-PA-6-40°120°-Alev-Yaymaz-Halogen-Free-1.png`,
    summary:
      "Kabloların hızlı ve düzenli toplanması için yarıklı (boylamasına açık) Polypropylene PP halojensiz esnek spiral koruma borusu.",
    description:
      "Yarıklı Polypropylene Spiral Boru PP, kabloların hızlı, düzenli ve güvenli şekilde toplanması gereken tüm endüstriyel uygulamalarda kullanılan esnek ve dayanıklı bir koruma çözümüdür. PP V2 malzemeden üretilen boru yüksek aşınma dayanımı ve darbelere karşı üstün direnç sunar.\n\nHalojensiz yapısı yangın anında toksik gaz çıkışını en aza indirir; UL94 V2 alev geciktirici yapısı alev yayılımını sınırlandırır. -40°C ile +120°C arasında kararlı performans gösterir.",
    applications: APPS_PLASTIC,
    specs: [
      { label: "Hammadde", value: "Polypropylene PP V2" },
      { label: "Isıya Dayanımı", value: "-40°C / +120°C" },
      { label: "Yanmazlık Sınıfı", value: "UL94 V2" },
      { label: "Özellik", value: "Yarıklı · Alev Yaymaz · Halogen Free" },
      { label: "Renk", value: "Gri (RAL7031) · Siyah (RAL9005)" },
    ],
    tables: [paPpTable("11", "12")],
  },
  "celik-spiral-boru": {
    name: "Çelik Spiral Boru",
    zone: "genel",
    image: `${U}/2025/12/Celik-Spiral-Boru-1.png`,
    summary:
      "Galvaniz kaplı çelik yapısıyla yüksek mekanik darbe direnci sunan, kabloları dış etkenlerden koruyan esnek çelik spiral boru.",
    description:
      "Çelik Spiral Boru, endüstriyel tesisatların yoğun çalışma şartlarında uzun ömürlü ve güvenilir performans için geliştirilmiş dayanıklı bir koruma çözümüdür. Galvaniz kaplı çelik yapısı yüksek mekanik darbelere karşı direnç gösterir ve kabloları dış etkenlerden korur.\n\nTitreşim, mekanik basınç ve aşındırıcı çevresel şartların yoğun olduğu makinelerde tercih edilir. Alev tutmaz yapısı sıcaklık kaynaklı riskleri azaltır; esnek tasarımı montaj kolaylığı sağlar. Galvaniz kaplama uzun vadeli korozyon direnci sunar.",
    applications: APPS_STEEL,
    specs: [
      { label: "Hammadde", value: "Kalay Kaplı Sac (Galvaniz Çelik)" },
      { label: "Diş Normları", value: "TS EN 61386-22" },
      { label: "Sıkıştırma Dayanımı", value: "Class 2" },
      { label: "Darbe Dayanımı", value: "Class 3" },
      { label: "Isıya Dayanımı", value: "-15°C / +60°C" },
    ],
    tables: [{
      columns: ["Anma Ölçüsü", "Kod No", "İç Çap Ø A (mm)", "Dış Çap Ø B (mm)", "Ambalaj (mt)"],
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
    name: "Kılavuz Telli Çelik Spiral Boru",
    zone: "genel",
    image: `${U}/2025/12/Celik-Spiral-Boru.png`,
    summary:
      "İçindeki kılavuz teli sayesinde kolay kablo çekme imkânı sunan, galvaniz çelikten üretilmiş yüksek darbe dayanımlı esnek spiral boru.",
    description:
      "Kılavuz Telli Çelik Spiral Boru, mekanik dayanımın ve işlevselliğin bir arada gerektiği elektrik tesisatlarında güvenilir bir çözümdür. Galvaniz çelik yapısı yüksek darbe dayanımı ve uzun ömürlü koruma sağlar; alev tutmaz özelliği riskli alanlarda güvenli kullanım sunar.\n\nSpiral formu zorlu montaj güzergâhlarında yön değiştirmeyi kolaylaştırır. İçeriğindeki kılavuz teli pratik kablo çekme avantajı sağlayarak uzun hatlarda uygulamayı hızlandırır. Galvaniz kaplaması iç ve dış ortamlarda korozyona karşı direnç oluşturur.",
    applications: ["Makine ve üretim hatları", "Otomasyon sistemleri", "Gemi ve tersane ekipmanları", "Endüstriyel tesis kablo taşımaları", "İnşaat makineleri", "Enerji ve kontrol kabloları"],
    specs: [
      { label: "Hammadde", value: "Galvaniz Çelik" },
      { label: "Diş Normları", value: "TS EN 61386-22" },
      { label: "Sıkıştırma Dayanımı", value: "Class 2" },
      { label: "Darbe Dayanımı", value: "Class 3" },
      { label: "Isıya Dayanımı", value: "-15°C / +60°C" },
      { label: "Özellik", value: "Kılavuz telli · Alev tutmaz" },
    ],
    tables: [{
      columns: ["Anma Ölçüsü", "Kod No", "İç Çap Ø A (mm)", "Dış Çap Ø B (mm)", "Ambalaj (mt)"],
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
    name: "PVC İzoleli Çelik Spiral Boru",
    zone: "genel",
    image: `${U}/2025/12/Pvc-Izoleli-Celik-Spiral-Boru-2.png`,
    summary:
      "Galvaniz çelik gövde üzerine PVC kaplama uygulanmış; yüksek darbe dayanımı, nem ve dış etkenlere karşı gelişmiş koruma sunan esnek spiral boru.",
    description:
      "PVC İzoleli Çelik Spiral Boru, zorlu çalışma koşullarında kablo koruma amacıyla kullanılan dayanıklı bir iletim ve muhafaza çözümüdür. Galvaniz çelik gövdesinin üzerine uygulanan PVC kaplama, yüksek mekanik darbe dayanımı ve dış etkenlere karşı gelişmiş koruma sağlar.\n\nHalojen içermeyen yapısı yangın anında toksik gaz çıkışını önler; alev-tutmazlık özelliği ve esnek yapısı kolay yönlendirme imkânı sunar. Gri, beyaz ve siyah renk alternatifleri mevcuttur.",
    applications: APPS_STEEL,
    specs: [
      { label: "Hammadde", value: "Galvaniz Çelik · PVC Kaplı" },
      { label: "Diş Normları", value: "TS EN 61386-22" },
      { label: "Sıkıştırma Dayanımı", value: "Class 2" },
      { label: "Darbe Dayanımı", value: "Class 3" },
      { label: "Isıya Dayanımı", value: "-15°C / +60°C" },
    ],
    tables: [{
      columns: ["Anma Ölçüsü", "Kod No", "İç Çap Ø A (mm)", "Dış Çap Ø B (mm)", "Ambalaj (mt)"],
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
    name: "Kılavuz Telli PVC İzoleli Çelik Spiral Boru",
    zone: "genel",
    image: `${U}/2025/12/Pvc-Izoleli-Celik-Spiral-Boru-2-1.png`,
    summary:
      "Galvaniz çelik + PVC çift katmanlı yapısı ve içindeki kılavuz teli ile kolay kablo geçişi sunan, ağır hizmet için dayanıklı esnek spiral boru.",
    description:
      "Kılavuz Telli PVC İzoleli Çelik Spiral Boru, elektrik kablolarının mekanik etkilere karşı korunması için tasarlanmış yüksek dayanımlı bir koruma sistemidir. Galvaniz çelik spiral yapısı darbe ve ezilmelere karşı üstün direnç sunarken, dış yüzeyindeki PVC kaplama nem, kimyasal sıçramalar ve sürtünmeye karşı ek koruma sağlar.\n\nİçindeki kılavuz teli kablo geçişini kolaylaştırarak montajı hızlandırır ve kabloların çekilerek ilerletilmesini sağlar. Halojen içermeyen yapısı yangın anında zehirli gaz oluşumunu engeller; alev-tutmaz özelliği güvenliği artırır.",
    applications: APPS_STEEL,
    specs: [
      { label: "Hammadde", value: "Galvaniz Çelik · PVC Kaplı" },
      { label: "Diş Normları", value: "TS EN 61386-22" },
      { label: "Sıkıştırma Dayanımı", value: "Class 2" },
      { label: "Darbe Dayanımı", value: "Class 3" },
      { label: "Isıya Dayanımı", value: "-15°C / +60°C" },
      { label: "Özellik", value: "Kılavuz telli · Esnek / kendini toparlayan" },
    ],
    tables: [{
      columns: ["Anma Ölçüsü", "Kod No", "İç Çap Ø A (mm)", "Dış Çap Ø B (mm)", "Ambalaj (mt)"],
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
    name: "Çelik Tel Örgülü Galvaniz Çelik Spiral Boru",
    zone: "genel",
    image: `${U}/2025/12/Celik-Tel-Orgulu-Galvaniz-Celik-Spiral-Boru.png`,
    summary:
      "Dış yüzeyindeki çelik tel örgü ile mukavemeti artırılmış, ezilme ve darbeye karşı çok güçlü koruma sunan galvaniz çelik spiral boru.",
    description:
      "Çelik Tel Örgülü Galvaniz Çelik Spiral Boru, ağır çalışma koşullarına sahip endüstriyel tesislerde kablo ve hat koruma ihtiyacını karşılamak üzere tasarlanmış yüksek dayanımlı bir çözümdür. Galvaniz kaplı çelik yapısı hem mekanik darbelere karşı direnç hem de uzun yıllar korozyona dayanıklılık sağlar.\n\nDış yüzeyindeki çelik tel örgü, borunun mukavemetini artırarak ezilme, darbe, vibrasyon ve aşınmaya karşı çok daha güçlü koruma sağlar. Alev tutmaz yapısı yangın riskine karşı ek güvenlik katmanı oluşturur. Demir–çelik tesislerinden petrokimya alanlarına kadar geniş kullanım alanına sahiptir.",
    applications: ["Demir–çelik endüstrisi", "Ağır sanayi tesisleri", "Petrokimya ve rafineri alanları", "Makine imalat sanayi", "Endüstriyel üretim ve otomasyon hatları"],
    specs: [
      { label: "Hammadde", value: "Galvaniz Çelik · Çelik tel örgülü" },
      { label: "Diş Normları", value: "TS EN 61386-22" },
      { label: "Sıkıştırma Dayanımı", value: "Class 2" },
      { label: "Darbe Dayanımı", value: "Class 3" },
      { label: "Isıya Dayanımı", value: "-15°C / +60°C" },
    ],
    tables: [{
      columns: ["Anma Ölçüsü", "Kod No", "İç Çap Ø A (mm)", "Dış Çap Ø B (mm)", "Ambalaj (mt)"],
      rows: [
        ['10 mm – 1/4″', "ADA.07.171", "10,0", "14,0", "50"], ['13 mm – 3/8″', "ADA.07.172", "13,0", "17,0", "50"],
        ['16 mm – 1/2″', "ADA.07.173", "16,0", "21,0", "50"], ['21 mm – 3/4″', "ADA.07.174", "21,0", "26,0", "50"],
        ['26 mm – 1″', "ADA.07.175", "26,0", "31,0", "25"], ['35 mm – 1-1/4″', "ADA.07.176", "35,0", "41,0", "25"],
        ['40 mm – 1-1/2″', "ADA.07.177", "40,0", "46,0", "25"], ['52 mm – 2″', "ADA.07.178", "52,0", "58,0", "25"],
      ],
    }],
  },
  "celik-tel-orgulu-pvc-izoleli-galvaniz-celik-spiral-boru": {
    name: "Çelik Tel Örgülü PVC İzoleli Galvaniz Çelik Spiral Boru",
    zone: "genel",
    image: `${U}/2025/12/Celik-Tel-Orgulu-PVC-Izoleli-Galvaniz-Celik-Spiral-Boru-2.png`,
    summary:
      "Çelik tel örgü + PVC kaplama ile mekanik ve kimyasal etkenlere karşı üst düzey koruma sunan, zorlu koşullar için galvaniz çelik spiral boru.",
    description:
      "Çelik Tel Örgülü PVC İzoleli Galvaniz Çelik Spiral Boru, zorlu çalışma koşullarında maksimum dayanıklılık sunmak üzere tasarlanmış yüksek performanslı bir koruma borusudur. Galvaniz çelik gövde üzerine uygulanan çelik tel örgü mekanik etkilere karşı üst düzey direnç sağlar.\n\nDış yüzeydeki PVC kaplama hem yalıtım hem çevresel dayanım sağlayarak uzun ömür sunar. Alev-tutmazlık özellikleri ve yüksek aşınma dayanımı endüstriyel ortamlarda güvenli kullanım sağlar; rijitlik ile fleksibiliteyi bir arada korur.",
    applications: ["Ağır sanayi tesisleri", "Makine ve ekipman imalatı", "Demir-çelik fabrikaları", "Otomasyon hatları", "Petrokimya tesisleri", "Endüstriyel kablo koruma uygulamaları"],
    specs: [
      { label: "Hammadde", value: "Galvaniz Çelik · PVC Kaplı · Çelik tel örgülü" },
      { label: "Diş Normları", value: "TS EN 61386-22" },
      { label: "Sıkıştırma Dayanımı", value: "Class 2" },
      { label: "Darbe Dayanımı", value: "Class 3" },
      { label: "Isıya Dayanımı", value: "-15°C / +60°C" },
    ],
    tables: [{
      columns: ["Anma Ölçüsü", "Kod No", "İç Çap Ø A (mm)", "Dış Çap Ø B (mm)", "Ambalaj (mt)"],
      rows: [
        ['10 mm – 1/4″', "ADA.07.181", "10,0", "15,0", "50"], ['13 mm – 3/8″', "ADA.07.182", "13,0", "18,0", "50"],
        ['16 mm – 1/2″', "ADA.07.183", "16,0", "22,0", "50"], ['21 mm – 3/4″', "ADA.07.184", "21,0", "27,0", "50"],
        ['26 mm – 1″', "ADA.07.185", "26,0", "32,0", "25"], ['35 mm – 1-1/4″', "ADA.07.186", "35,0", "42,0", "25"],
        ['40 mm – 1-1/2″', "ADA.07.187", "40,0", "47,0", "25"], ['52 mm – 2″', "ADA.07.188", "52,0", "59,0", "25"],
      ],
    }],
  },
  "agir-hizmet-liquidtight-pvc-izoleli-galvaniz-celik-spiral-boru": {
    name: "Ağır Hizmet (Liquidtight) Tip PVC İzoleli Galvaniz Çelik Spiral Boru",
    zone: "genel",
    image: `${U}/2025/12/Agir-Hizmet-Liquidtight-Tip-Pvc-Izoleli-Galvaniz-Celik-Spiral-Boru.png`,
    summary:
      "Liquidtight PVC kaplaması yağ, kimyasal, nem ve toza karşı koruyan; ağır sanayi koşulları için yüksek dayanımlı galvaniz çelik spiral boru.",
    description:
      "Ağır Hizmet (Liquidtight) Tip PVC İzoleli Galvaniz Çelik Spiral Boru, zorlu endüstriyel ortamlarda maksimum dayanıklılık ve güvenilirlik sunmak için tasarlanmış yüksek performanslı bir koruma sistemidir. Galvaniz çelik gövde üzerindeki liquidtight PVC kaplama yağ, kimyasal, nem ve toza karşı koruma sağlar.\n\nKırılma önleyici mühür ipliği mekanik zorlanmalara karşı esneklik ve darbe dayanımı sunar; yüksek etki gücü ağır sanayi koşullarında deformasyonu önler. Liquidtight yapısı sıvı temasının yoğun olduğu alanlarda yüksek sızdırmazlık sağlar. Gri, beyaz ve siyah renk seçenekleriyle sunulur.",
    applications: ["Demir–çelik sanayi", "Ağır sanayi tesisleri", "Petrokimya endüstrisi", "Makine ve robotik üretim hatları", "Endüstriyel otomasyon sistemleri", "Gemi ve tersane uygulamaları"],
    specs: [
      { label: "Hammadde", value: "Galvaniz Çelik · PVC Kaplı (Liquidtight)" },
      { label: "Diş Normları", value: "TS EN 61386-22" },
      { label: "Sıkıştırma Dayanımı", value: "Class 3" },
      { label: "Darbe Dayanımı", value: "Class 3" },
      { label: "Isıya Dayanımı", value: "-20°C / +100°C" },
    ],
    tables: [{
      columns: ["Anma Ölçüsü", "Kod No", "İç Çap Ø A (mm)", "Dış Çap Ø B (mm)", "Ambalaj (mt)"],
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
    name: "Exproof Kablo Koruma Spiralleri",
    zone: "genel",
    image: `${U}/2025/12/koruma-spirali-photoroom_adanex.webp`,
    summary:
      "Patlayıcı gaz ve toz ortamlarında kabloları kıvılcım, ark ve mekanik etkilere karşı koruyan, paslanmaz çelik örgülü ATEX sertifikalı esnek koruma spiralleri.",
    description:
      "Exproof Kablo Koruma Spiralleri, patlayıcı gaz ve toz ortamlarının bulunduğu tehlikeli bölgelerde elektrik kablolarının güvenli korunması için tasarlanmış yüksek dayanımlı, esnek ve koruyucu spiral sistemlerdir. Kablo güzergâhlarında oluşabilecek kıvılcım, ark, mekanik darbe, sürtünme ve kimyasal etkilere karşı üstün koruma sağlar.\n\nPaslanmaz çelik örgü ve metal nipel seçenekleri agresif ortamlarda uzun süreli performans sunar. Ex sertifikalı yapısı Zone 1–2 gaz ve Zone 21–22 toz bölgelerinde güvenle kullanılmasını mümkün kılar. Bağlantı çeşitlerinin esnekliği (R+R, N+R, M+F, M+M vb.) her kurulum sistemine entegrasyon sağlar.",
    applications: ["Kablo girişleri", "Proses hatları", "Gaz dolum tesisleri", "Kimya ve petrokimya tesisleri", "LPG sistemleri", "Kıvılcım riskinin bulunduğu endüstriyel alanlar"],
    specs: [
      { label: "Sınıflama", value: "Group I ve Group II" },
      { label: "Bölge Uygunluğu", value: "Zone 1–2 gaz · Zone 21–22 toz" },
      { label: "Sertifika", value: "IEP 25 ATEX 1613U" },
      { label: "Malzeme", value: "Paslanmaz Çelik 303 / 304 / 316L / 321" },
      { label: "Çalışma Sıcaklığı", value: "-30°C / +80°C (yüksek: -60°C / +150°C)" },
      { label: "Diş Standartları", value: "Metrik · PG · NPT · GAS · UNEF" },
    ],
    tables: [{
      columns: ["İç Çap", "Dış Çap", "Bağlantı Çeşidi", "300 mm", "500 mm", "700 mm", "1000 mm"],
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
    name: "Exproof Flex Boru",
    zone: "genel",
    image: `${U}/2025/12/Exproof-Flex-Boru.png`,
    summary:
      "Patlayıcı gaz, buhar ve yanıcı kimyasalların bulunduğu ortamlar için 316L paslanmaz çelikten üretilen, titreşim sönümleyen Ex sertifikalı esnek bağlantı elemanı.",
    description:
      "Exproof Flex Boru, patlayıcı gaz, buhar ve yanıcı kimyasalların bulunduğu tehlikeli ortamlar için tasarlanmış yüksek koruma seviyesine sahip esnek bir bağlantı elemanıdır. 316L paslanmaz çelikten üretilen flex borular ağır endüstriyel koşullarda dayanım sağlar; esnek yapısı titreşimi absorbe eder ve hizalama sorunlarını ortadan kaldırır.\n\nAlev almayan ve yüksek sıcaklıklara karşı koruma sağlayan yapısı Exproof uygulamalarında kritik rol oynar. Sıcaklık dayanımı -196°C ile +750°C arasında değişir. EN 60079-0:2013 ve EN 60079-7:2015 standartlarına uygun, \"Ex eb II Gb\" sınıfındadır.",
    applications: ["Petrol ve doğalgaz tesisleri", "Kimyasal proses hatları", "Rafineriler", "Enerji santralleri", "ATEX sertifikalı ekipman bağlantıları", "Sensör, kontrol ve enstrümantasyon hatları"],
    specs: [
      { label: "Hammadde", value: "316L Paslanmaz Çelik" },
      { label: "Isı Dayanımı", value: "-196°C / +750°C" },
      { label: "Sertifikasyon", value: "EN 60079-0:2013 · EN 60079-7:2015" },
      { label: "Sınıflandırma", value: "II 2G Ex eb II Gb" },
    ],
    tables: [],
  },
  "polyamid-gecmeli-spiral-boru-rakor": {
    name: "Polyamid Geçmeli Spiral Boru Rakor",
    zone: "genel",
    image: `${U}/2025/12/Rex-Flex-Polyamid-Gecmeli-Spiral-Boru-Rakor-2.png`,
    summary:
      "Spiral boru çıkışlarını ekipmanlara geçmeli (klipsli) yapısıyla güvenli ve sızdırmaz bağlayan, PA6'dan üretilmiş halojensiz rakor.",
    description:
      "Polyamid Geçmeli Spiral Boru Rakoru, spiral kablo koruma sistemlerinde boru çıkışlarının ekipmanlara güvenli, düzenli ve sızdırmaz bağlanmasını sağlayan profesyonel bir bağlantı elemanıdır. Geçmeli tasarımı sayesinde spiral boru rakora kolayca oturur, montajı hızlandırır ve bakım işlemlerini pratikleştirir. Hem PA hem PP spiral borularla uyumludur.\n\nPolyamid PA6 V2 gövde mekanik darbelere yüksek direnç gösterir; halojensiz yapısı yangın anında toksik gaz salınımını önler. Metrik ve PG diş seçenekleri farklı pano, kasa ve makine yüzeyleriyle tam uyumlu bağlantı sağlar.",
    applications: APPS_PLASTIC.slice(0, 6).concat(["Kablo koruma ve cihaz bağlantı noktaları"]),
    specs: [
      { label: "Hammadde", value: "Polyamid PA 6" },
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Özellik", value: "Halogen Free (HF)" },
      { label: "Isıya Dayanımı", value: "-20°C / +80°C" },
      { label: "Renk", value: "RAL 7035 (Açık Gri) · RAL 9005 (Siyah)" },
    ],
    tables: [{
      columns: ["Boy", "Kod No (RAL 7035 Açık Gri)", "Kod No (RAL 9005 Siyah)", "Uygun Spiral Boru"],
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
    name: "Polyamid 90° Dirsek Geçmeli Spiral Boru Rakor",
    zone: "genel",
    image: `${U}/2025/12/Polyamid-90°-Dirsek-Gecmeli-Spiral-Boru-Rakor.png`,
    summary:
      "Spiral boruların 90° yön değiştirdiği noktalarda kabloları koruyarak güvenli ve düzenli bağlantı sağlayan PA6 geçmeli dirsek rakor.",
    description:
      "Polyamid 90° Dirsek Geçmeli Spiral Boru Rakoru, spiral kablo koruma borularının yön değiştirdiği bölgelerde güvenli, düzenli ve estetik bir bağlantı oluşturmak için tasarlanmış profesyonel bir montaj elemanıdır. 90° dirsek yapısı keskin dönüşlerde bile borunun formunu koruyarak kabloların zarar görmesini önler ve özellikle dar alanlarda yönlendirme kolaylığı sağlar.\n\nPolyamid PA6 V2 gövdesi yüksek mekanik dayanım ve uzun ömür sunar; halojensiz yapısı güvenlik gerektiren ortamlarda tercih edilir. Hem PA hem PP spiral boru versiyonlarıyla uyumludur.",
    applications: ["Makine ekipmanları", "Otomotiv sanayi", "Tersaneler ve gemi imalatı", "Endüstriyel otomasyon hatları", "Raylı ulaşım sistemleri", "Kablo yönlendirme ve 90° dönüş uygulamaları"],
    specs: [
      { label: "Hammadde", value: "Polyamid PA6 V2" },
      { label: "Isı Dayanımı", value: "-40°C / +120°C" },
      { label: "Bağlantı Dişi", value: "Metrik / PG" },
      { label: "Renk", value: "Gri (RAL7031) · Siyah (RAL9005)" },
    ],
    tables: [{
      columns: ["Boy (PG)", "RAL 7001 Gri", "RAL 9005 Siyah", "Uygun Spiral Boru"],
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
    name: "Döner Dişli Çelik Spiral Boru Pirinç Rakor Nikel Kaplı",
    zone: "genel",
    image: `${U}/2025/12/Doner-Disli-Celik-Spiral-Boru-Pirinc-Rakor-Nikel-Kapli.png`,
    summary:
      "Döner dişli yapısıyla montaj gerilimini azaltan, çelik spiral boruları ekipmanlara güvenle bağlayan nikel kaplı pirinç rakor.",
    description:
      "Döner Dişli Çelik Spiral Boru Pirinç Rakor, endüstriyel tesisat uygulamalarında spiral boruların ekipmanlara güvenli, esnek ve yüksek dayanımlı şekilde bağlanması için tasarlanmış profesyonel bir bağlantı elemanıdır. Nikel kaplı pirinç gövdesi korozyona karşı güçlü direnç ve mekanik dayanıklılık sunar.\n\nDöner dişli yapısı montaj sırasında borunun kendi ekseni etrafında dönmesine olanak tanıyarak montaj zorlanmasını ve bağlantı gerilimini azaltır. Titreşimli ortamlarda sızdırmaz performansını korur; Metrik, PG, NPT ve GAS diş standartlarına uyum sağlar.",
    applications: ["Makine imalatı", "Otomasyon hatları", "Ağır sanayi tesisleri", "Petrokimya", "Demir-çelik uygulamaları"],
    specs: [
      { label: "Hammadde", value: "Pirinç – Nikel Kaplama (MS 58)" },
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Sızdırmazlık", value: "IP 54 · IP 56" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Anma Ölçüsü", "Kod No", "Montaj Çapı Ø", "Diş Boyu", "Kablo Çapı Ø", "Uygun Spiral Boru"],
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
    name: "Sabit Dişli Çelik Spiral Boru Pirinç Rakor Nikel Kaplı",
    zone: "genel",
    image: `${U}/2025/12/Sabit-Disli-Celik-Spiral-Boru-Pirinc-Rakor-Nikel-Kapli-2.png`,
    summary:
      "Sabit dişli yapısıyla güçlü mekanik tutuş ve titreşime karşı stabilite sağlayan, çelik spiral boru bağlantıları için nikel kaplı pirinç rakor.",
    description:
      "Sabit Dişli Çelik Spiral Boru Pirinç Rakor, zorlu endüstriyel ortamlarda güvenilir ve dayanıklı bağlantı sağlamak amacıyla tasarlanmış yüksek performanslı bir rakor çeşididir. Nikel kaplı pirinç gövdesi korozyona karşı üstün direnç sunar ve uzun yıllar yapısal bütünlüğünü korur.\n\nSabit dişli yapısı hem güçlü mekanik tutuş sağlar hem de montajı kolaylaştırır; titreşim kaynaklı gevşemeleri minimuma indirir. Pano, cihaz ve muhafaza bağlantılarında sızdırmazlık ve sağlamlık açısından üstün performans gösterir.",
    applications: ["Endüstriyel otomasyon sistemleri", "Makine ekipmanları ve tesis içi boru yönlendirmeleri", "Çelik spiral boruların pano, kutu ve cihazlara bağlanması"],
    specs: [
      { label: "Hammadde", value: "Pirinç – Nikel Kaplama (MS 58)" },
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Sızdırmazlık", value: "IP 54 · IP 56" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Anma Ölçüsü", "Kod No", "Montaj Çapı Ø", "Diş Boyu", "Kablo Çapı Ø", "Uygun Spiral Boru"],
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
    name: "Sıvamalı Tip Döner Dişli Çelik Spiral Boru Pirinç Rakor",
    zone: "genel",
    image: `${U}/2025/12/Sivamali-Tip-Doner-Disli-Celik-Spiral-Boru-Pirinc-Rakor.png`,
    summary:
      "Sıvamalı tip tasarımı ve döner dişli yapısıyla esnek, gevşemeyen bağlantı sunan; Ex sertifikalı nikel kaplı pirinç spiral boru rakoru.",
    description:
      "Sıvamalı Tip Döner Dişli Çelik Spiral Boru Pirinç Rakor, endüstriyel kablo ve boru sistemlerinde kullanılan yüksek dayanımlı bir bağlantı elemanıdır. MS-58 pirinç üzerine nikel kaplama ile üretilen rakor, ağır hizmet uygulamalarında güvenilir çözüm sunar. Döner dişli yapısı montajda kolay yön verme ve esneklik sağlar; sıvamalı tip tasarımı bağlantının gevşemeden stabil kalmasına katkı sağlar.\n\nExproof sertifikasyon gerektiren ortamlara uygun üretilen rakor, patlayıcı gaz ve tozlu ortamlarda güvenli kullanım sağlar. Maden ocakları, petrokimya tesisleri, ağır sanayi ve makine imalatında tercih edilir.",
    applications: ["Maden ocakları", "Petrokimya tesisleri", "Ağır sanayi", "Makine imalatı", "Riskli üretim alanları"],
    specs: [
      { label: "Hammadde", value: "MS-58 Pirinç · Nikel Kaplı" },
      { label: "Markalama", value: "I M2 Ex db/eb I Mb · II 2G Ex db/eb IIC Gb · II 2D Ex tb IIIC Db" },
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Isı Dayanımı", value: "-40°C / +80°C" },
    ],
    tables: [],
  },
  "sivamali-sabit-disli-celik-spiral-boru-pirinc-rakor": {
    name: "Sıvamalı Tip Sabit Dişli Çelik Spiral Boru Pirinç Rakor",
    zone: "genel",
    image: `${U}/2025/12/Sivamali-Tip-Sabit-Disli-Celik-Spiral-Boru-Pirinc-Rakor.png`,
    summary:
      "Sıvamalı sabit dişli yapısıyla yüksek mekanik stabilite ve sızdırmazlık sağlayan, Ex sertifikalı nikel kaplı pirinç spiral boru rakoru.",
    description:
      "Sıvamalı Tip Sabit Dişli Çelik Spiral Boru Pirinç Rakor, çelik spiral boruların güvenli, sızdırmaz ve dayanıklı sonlandırılması için tasarlanmış yüksek performanslı bir bağlantı elemanıdır. MS-58 pirinç gövde opsiyonel nikel kaplama ile korozyon direncini artırır. Sıvamalı sabit dişli yapısı yüksek mekanik stabilite sunarken boru uçlarının titreşim, çekme veya yük altında deformasyonunu engeller.\n\nExproof sertifikasyonlarına sahip olması rakoru patlama riski bulunan ortamlarda kullanılabilir kılar. Kimya tesisleri, rafineriler, enerji santralleri ve ağır sanayi bölgelerinde idealdir. -40°C ile +80°C arasında performansını korur.",
    applications: ["Maden, gaz ve toz patlama riski bulunan sahalar", "Kimya tesisleri", "Petrokimya rafinerileri", "Enerji santralleri", "Ağır sanayi bölgeleri", "Korozif ortamlar"],
    specs: [
      { label: "Hammadde", value: "Pirinç – Nikel Kaplama (MS 58)" },
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Sızdırmazlık", value: "IP 65" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
    ],
    tables: [{
      columns: ["Anma Ölçüsü", "Kod No", "Montaj Çapı Ø", "Diş Boyu", "Kablo Çapı Ø", "Uygun Spiral Boru"],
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
    name: "Ağır Hizmet Kablo Tutuculu Spiral Boru Pirinç Kablo Rakor",
    zone: "genel",
    image: `${U}/2025/12/Agir-Hizmet-Kablo-Tutuculu-Spiral-Boru-Pirinc-Kablo-Rakor2.png`,
    summary:
      "Kablo tutuculu mekanizması ve Ex sertifikasyonu ile spiral boruları güvenli, sızdırmaz sonlandıran ağır hizmet tipi nikel kaplı pirinç rakor.",
    description:
      "Ağır Hizmet Kablo Tutuculu Spiral Boru Pirinç Kablo Rakor, zorlu endüstriyel koşullarda spiral boruların güvenli ve sızdırmaz sonlandırılması için tasarlanmış yüksek dayanımlı bir bağlantı elemanıdır. MS-58 pirinç gövdesi isteğe bağlı nikel kaplama ile korozyona ekstra direnç sunar. Kablo tutuculu mekanizması, taşınan kabloların çıkma, gevşeme veya titreşimden etkilenme riskini ortadan kaldırır.\n\nExproof yapısıyla hem gaz hem toz ortamları için uluslararası sertifikasyonlara sahiptir (I M2 Ex db/eb I Mb, II 2G Ex db/eb IIC Gb, II 2D Ex tb IIIC Db). PG, Metrik, NPT ve GAS diş standartlarını destekler; -40°C ile +80°C arasında çalışır.",
    applications: ["Maden ocakları", "Petrokimya tesisleri", "Endüstriyel otomasyon", "Enerji dağıtım sistemleri", "Kimya tesisleri", "Akaryakıt sahaları"],
    specs: [
      { label: "Hammadde", value: "Pirinç – Nikel Kaplama (MS 58)" },
      { label: "Sızdırmazlık", value: "IP 65" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
    ],
    tables: [{
      columns: ["Anma Ölçüsü", "Kod No", "Montaj Çapı Ø", "Diş Boyu", "Kablo Sıkma Aralığı", "Uygun Spiral Boru"],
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
    name: "PVC Kaplı Çelik Spiral Rakoru 90° İzoleli Zamak",
    zone: "genel",
    image: `${U}/2026/01/PVC-Kapli-Celik-Spiral-Rakoru-90°-Izoleli-Zamak-e1770994150631.webp`,
    summary:
      "90° dirsek yapısıyla dar alanlarda yön değiştirme sağlayan, liquidtight izoleli ve sızdırmaz zamak gövdeli PVC kaplı çelik spiral rakoru.",
    description:
      "PVC Kaplı Çelik Spiral Rakoru 90° İzoleli Zamak, spiral boru tesisatlarında güvenli ve sızdırmaz bağlantı sağlamak amacıyla tasarlanmıştır. 90 derece dirsek yapısı dar alanlarda boruların yön değiştirmesine olanak tanır. Zamak gövdesi yüksek mekanik dayanım sunarken PVC kaplama ve izoleli tasarım dış etkenlere karşı uzun ömürlü koruma sağlar.\n\nKilitleme somunu ve sızdırmaz conta ile gelir; sıvı, yağmur ve yağ sızdırmazlığı sağlar ve nemli ortamlarda güvenle kullanılır. UL 514B, CSA C22.2 No.18 ve NEMA FB-1 standartlarına uygundur.",
    applications: ["Buat, pano ve armatürlere sızdırmaz sonlandırma", "Endüstriyel tesisler", "Elektrik panoları", "Dış ortam uygulamaları"],
    specs: [
      { label: "Hammadde", value: "Zamak · PVC Kaplı" },
      { label: "Açı", value: "90° Dirsek" },
      { label: "Tasarım", value: "Harici (Liquidtight) · Pano Tip · İzoleli" },
      { label: "Sızdırmazlık", value: "Sıvı, yağmur ve yağ sızdırmaz" },
      { label: "Standartlar", value: "UL 514B · CSA C22.2 No.18 · NEMA FB-1" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü", "Açıklama"],
      rows: [
        ["SGS.90.316", '3/8″ (1/2″ KO)', "Harici pano tip 90° dirsek rakor, izoleli"],
        ["SGS.90.320", '1/2″', "Harici pano tip 90° dirsek rakor, izoleli"],
        ["SGS.90.325", '3/4″', "Harici pano tip 90° dirsek rakor, izoleli"],
        ["SGS.90.332", '1″', "Harici pano tip 90° dirsek rakor, izoleli"],
      ],
    }],
  },
  "harici-liquidtight-boru-tip-spiral-rakor": {
    name: "Harici (Liquidtight) Boru Tip Spiral Boru Rakoru – İzoleli – Zamak",
    zone: "genel",
    image: `${U}/2025/12/Harici-Liquidtight-Boru-Tip-Spiral-Boru-Rakoru-Izoleli-Zamak-2.png`,
    summary:
      "Dış ortam koşulları için tam sızdırmazlık sağlayan, spiral boru ile ekipman bağlantısında kullanılan izoleli boru tip liquidtight rakor.",
    description:
      "Harici (Liquidtight) Boru Tip Spiral Boru Rakoru – İzoleli, dış ortam koşullarına dayanıklı spiral boru bağlantıları için tasarlanmış yüksek performanslı bir bağlantı elemanıdır.\n\nLiquidtight özelliği sayesinde rakor, spiral boru ile ekipman bağlantısında tam sızdırmazlık oluşturur ve kabloların dış ortam risklerinden korunmasını sağlar. Kompakt ve ergonomik formu sayesinde spiral boru uçları hızlı ve güvenli bağlanır.",
    applications: ["Harici elektrik tesisatları", "Endüstriyel tesisler", "Dış mekan spiral boru bağlantıları", "Nemli, yağlı ve tozlu ortamlar"],
    specs: [
      { label: "Hammadde", value: "Pirinç – Nikel Kaplama (MS 58)" },
      { label: "Sızdırmazlık", value: "IP 65" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Tip", value: "Boru Tip" },
    ],
    tables: [{
      columns: ["Anma Ölçüsü", "Kod No", "Ölçüler (mm)", "Uygun Spiral Boru"],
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
    name: "Harici (Liquidtight) Pano Tip Spiral Boru Rakoru – İzoleli – Zamak",
    zone: "genel",
    image: `${U}/2025/12/Harici-Liquidtight-Pano-Tip-Spiral-Boru-Rakoru-Izoleli-Zamak.png`,
    summary:
      "Spiral boruların pano/kabin girişlerine sıvı geçirmez bağlanmasını sağlayan, zamak gövdeli izoleli pano tip liquidtight rakor.",
    description:
      "Harici (Liquidtight) Pano Tip Spiral Boru Rakoru – İzoleli – Zamak, dış ortam koşullarında maksimum izolasyon ve güvenilirlik sağlayacak şekilde tasarlanmış bir bağlantı elemanıdır. Sıvı geçirmez bağlantı sağlayarak spiral boruların panel/kabin bağlantısını yapar; zamak alaşımı mekanik dayanım ve korozyon direnci sunar.\n\nLiquidtight sınıfındaki bu tasarım, dış mekân uygulamalarında veya sıvı temas riskinin bulunduğu sahalarda tercih edilir. Panel girişlerinde kablo yönetimi sağlayarak tesisat güvenliğini artırır.",
    applications: ["Harici elektrik tesisatları", "Pano ve kabin girişleri", "Dış mekan spiral boru bağlantıları", "Sıvı temas riski bulunan endüstriyel sahalar"],
    specs: [
      { label: "Hammadde", value: "Zamak alaşım · İzoleli" },
      { label: "Tasarım", value: "Sıvı geçirmez (Liquidtight) · Pano Tip" },
      { label: "Montaj", value: "Kolay sıkılabilir bağlantı yapısı" },
    ],
    tables: [],
  },
  "emt-celik-spiral-adaptor-vidali": {
    name: "EMT Çelik Spiral Adaptör – Vidalı Tip",
    zone: "genel",
    image: `${U}/2025/12/EMT-Celik-Spiral-Adaptor-Vidali-Tip.png`,
    summary:
      "EMT boru sistemleri ile çelik spiral boruları vidalı yapısıyla güvenli ve hızlı birleştiren dayanıklı metal adaptör.",
    description:
      "EMT Çelik Spiral Adaptör – Vidalı Tip, EMT boru sistemleri ile çelik spiral boruları güvenli ve sağlam şekilde birleştirmek için tasarlanmış dayanıklı bir bağlantı elemanıdır. Vidalı yapısı hızlı montaj imkânı sunar ve boru hatlarında sağlam bir geçiş sağlayarak kablo taşıma sisteminin bütünlüğünü korur.\n\nMetal gövdesi yüksek dayanım sunar; dış ortam şartlarına uygun yapısıyla uzun ömürlü kullanım sağlar. EMT borular ile spiral borular arasındaki seviye farkını giderir ve kablo hatlarının güvenli yönlendirilmesini sağlar.",
    applications: ["Pano ve buat girişleri", "Makine ve otomasyon ekipmanları", "Endüstriyel kablo taşıma hatları", "Spiral boru güzergâhları"],
    specs: [
      { label: "Bağlantı", value: "EMT boru ↔ çelik spiral boru · Vidalı" },
      { label: "Renk", value: "Standart metalik" },
      { label: "Özellik", value: "Yüksek mekanik dayanım, hızlı montaj" },
    ],
    tables: [],
  },
  "emt-vidali-celik-spiral-rakoru": {
    name: "EMT Vidalı Çelik Spiral Rakoru",
    zone: "genel",
    image: `${U}/2025/12/Vidali-Celik-Spiral-Rakoru.png`,
    summary:
      "EMT boru ile çelik spiral borular arasında güçlü sıkılık ve sağlam bağlantı sağlayan vidalı metal rakor.",
    description:
      "EMT Vidalı Çelik Spiral Rakoru, EMT boru sistemleri ile çelik spiral borular arasında güvenli, sağlam ve hızlı bir bağlantı sağlamak için tasarlanmış profesyonel bir bağlantı elemanıdır. Vidalı yapısı montajda yüksek sıkılık ve sabitlik sunar; geçiş noktalarının güvenli sabitlenmesine olanak tanır.\n\nMetal gövdesi darbe, titreşim ve dış etkenlere karşı yüksek dayanım gösterir. Pano ve buat girişlerinde, makine ekipmanlarında ve endüstriyel spiral boru hatlarında uzun ömürlü ve güvenilir çözüm sunar.",
    applications: ["Pano ve buat girişleri", "Makine ve otomasyon sistemleri", "Endüstriyel kablo yolları", "Titreşimli hatlarda spiral boru bağlantıları"],
    specs: [
      { label: "Bağlantı", value: "EMT boru ↔ çelik spiral boru · Vidalı" },
      { label: "Renk", value: "Standart metalik" },
      { label: "Ortam", value: "İç ve dış ortam" },
    ],
    tables: [],
  },
  "polyamid-spiral-boru-klips-krose": {
    name: "Polyamid Spiral Boru Klips & Kroşe",
    zone: "genel",
    image: `${U}/2025/12/Polyamid-Spiral-Boru-Klips-Krose.png`,
    summary:
      "Spiral koruma borularını yüzeylere güvenli ve düzenli sabitleyen, PA6'dan üretilmiş halojensiz klips & kroşe montaj elemanı.",
    description:
      "Polyamid Spiral Boru Klips & Kroşe, spiral kablo koruma borularının yüzeylere güvenli, düzenli ve estetik biçimde sabitlenmesi için geliştirilen dayanıklı bir montaj elemanıdır. Polyamid PA6 V2 malzemeden üretilir; mekanik yük ve titreşim altında formunu korur. PA ve PP spiral borularla uyumludur.\n\nUV dayanımı yüksek siyah renk dış mekân montajları için idealdir; halojensiz yapısı yangın güvenliğini artırır. Gri ve siyah renk seçenekleriyle endüstriyel uygulamalara uygundur.",
    applications: ["Makine ekipmanları", "Otomotiv sanayi", "Raylı ulaşım sistemleri", "Tersaneler ve gemi imalatı", "Endüstriyel otomasyon sistemleri", "Kablo yönlendirme ve yüzey montaj uygulamaları"],
    specs: [
      { label: "Hammadde", value: "Polyamid PA6 V2 (Halojensiz)" },
      { label: "Çalışma Aralığı", value: "-40°C / +120°C" },
      { label: "Uyumlu Tipler", value: "PA6 · PP spiral borular" },
      { label: "Renk", value: "Gri (RAL7031) · Siyah (RAL9005)" },
    ],
    tables: [{
      columns: ["Boy (PG)", "Açık Gri (RAL 7035)", "Siyah (RAL 9005)", "Uygun Spiral Boru"],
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
    name: "P Klips & Kroşe",
    zone: "genel",
    image: `${U}/2025/12/P-Klips-Krose.png`,
    summary:
      "Boru ve kabloları yüzeylere tek noktadan güvenle sabitleyen, galvaniz çelik + EPDM yapılı P klips & kroşe.",
    description:
      "P Klips & Kroşe, elektrik tesisatlarında boru ve kabloların yüzeylere güvenli sabitlenmesi için kullanılan dayanıklı bir bağlantı elemanıdır. Galvaniz kaplı çelik malzemesi yüksek mekanik dayanım ve korozyona karşı güçlü direnç sağlar.\n\nKolay montaj yapısı, hem profesyonel elektrikçiler hem de bakım ekipleri için hızlı ve verimli kullanım sunar. P klips formu, boru veya kablonun yüzeye sıkı oturmasını sağlayarak düzenli ve güvenli bir taşıma hattı oluşturur.",
    applications: ["Elektrik tesisatları", "Endüstriyel otomasyon altyapıları", "Makine ve üretim hatları", "Fabrika içi kablo ve boru sabitleme uygulamaları"],
    specs: [
      { label: "Hammadde", value: "Galvaniz (metal) / EPDM (plastik)" },
      { label: "Kullanım", value: "Metal veya plastik spirallerin duvar/tavana sabitlenmesi" },
    ],
    tables: [{
      columns: ["Boy", "Kod No", "Ambalaj (Adet)"],
      rows: [
        ["PG-7", "ADA.01.001", "50"], ["PG-9", "ADA.01.002", "50"], ['PG-11 – 3/8″', "ADA.01.003", "50"],
        ['PG-13,5 – 1/2″', "ADA.01.004", "50"], ['PG-16 – 3/4″', "ADA.01.005", "10"], ['PG-21 – 1″', "ADA.01.006", "10"],
        ['PG-29 – 1 1/4″', "ADA.01.007", "10"], ['PG-36 – 1 1/2″', "ADA.01.008", "10"], ['PG-48 – 2″', "ADA.01.009", "10"],
      ],
    }],
  },
};

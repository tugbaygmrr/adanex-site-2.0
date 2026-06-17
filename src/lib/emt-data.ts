/**
 * EMT Boru ve Aksesuarları — kaynak: adanex.com.tr ürün sayfaları (birebir).
 * Yapı exproof-data.ts ile aynı: order + data map.
 */
import type { ProductTable } from "./product-tables";

export type EmtEntry = {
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

export const emtOrder: string[] = [
  "emt-dissiz-galvanizli-celik-boru",
  "imc-rsc-disli-galvanizli-boru",
  "emt-90-dissiz-dirsekler-galvanizli-celik",
  "imc-90-disli-dirsekler-galvanizli-celik",
  "emt-imc-90-sirttan-kapakli-vidali-disli-dirsek-galvanizli-celik",
  "emt-vidali-tip-ustten-kapakli-90-kose-dirsek",
  "emt-vidali-tip-muf-celik",
  "emt-sikmali-tip-muf-celik",
  "emt-vidali-tip-rakor-celik",
  "emt-sikmali-tip-rakor-celik",
  "emt-vidali-offset-rakorlar-zamak",
  "emt-vidali-celik-spiral-rakoru",
  "emt-celik-spiral-adaptor-vidali-tip",
  "harici-liquidtight-boru-tip-spiral-boru-rakoru-izoleli-zamak",
  "harici-liquidtight-pano-tip-spiral-boru-rakoru-izoleli-zamak",
  "emt-imc-rigid-kondulet",
  "emt-celik-buat-ve-kapaklari",
  "emt-tek-kulak-kroseler-celik",
  "emt-cift-kulak-kroseler-celik",
  "emt-boru-asma-kelepcesi",
  "izoleli-topraklamali-metal-bushing",
  "emt-boru-bukme-aparati",
  "emt-boru-kaucuk-entul",
  "emt-seffaf-entul",
];

export const emtData: Record<string, EmtEntry> = {
  "emt-dissiz-galvanizli-celik-boru": {
    name: "EMT Dişsiz Galvanizli Çelik Boru",
    zone: "genel",
    image: `${U}/2025/11/EMT-Dissiz-Galvanizli-Celik-Boru_adanex.webp`,
    summary:
      "EMT Dişsiz Galvanizli Çelik Borular, elektrik tesisatlarında kablo geçişlerini güvenli, düzenli ve uzun ömürlü şekilde sağlamak için tasarlanmış profesyonel iletken boru çözümleridir.",
    description:
      "EMT Dişsiz Galvanizli Çelik Borular, elektrik tesisatlarında kablo geçişlerini güvenli, düzenli ve uzun ömürlü şekilde sağlamak için tasarlanmış profesyonel iletken boru çözümleridir. Üretimde kullanılan yüksek kaliteli çelik yapı, borulara yüksek mekanik dayanım kazandırır; pre-galvaniz kaplama ise hem iç hem dış ortamlarda korozyona karşı etkili koruma sağlar.\n\nDişsiz yapısı sayesinde montaj kolaylığı sunan EMT borular, şantiyelerde hızlı uygulamaya imkân tanır ve tesisat işlerinde zaman tasarrufu sağlar. UL 797 ve ANSI C80.3 standartlarına uygun yapısı, ürünün güvenlik, dayanıklılık ve uyumluluk açısından uluslararası kalite gereksinimlerini karşıladığını gösterir.\n\nElektrik panoları, ticari yapılar, endüstriyel tesisler ve konut projeleri gibi geniş uygulama alanlarında sorunsuz performans sunan EMT Dişsiz Galvanizli Çelik Borular, kabloları fiziksel darbelerden, çevresel koşullardan ve dış etkenlerden etkin şekilde korur.",
    applications: ["Ticari ve endüstriyel elektrik tesisatları", "Konut projeleri", "Pano, kolon hattı, şaft ve kablo yönetim uygulamaları", "İç ve dış mekân kablo koruma sistemleri"],
    specs: [
      { label: "Hammadde", value: "Pre-galvaniz kaplamalı çelik" },
      { label: "Standart", value: "UL 797 · ANSI C80.3" },
      { label: "Ölçü Aralığı", value: '1/2″ – 4″' },
      { label: "Standart Uzunluk", value: "3,05 m" },
      { label: "Özellik", value: "Dişsiz, bükülebilir, darbe ve ezilmeye dirençli" },
    ],
    tables: [{
      columns: ["Ölçü (inch)", "Kod No", "İç Çap ØA (mm)", "Dış Çap ØB (mm)", "Et Kalınlığı (mm)", "Uzunluk (m)", "Ağırlık (Kg/Adet)"],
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
    name: "IMC & RSC Dişli Galvanizli Boru",
    zone: "genel",
    image: `${U}/2025/11/IMC-RSC-Disli-Galvanizli-Boru_adanex.webp`,
    summary:
      "RSC Ağır Hizmet Tipi Çelik Borular, sıcak daldırma galvaniz ve pre-galvaniz çelikten üretilmiş yüksek dayanımlı boru sistemleridir.",
    description:
      "RSC Ağır Hizmet Tipi Çelik Borular, sıcak daldırma galvaniz ve pre-galvaniz çelikten üretilmiş yüksek dayanımlı boru sistemleridir. İç yüzeyi pürüzsüzdür ve çekme–bükme uygulamalarına uygun esneklik sunar. Ağır hizmet yapısı sayesinde darbe, basınç ve korozyona karşı uzun ömürlü performans sağlar.\n\nKimyasal tesisler, demir–çelik fabrikaları, petrol rafinerileri, askeri üsler ve ağır endüstri tesislerinde yüksek güvenlik gerektiren kablo geçişlerinde yaygın olarak kullanılır.",
    applications: ["Kimyasal tesisler", "Demir–çelik fabrikaları", "Petrol rafinerileri", "Askeri üsler", "Ağır endüstriyel elektrik tesisatları"],
    specs: [
      { label: "Hammadde", value: "Sıcak daldırma galvaniz / Pre-galvaniz çelik" },
      { label: "Yapı", value: "Ağır hizmet tipi dişli, iç yüzeyi pürüzsüz" },
      { label: "Özellik", value: "Bükülebilir, yüksek korozyon direnci" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "Nominal Çap (mm)", "Et Kalınlığı (mm)", "Ağırlık (m/kg)", "Uzunluk (cm)"],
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
    name: "EMT 90° Dişsiz Dirsekler – Galvanizli Çelik",
    zone: "genel",
    image: `${U}/2025/11/EMT-90°-Dirsekler-Galvanizli-Celik_adanex.webp`,
    summary:
      "EMT 90° Dirsek, elektrik tesisatlarında kablo güzergâhının yönlendirilmesi gereken noktalarda 90° dönüş sağlamak için kullanılan güçlü ve güvenilir bir bağlantı elemanıdır.",
    description:
      "EMT 90° Dirsek, elektrik tesisatlarında kablo güzergâhının yönlendirilmesi gereken noktalarda 90° dönüş sağlamak için kullanılan güçlü ve güvenilir bir bağlantı elemanıdır. Yüksek kaliteli galvaniz kaplı çelikten üretilen dirsekler, hem iç hem dış mekan uygulamalarında korozyona karşı uzun süreli dayanıklılık sunar.\n\nEMT boru sistemleriyle tam uyumlu yapısı sayesinde montajı kolaydır ve tesisat sürekliliğini hiçbir ek işleme gerek kalmadan güvenli şekilde sağlar. Ürün, UL 797, ANSI C80.3 ve WW-C-563 gibi uluslararası standartlara uygun olarak üretilmiştir.\n\nTesisat içerisinde kablo yönünü 90 derece çevirmek gerektiğinde dayanıklı bir çözüm sunan EMT 90° Dirsek, kablo korumasını kesintiye uğratmadan düzenli bir hat yapısı oluşturur.",
    applications: ["Ticari ve endüstriyel elektrik tesisatları", "Konut projeleri", "Kablo yönlendirme gerektiren şaft, kolon ve duvar içi uygulamalar", "Dış ortam elektrik tesisatlarında güvenli dönüş noktaları"],
    specs: [
      { label: "Hammadde", value: "Galvaniz kaplı yüksek dayanımlı çelik" },
      { label: "Açı", value: "90°" },
      { label: "Standart", value: "UL 797 · ANSI C80.3 · WW-C-563 · CSA C22.2 No.83.1" },
      { label: "Ölçü Aralığı", value: '1/2″ – 4″' },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "A Ölçüsü (inch)", "B Ölçüsü (inch)", "C Ölçüsü (inch)", "Koli Adedi"],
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
    name: "IMC 90° Dişli Dirsekler – Galvanizli Çelik",
    zone: "genel",
    image: `${U}/2025/11/IMC-90°-Disli-Dirsekler-Galvanizli-Celik_adanex.webp`,
    summary:
      "IMC 90° Dirsek, IMC boru tesisatlarında hat yönünün düzgün, güvenli ve standartlara uygun şekilde değiştirilmesi için kullanılan dayanıklı bir bağlantı elemanıdır.",
    description:
      "IMC 90° Dirsek, IMC boru tesisatlarında hat yönünün düzgün, güvenli ve standartlara uygun şekilde değiştirilmesi için kullanılan dayanıklı bir bağlantı elemanıdır. Pre-galvaniz kaplamalı yapısı sayesinde korozyona karşı yüksek direnç sunar ve uzun ömürlü kullanım sağlar. Ayrıca ürün GOST-R, EAC ve CE sertifikalarına sahiptir.\n\nUL belgeli ve sıcak daldırma galvaniz kaplamalı alternatifleri de bulunan bu dirsekler, özellikle endüstriyel tesislerde, dış ortam uygulamalarında ve korozyon direnci gerektiren ortamlarda güvenilir çözüm sunar. 90° dönüşlerin düzgün ve ölçüye uygun şekilde yapılabilmesi için özel bükme yarıçapı değerleri ile üretilmiştir.",
    applications: ["IMC boruların 90° dönüş noktalarında", "Endüstriyel tesisler", "Dış ortam elektrik hatları", "Profesyonel elektrik ve mekanik tesisatlar"],
    specs: [
      { label: "Hammadde", value: "Pre-galvaniz çelik (sıcak daldırma / UL alternatifli)" },
      { label: "Açı", value: "90°" },
      { label: "Sertifikalar", value: "GOST-R · EAC · CE" },
      { label: "Özellik", value: "Standart bükme yarıçaplarına uygun üretim" },
    ],
    tables: [{
      columns: ["Kod No", "İmalatçı Kodu", "Diş Ölçü (inch)", "Paket Miktarı (Adet)", "Bükme Yarıçapı (r – mm)"],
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
    name: "EMT/IMC 90° Sırttan Kapaklı Vidalı/Dişli Dirsek-Galvanizli Çelik",
    zone: "genel",
    image: `${U}/2025/11/EMT-IMC-90°-Sirttan-Kapakli-Vidali-Disli-Dirsek-Galvanizli-Celik_adanex.webp`,
    summary:
      "Sırttan Kapaklı 90° Vidalı Tip EMT Boru Dirseği, EMT boru tesisatlarında açılı dönüşlerin güvenli ve düzenli bir şekilde yapılmasını sağlayan profesyonel bir bağlantı elemanıdır.",
    description:
      "Sırttan Kapaklı 90° Vidalı Tip EMT Boru Dirseği, EMT boru tesisatlarında açılı dönüşlerin güvenli ve düzenli bir şekilde yapılmasını sağlayan profesyonel bir bağlantı elemanıdır. Zamak gövdesi sayesinde korozyona karşı dayanıklılık sunar ve yoğun kullanım gerektiren elektrik tesisatlarında uzun ömürlü bir çözüm sağlar.\n\nÜst kısmında yer alan kapak yapısı, kablo montajı ve bakım süreçlerinde kolay erişim sağlar. Vidalı ve dişli bağlantı yapısı ise boruların sağlam şekilde sabitlenmesine olanak tanır. UL 514B, ANSI C80.1, WW-C-563 ve C22.2 No. 18.3-12 standartlarına uygun olarak üretilir.",
    applications: ["EMT borularda açılı dönüş noktaları", "Kablo güzergâhı değişen bölgeler", "Kablo bakım ve yönlendirme işlemleri", "Ticari ve endüstriyel tesisatlar"],
    specs: [
      { label: "Hammadde", value: "Yüksek dayanımlı Zamak alaşım" },
      { label: "Açı", value: "90° sırttan kapaklı" },
      { label: "Bağlantı", value: "Vidalı ve dişli" },
      { label: "Standart", value: "UL 514B · ANSI C80.1 · WW-C-563 · CSA C22.2 No. 18.3-12" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "A (inch)", "B (inch)", "Ağırlık (Kg)"],
      rows: [
        ["ADA.EMT.SPE.050", '1/2″', "1.31", "1.10", "24"],
        ["ADA.EMT.SPE.075", '3/4″', "1.60", "1.24", "19"],
        ["ADA.EMT.SPE.100", '1″', "1.94", "1.59", "16"],
      ],
    }],
  },
  "emt-vidali-tip-ustten-kapakli-90-kose-dirsek": {
    name: "EMT Vidalı Tip Üstten Kapaklı 90° Köşe Dirsek",
    zone: "genel",
    image: `${U}/2025/11/Emt-Emt-Vidali-Tip-Ustten-Kapakli-90°-Kose-Dirsek-Zamak-Ul_adanex.webp`,
    summary:
      "EMT Vidalı Tip Üstten Kapaklı 90° Köşe Dirsek, EMT boru sistemlerinde köşe dönüşlerin güvenli ve düzenli bir şekilde yapılabilmesi için tasarlanmış dayanıklı bir bağlantı elemanıdır.",
    description:
      "EMT Vidalı Tip Üstten Kapaklı 90° Köşe Dirsek, EMT boru sistemlerinde köşe dönüşlerin güvenli ve düzenli bir şekilde yapılabilmesi için tasarlanmış dayanıklı bir bağlantı elemanıdır. Zamak malzemeden üretilmiş olup yüksek korozyon direnci sağlar ve uzun ömürlü bir kullanım sunar. Üstten kapaklı yapısı, tesisat sırasında kablo yerleştirme ve bakım işlemlerini kolaylaştırırken vidalı bağlantı sistemi sayesinde sıkı ve güvenilir bir montaj imkânı sunar.\n\nUL standartlarına uygun üretilen bu dirsekler, elektrik tesisatlarında yüksek güvenlik, dayanıklılık ve montaj kolaylığı sağlar.",
    applications: ["EMT boruların 90° köşe dönüşlerinde", "Yön değişimi gereken kutu, pano ve hat noktalarında", "Kablo döşeme ve bakım işlemlerinde kolay erişim"],
    specs: [
      { label: "Hammadde", value: "Zamak alaşım" },
      { label: "Tasarım", value: "Üstten kapaklı, 90°" },
      { label: "Bağlantı", value: "Vidalı" },
      { label: "Standart", value: "UL uyumlu" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "A (inch)", "B (inch)", "Ambalaj (Adet)", "Ağırlık (Kg)"],
      rows: [
        ["ADA.EMT.ESZ.050", '1/2″', "2.295", "0.933", "100", "9,9"],
        ["ADA.EMT.ESZ.075", '3/4″', "2.610", "1.122", "50", "9,0"],
        ["ADA.EMT.ESZ.100", '1″', "–", "–", "50", "10,4"],
      ],
    }],
  },
  "emt-vidali-tip-muf-celik": {
    name: "EMT Vidalı Tip Muf – Çelik",
    zone: "genel",
    image: `${U}/2025/11/EMT-Vidali-Tip-Muf-Celik_adanex.webp`,
    summary:
      "EMT Vidalı Tip Ek Muf, EMT boru hatlarının güvenli ve sağlam şekilde birleştirilmesi için kullanılan dayanıklı bir bağlantı elemanıdır.",
    description:
      "EMT Vidalı Tip Ek Muf, EMT boru hatlarının güvenli ve sağlam şekilde birleştirilmesi için kullanılan dayanıklı bir bağlantı elemanıdır. Galvaniz kaplı çelikten üretilmiş olan gövdesi, korozyona karşı yüksek direnç sunarak dış ortam ve endüstriyel koşullarda uzun ömürlü kullanım sağlar.\n\nVidalı tasarımı, boruların hızlı bir şekilde birleştirilmesini ve sıkı bir tutuş elde edilmesini mümkün kılar. UL 514B ve C22.2 No.18.3-12 standartlarına uygun olarak üretilir.",
    applications: ["EMT boruların iki uçtan birleştirilmesi", "Tesisat hatlarında kesintisiz boru devamlılığı", "Ticari ve endüstriyel elektrik tesisatları", "İç ve dış ortam uygulamaları"],
    specs: [
      { label: "Hammadde", value: "Galvaniz kaplı çelik" },
      { label: "Bağlantı", value: "Vidalı" },
      { label: "Standart", value: "UL 514B · CSA C22.2 No.18.3-12" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "A (inch)", "B (inch)", "Ambalaj Adedi", "Ağırlık (gr)"],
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
    name: "EMT Sıkmalı Tip Muf-Çelik",
    zone: "genel",
    image: `${U}/2025/11/EMT-Sikmali-Tip-Muf-Celik_adanex.webp`,
    summary:
      "Sıkmalı Tip EMT Boru Muf, EMT boruların özellikle dış mekân şartlarında güvenli ve dayanıklı şekilde birleştirilmesi için kullanılan profesyonel bir bağlantı elemanıdır.",
    description:
      "Sıkmalı Tip EMT Boru Muf, EMT boruların özellikle dış mekân şartlarında güvenli ve dayanıklı şekilde birleştirilmesi için kullanılan profesyonel bir bağlantı elemanıdır. Yüksek kaliteli çelikten üretilen ve galvaniz kaplama ile korozyona karşı güçlendirilmiş yapısı sayesinde uzun ömürlü performans sunar.\n\nSıkmalı tasarımı, boruların hızlı, sağlam ve sızdırmaz şekilde birleştirilmesini sağlayarak montaj sürecini kolaylaştırır. UL 514B ve C22.2 No.18.3-12 standartlarına uygun olarak üretilir.",
    applications: ["EMT boruların dış mekânlarda birleştirilmesi", "Endüstriyel ve ticari tesisatlar", "Dış saha kablo hatları", "Hat devamlılığı gerektiren uygulamalar"],
    specs: [
      { label: "Hammadde", value: "Galvaniz kaplı çelik" },
      { label: "Bağlantı", value: "Sıkmalı (compression)" },
      { label: "Ortam", value: "Harici (dış) ortam" },
      { label: "Standart", value: "UL 514B · CSA C22.2 No.18.3-12" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "Gövde Boyu A (inch)", "Montaj Çapı ØB (inch)", "Ağırlık (gr)"],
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
    name: "EMT Vidalı Tip Rakor – Çelik",
    zone: "genel",
    image: `${U}/2025/11/EMT-Vidali-Tip-Rakor-Celik_adanex.webp`,
    summary:
      "EMT Vidalı Tip Çelik Rakor, EMT boruların pano, buat ve benzeri ekipmanlara güvenli şekilde montajı için kullanılan dayanıklı bir bağlantı elemanıdır.",
    description:
      "EMT Vidalı Tip Çelik Rakor, EMT boruların pano, buat ve benzeri ekipmanlara güvenli şekilde montajı için kullanılan dayanıklı bir bağlantı elemanıdır. Galvaniz kaplı çelik gövdesi sayesinde korozyona karşı yüksek direnç gösterir ve dış ortam ile endüstriyel koşullarda uzun ömürlü kullanım sağlar.\n\nVidalı yapısı, montaj sırasında hızlı ve sağlam bir bağlantı oluşturur. UL 514B ve C22.2 No.18.3-12 standartlarına uygun olarak üretilir.",
    applications: ["EMT boruların pano girişlerine montajı", "Buat, kutu ve muhafazalara bağlantı", "Ticari ve endüstriyel kablo yönetim hatları", "İç ve dış ortam uygulamaları"],
    specs: [
      { label: "Hammadde", value: "Galvaniz kaplı yüksek dayanımlı çelik" },
      { label: "Bağlantı", value: "Vidalı" },
      { label: "Standart", value: "UL 514B · CSA C22.2 No.18.3-12" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "A (inch)", "B (inch)", "C (inch)", "Ambalaj Adedi"],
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
    name: "EMT Sıkmalı Tip Rakor-Çelik",
    zone: "genel",
    image: `${U}/2025/11/EMT-Sikmali-Tip-Rakor-Celik_adanex.webp`,
    summary:
      "EMT Sıkmalı Tip Rakor, EMT boruların harici ortamlarda pano ve buat girişlerinde güvenli ve sağlam bir şekilde birleştirilmesi için tasarlanmış dayanıklı bir bağlantı elemanıdır.",
    description:
      "EMT Sıkmalı Tip Rakor, EMT boruların harici ortamlarda pano ve buat girişlerinde güvenli ve sağlam bir şekilde birleştirilmesi için tasarlanmış dayanıklı bir bağlantı elemanıdır. Zamak malzemeden üretilen rakor, dış ortam koşullarına karşı yüksek düzeyde korozyon direnci sunarak uzun ömürlü kullanım sağlar.\n\nSıkmalı yapısı sayesinde montaj sırasında hızlı, pratik ve güvenilir bir bağlantı elde edilir. UL standartlarına uygun olarak üretilir.",
    applications: ["Pano ve buat girişlerinde", "Harici ortam elektrik tesisatlarında", "Endüstriyel uygulamalarda EMT boru sabitleme"],
    specs: [
      { label: "Hammadde", value: "Zamak alaşım" },
      { label: "Bağlantı", value: "Sıkmalı (compression)" },
      { label: "Standart", value: "UL uyumlu" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)"],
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
    name: "EMT Vidalı Offset Rakorlar-Zamak",
    zone: "genel",
    image: `${U}/2025/11/EMT-Vidali-Offset-Rakorlar-Zamak_adanex.webp`,
    summary:
      "EMT Vidalı Ofset Rakor, pano ve buat girişlerinde oluşan küçük yükseklik farklarını telafi etmek için tasarlanmış pratik ve güvenilir bir bağlantı elemanıdır.",
    description:
      "EMT Vidalı Ofset Rakor, pano ve buat girişlerinde oluşan küçük yükseklik farklarını telafi etmek için tasarlanmış pratik ve güvenilir bir bağlantı elemanıdır. Zamak malzemeden üretilen bu rakor, dayanıklı yapısı ve UL standartlarına uygunluğu ile elektrik tesisatlarında güvenli kullanım sunar.\n\nOfset formu sayesinde, özellikle buat patlatmalı deliklerin hattın birkaç santimetre üzerinde kaldığı montaj noktalarında, EMT borunun doğru hizalanmasını sağlar.",
    applications: ["EMT boru sonlandırma işlemleri", "Pano ve buat girişlerinde yükseklik farkı bulunan bölgeler", "Montaj kolaylığı gerektiren elektrik tesisatları"],
    specs: [
      { label: "Hammadde", value: "Zamak" },
      { label: "Bağlantı", value: "Vidalı (ofset hizalama)" },
      { label: "Standart", value: "UL uyumlu" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "A (inch)", "B (inch)", "C (inch)"],
      rows: [
        ["ADA.EMT.OFC.050", '1/2″', "2.10", "0.94", "0.52"],
        ["ADA.EMT.OFC.075", '3/4″', "3.00", "1.16", "0.52"],
        ["ADA.EMT.OFC.100", '1″', "3.16", "1.42", "0.67"],
      ],
    }],
  },
  "emt-vidali-celik-spiral-rakoru": {
    name: "EMT Vidalı Çelik Spiral Rakoru",
    zone: "genel",
    image: `${U}/2025/11/Vidali-Celik-Spiral-Rakoru_adanex.webp`,
    summary:
      "Vidalı Çelik Spiral Rakor, çelik spiral boruların pano ve buatlara güvenli şekilde montajı için tasarlanmış dayanıklı bir bağlantı elemanıdır.",
    description:
      "Vidalı Çelik Spiral Rakor, çelik spiral boruların pano ve buatlara güvenli şekilde montajı için tasarlanmış dayanıklı bir bağlantı elemanıdır. Zamak malzemeden üretilmiş olup UL standartlarına uygun yapısıyla yüksek güvenlik sağlar. Vidalı bağlantı sistemi, farklı boru tipleriyle sağlam ve uzun ömürlü bir montaj imkânı sunar.\n\nEMT boru ile Flex boru geçişlerinde de sıklıkla tercih edilen bu rakor, çok yönlü kullanım avantajı sunar.",
    applications: ["Çelik spiral boruların pano ve buatlara montajında", "EMT borudan spirale geçişlerde", "Endüstriyel tesisatlar", "Dış ortam ve ağır hizmet uygulamaları"],
    specs: [
      { label: "Hammadde", value: "Zamak alaşım" },
      { label: "Bağlantı", value: "Vidalı" },
      { label: "Standart", value: "UL uyumlu" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "Ağırlık (Kg)"],
      rows: [
        ["ADA.EMT.SC.050", '1/2″', "1,4"], ["ADA.EMT.SC.075", '3/4″', "2,2"],
        ["ADA.EMT.SC.100", '1″', "1,8"], ["ADA.EMT.SC.125", '1 1/4″', "2,8"],
        ["ADA.EMT.SC.150", '1 1/2″', "1,4"], ["ADA.EMT.SC.200", '2″', "2,0"],
      ],
    }],
  },
  "emt-celik-spiral-adaptor-vidali-tip": {
    name: "EMT Çelik Spiral Adaptör – Vidalı Tip",
    zone: "genel",
    image: `${U}/2025/11/EMT-Celik-Spiral-Adaptor-Vidali-Tip_adanex.webp`,
    summary:
      "EMT – Çelik Spiral Boru Bağlantı Adaptörü, EMT borular ile çelik spiral boruları güvenli ve pratik bir şekilde birleştirmek için tasarlanmış dayanıklı bir bağlantı elemanıdır.",
    description:
      "EMT – Çelik Spiral Boru Bağlantı Adaptörü, EMT borular ile çelik spiral boruları güvenli ve pratik bir şekilde birleştirmek için tasarlanmış dayanıklı bir bağlantı elemanıdır. Zamak alaşım gövdesi, yüksek mukavemet ve uzun ömürlü kullanım sunarken dış etkenlere karşı üstün korozyon direnci sağlar.\n\nVidalı ve kelepçeli tasarımı sayesinde montaj işlemleri hızlı, güvenli ve sağlam biçimde tamamlanabilir. UL standartlarına uygun olarak üretilir.",
    applications: ["EMT boru ile çelik spiral boruları birleştirme", "Endüstriyel elektrik tesisatları", "Pano, buat ve kablo güzergâhları üzerinde geçiş noktaları"],
    specs: [
      { label: "Hammadde", value: "Zamak alaşım" },
      { label: "Bağlantı", value: "Vidalı ve kelepçeli" },
      { label: "Standart", value: "UL uyumlu" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "A (inch)", "B (inch)", "Ambalaj (Adet)"],
      rows: [
        ["ADA.EMT.SCA.050", '1/2″ – 1/2″', "1,16", "1,05", "25"],
        ["ADA.EMT.SCA.075", '3/4″ – 3/4″', "1,64", "1,35", "20"],
        ["ADA.EMT.SCA.100", '1″ – 1″', "1,97", "1,54", "20"],
      ],
    }],
  },
  "harici-liquidtight-boru-tip-spiral-boru-rakoru-izoleli-zamak": {
    name: "Harici (Liquidtight) Boru Tip Spiral Boru Rakoru – İzoleli – Zamak",
    zone: "genel",
    image: `${U}/2025/11/Harici-Liquidtight-Boru-Tip-Spiral-Boru-Rakoru-Izoleli-Zamak-2.png`,
    summary:
      "IMC/RSC – Harici (Liquidtight) Spiral Boru Adaptörü, IMC ve RSC borular ile Liquidtight spiral borular arasında güvenli ve sızdırmaz bir bağlantı oluşturmak için tasarlanmış profesyonel bir adaptördür.",
    description:
      "IMC/RSC – Harici (Liquidtight) Spiral Boru Adaptörü, IMC ve RSC borular ile Liquidtight spiral borular arasında güvenli ve sızdırmaz bir bağlantı oluşturmak için tasarlanmış profesyonel bir adaptördür. Pirinç (MS58), çelik ve zamak malzemelerden üretilen bu adaptör, dış ortam koşullarına karşı yüksek dayanım sunar. Liquidtight özelliği sayesinde suya, neme ve dış etkenlere karşı mükemmel koruma sağlar.\n\nUL standartlarına uygun olarak üretilen bu adaptörler; endüstriyel tesisatlar, dış ortam elektrik hatları ve zorlu çevre koşullarının bulunduğu uygulamalarda uzun ömürlü ve sağlam bağlantı çözümleri sunar.",
    applications: ["Dış ortam elektrik tesisatları", "Endüstriyel kablo koruma uygulamaları", "Su ve nem geçişinin önlenmesi gereken kablo hatları", "IMC/RSC boru ile Liquidtight spiral ara bağlantıları"],
    specs: [
      { label: "Hammadde", value: "Pirinç (MS58) · Çelik · Zamak" },
      { label: "Yapı", value: "Liquidtight sızdırmaz" },
      { label: "Standart", value: "UL uyumlu" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "Ağırlık (kg)"],
      rows: [
        ["ADA.LFC.050", '1/2″', "2,9"], ["ADA.LFC.075", '3/4″', "2,3"], ["ADA.LFC.100", '1″', "1,8"],
      ],
    }],
  },
  "harici-liquidtight-pano-tip-spiral-boru-rakoru-izoleli-zamak": {
    name: "Harici (Liquidtight) Pano Tip Spiral Boru Rakoru – İzoleli – Zamak",
    zone: "genel",
    image: `${U}/2025/11/Harici-Liquidtight-Pano-Tip-Spiral-Boru-Rakoru-Izoleli-Zamak_adanex.webp`,
    summary:
      "Harici Tip EMT – (Liquidtight) Spiral Boru Adaptörleri, EMT boruları ile Liquidtight çelik spiral boruların güvenli ve sızdırmaz bir şekilde birleştirilmesi için tasarlanmış dayanıklı bağlantı elemanlarıdır.",
    description:
      "Harici Tip EMT – (Liquidtight) Spiral Boru Adaptörleri, EMT boruları ile Liquidtight çelik spiral boruların güvenli ve sızdırmaz bir şekilde birleştirilmesi için tasarlanmış dayanıklı bağlantı elemanlarıdır. Zamak malzemeden üretilen bu adaptörler, zorlu dış ortam koşullarına karşı yüksek korozyon direnci sunar.\n\nSıkmalı ve vidalı yapısı sayesinde montaj süreçlerinde hızlı, sağlam ve sorunsuz bir bağlantı sağlar. UL standartlarına uygun olarak üretilir.",
    applications: ["Dış ortam elektrik tesisatları", "Suya, neme ve toza maruz kalan hatlar", "EMT boru ile Liquidtight spiral boru geçişleri", "Endüstriyel kablo koruma uygulamaları"],
    specs: [
      { label: "Hammadde", value: "Zamak" },
      { label: "Bağlantı", value: "Sıkmalı ve vidalı" },
      { label: "Standart", value: "UL uyumlu" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "A (inch)", "B (inch)", "Ambalaj (Adet)", "Ağırlık (kg)"],
      rows: [
        ["ADA.LSC.050", '1/2″ – 1/2″', "1.100", "1.850", "20", "2,9"],
        ["ADA.LSC.075", '3/4″ – 3/4″', "1.430", "1.940", "10", "2,3"],
        ["ADA.LSC.100", '1″ – 1″', "1.760", "2.170", "5", "1,8"],
      ],
    }],
  },
  "emt-imc-rigid-kondulet": {
    name: "EMT & IMC & RIGID Kondulet",
    zone: "genel",
    image: `${U}/2025/11/EMT-IMC-RIGID-Kondulet_adanex.webp`,
    summary:
      "LB, LC, LR, LL, X ve T Tipi Kablo Bağlantı Kutuları; EMT, IMC ve RSC elektrik tesisatlarında kablo yönlendirme, ek yapma ve hat dönüşlerini güvenli şekilde gerçekleştirmek için kullanılan profesyonel bağlantı elemanlarıdır.",
    description:
      "LB, LC, LR, LL, X ve T Tipi Kablo Bağlantı Kutuları; EMT, IMC ve RSC elektrik tesisatlarında kablo yönlendirme, ek yapma ve hat dönüşlerini güvenli şekilde gerçekleştirmek için kullanılan profesyonel bağlantı elemanlarıdır. Alüminyum döküm gövde yapısı ile yüksek dayanım sunan bu kutular, hem iç hem dış mekan tesisatlarında uzun ömürlü bir kullanım sağlar.\n\nConta ve kapaklı yapısı, bağlantı noktalarında toz ve nem girişini engelleyerek tesisat güvenliğini artırır. Vidalı ve dişli bağlantı mekanizması sayesinde boru hatlarına güçlü, sızdırmaz ve sağlam bir montaj imkânı sunar. Elektrostatik 7042 renkli boya kaplaması ise korozyona karşı yüksek koruma sağlar.\n\nUL 514A ve CSA C22.2 No. 18.1-13 standartlarına uygun olarak üretilen bu kutular, endüstriyel, ticari ve konut tipi elektrik tesisatlarında güvenilir kablo yönetimi sağlar.",
    applications: ["EMT, IMC ve RSC boru tesisatlarında dönüş, ayrım ve kablo ek noktaları", "Endüstriyel ve ticari elektrik projeleri", "Boru hattı güzergâhına erişim ve bakım kolaylığı"],
    specs: [
      { label: "Hammadde", value: "Alüminyum döküm" },
      { label: "Yüzey", value: "7042 elektrostatik boya" },
      { label: "Yapı", value: "Contalı kapak, vidalı/dişli bağlantı" },
      { label: "Standart", value: "UL 514A · CSA C22.2 No. 18.1-13" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)"],
      rows: [
        ["RLC-050", '½"'], ["RLC-075", '¾"'], ["RLC-100", '1"'],
        ["RLC-125", '1-¼"'], ["RLC-150", '1-½"'], ["RLC-200", '2"'],
        ["RLC-250", '2-½"'], ["RLC-300", '3"'], ["RLC-400", '4"'],
      ],
    }],
  },
  "emt-celik-buat-ve-kapaklari": {
    name: "EMT Çelik Buat ve Kapakları",
    zone: "genel",
    image: `${U}/2025/11/EMT-Celik-Buat-Ve-Kapaklari_adanex.webp`,
    summary:
      "Kare, sekizgen ve dikdörtgen buatlar; EMT elektrik tesisatlarında kablo bağlantı ve yönlendirme noktalarını oluşturmak için kullanılan dayanıklı, güvenilir ve uzun ömürlü bağlantı elemanlarıdır.",
    description:
      "Kare, sekizgen ve dikdörtgen buatlar; EMT elektrik tesisatlarında kablo bağlantı ve yönlendirme noktalarını oluşturmak için kullanılan dayanıklı, güvenilir ve uzun ömürlü bağlantı elemanlarıdır. Galvaniz kaplı çelik gövdeleri sayesinde korozyona karşı yüksek direnç sağlar ve iç–dış ortam uygulamalarında güvenle kullanılabilir.\n\nKaynaksız üretim yapıları, montaj sürecini kolaylaştırırken; patlatma delikleri kablo geçişlerinde esneklik sunar. UL standartlarına uygun olarak üretilen buatlar; elektriksel izolasyon, mekanik dayanım ve kablo yönetimi açısından yüksek performans sağlar. Ürün gamında ayrıca düz ve delikli kapak seçenekleri de yer alır.",
    applications: ["EMT tesisatlarında kablo bağlantı noktaları", "Aydınlatma, priz ve dağıtım hattı ara bağlantıları", "Duvar içi ve yüzey montajlı tesisatlar", "Endüstriyel ve ticari elektrik projeleri"],
    specs: [
      { label: "Hammadde", value: "Galvaniz kaplı çelik, kaynaksız tek parça" },
      { label: "Tipler", value: "Kare · Sekizgen · Dikdörtgen + kapaklar" },
      { label: "Yapı", value: "Patlatma delikli, geniş iç hacim" },
      { label: "Standart", value: "UL uyumlu (CSA tipleri mevcut)" },
    ],
    tables: [{
      columns: ["Tip", "Kod No", "Ölçü", "Kenar Delikleri", "Taban Delikleri"],
      rows: [
        ["Kare Buat", "RSB-405", "102×102×38 mm", '8 × ½" + ¾"', '2 × ½" + 2 × ¾"'],
        ["Kare Buat", "RSB-410", "102×102×38 mm", '12 × ½"', '2 × ½" + 2 × ¾"'],
        ["Kare Buat", "RSB-412", "102×102×38 mm", '8 × ¾"', '2 × ½" + 2 × ¾"'],
        ["Kare Buat", "RSB-414", "102×102×38 mm", '8 × ½" + 4 × ¾"', '2 × ½" + 2 × ¾"'],
        ["Kare Buat", "RSB-403", "102×102×54 mm", '12 × ½"', '2 × ½" + 2 × ¾"'],
        ["Kare Buat", "RSB-432", "102×102×54 mm", '8 × ¾"', '2 × ½" + 2 × ¾"'],
        ["Kare Buat", "RSB-436", "102×102×54 mm", '8 × 1"', '2 × ½" + 2 × ¾"'],
        ["Kare Kapak", "RSBC-472", "102×102 Düz Kapak", "–", "–"],
        ["Kare Kapak", "RSBC-478", "102×102 Delikli Kapak", '½"', "–"],
        ["Dikdörtgen Buat", "RSB-594", "102×54×48 mm", '8 × ½"', '2 × ½"'],
        ["Dikdörtgen Buat", "RSB-596", "102×54×48 mm", '6 × ¾"', '¾"'],
        ["Dikdörtgen Buat", "RSB-604", "102×54×54 mm", '8 × ½"', '3 × ½"'],
        ["Dikdörtgen Kapak", "RSBC-608", "102×54 Düz Kapak", "–", "–"],
        ["Sekizgen Buat", "RSB-274", "102×102×38 mm", '4 × ½"', '2 × ½" + 2 × ¾"'],
        ["Sekizgen Buat", "RSB-276", "102×102×38 mm", '4 × ¾"', '2 × ½" + 2 × ¾"'],
        ["Sekizgen Buat", "RSB-294", "102×102×54 mm", '4 × 1"', '2 × ½" + 2 × ¾"'],
        ["Sekizgen Kapak", "RSBC-322", "102×102 Düz Kapak", "–", "–"],
        ["Sekizgen Kapak", "RSBC-328", "102×102 Delikli Kapak", '½"', "–"],
      ],
    }],
  },
  "emt-tek-kulak-kroseler-celik": {
    name: "EMT Tek Kulak Kroşeler, Çelik",
    zone: "genel",
    image: `${U}/2025/11/EMT-Tek-Kulak-Kroseler-Celik_adanex.webp`,
    summary:
      "Tek Kulaklı EMT Boru Kroşesi, EMT boruların duvar yüzeylerine güvenli ve sağlam bir şekilde sabitlenmesi için kullanılan dayanıklı bir montaj elemanıdır.",
    description:
      "Tek Kulaklı EMT Boru Kroşesi, EMT boruların duvar yüzeylerine güvenli ve sağlam bir şekilde sabitlenmesi için kullanılan dayanıklı bir montaj elemanıdır. Galvaniz kaplı çelikten üretilmiş olan kroşe, dış etkenlere karşı yüksek korozyon direnci sunarak uzun ömürlü bir kullanım sağlar.\n\nUL 2239 ve CSA C22.2 No. 18.4-04 standartlarına uygun olarak üretilen bu kroşe, hem iç hem dış mekan uygulamalarında profesyonel bir çözüm sunar.",
    applications: ["EMT boruların duvara sabitlenmesinde", "İç ve dış mekan elektrik tesisatlarında", "Hafif ve ağır hizmet uygulamalarında"],
    specs: [
      { label: "Hammadde", value: "Galvaniz kaplı çelik" },
      { label: "Tip", value: "Tek kulaklı" },
      { label: "Standart", value: "UL 2239 · CSA C22.2 No. 18.4-04" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "A (inch)", "B (inch)", "Ambalaj (Adet)"],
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
    name: "EMT Çift Kulak Kroşeler, Çelik",
    zone: "genel",
    image: `${U}/2025/11/EMT-Cift-Kulak-Kroseler-Celik_adanex.webp`,
    summary:
      "Çift Kulaklı EMT Boru Kroşesi, EMT borularını duvar, kolon veya yüzeylere sağlam şekilde sabitlemek için kullanılan dayanıklı bir montaj elemanıdır.",
    description:
      "Çift Kulaklı EMT Boru Kroşesi, EMT borularını duvar, kolon veya yüzeylere sağlam şekilde sabitlemek için kullanılan dayanıklı bir montaj elemanıdır. Yüksek kaliteli çelikten üretilmiş olan kroşe, galvaniz kaplama sayesinde korozyona karşı güçlü bir direnç sunar.\n\nÇift kulaklı tasarımı, borunun yüzeye tam ve kararlı şekilde oturmasını sağlayarak titreşim, darbe ve dış etkenlere karşı güvenli bir montaj elde edilmesini sağlar. UL 2239 ve CSA C22.2 No.18.4-04 standartlarına uygun olarak üretilir.",
    applications: ["EMT boruların duvar, kolon ve yüzeylere sabitlenmesi", "Tesisatlarda düzenli ve güvenli hat oluşturma", "İç ve dış mekân montaj uygulamaları"],
    specs: [
      { label: "Hammadde", value: "Galvaniz kaplı yüksek dayanımlı çelik" },
      { label: "Tip", value: "Çift kulaklı" },
      { label: "Standart", value: "UL 2239 · CSA C22.2 No.18.4-04" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "A (inch)", "B (inch)", "C (inch)", "Ambalaj Adedi"],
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
    name: "EMT Boru Asma Kelepçesi",
    zone: "genel",
    image: `${U}/2025/11/Boru-Asma-Kelepcesi_adanex.webp`,
    summary:
      "Boru Asma Kelepçesi, boruların güvenli, stabil ve uzun ömürlü şekilde sabitlenmesi için kullanılan dayanıklı bir montaj elemanıdır.",
    description:
      "Boru Asma Kelepçesi, boruların güvenli, stabil ve uzun ömürlü şekilde sabitlenmesi için kullanılan dayanıklı bir montaj elemanıdır. Çelik gövdesi ve galvaniz kaplaması sayesinde yüksek korozyon direnci sunar ve hem iç hem dış ortamlarda güvenilir performans sağlar.\n\nCivata ve somunla kolayca monte edilebilen yapısı, boruların asma veya taşıyıcı yüzeylere sabitlenmesini pratik hale getirir. UL 2239 ve CSA C22.2 No. 18.4-04 standartlarına uygun olarak üretilir.",
    applications: ["Boru asma ve sabitleme uygulamaları", "Elektrik ve mekanik tesisatlar", "Endüstriyel montaj sistemleri"],
    specs: [
      { label: "Hammadde", value: "Galvaniz kaplı çelik" },
      { label: "Bağlantı", value: "Civata ve somunlu" },
      { label: "Standart", value: "UL 2239 · CSA C22.2 No. 18.4-04" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "A (inch)", "B (inch)", "C (inch)", "Ambalaj (Adet)"],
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
    name: "İzoleli – Topraklamalı Metal Bushing",
    zone: "genel",
    image: `${U}/2025/11/Izoleli-Topraklamali-Metal-Bushing_adanex.webp`,
    summary:
      "Topraklamalı Metal Bushing, IMC ve Rigid boruların sonlandırılması ve güvenli şekilde topraklanması için kullanılan profesyonel bir bağlantı elemanıdır.",
    description:
      "Topraklamalı Metal Bushing, IMC ve Rigid boruların sonlandırılması ve güvenli şekilde topraklanması için kullanılan profesyonel bir bağlantı elemanıdır. Çelik, zamak ve alüminyum gibi dayanıklı malzemelerden üretilen bu bushing, hem mekanik dayanım hem de elektriksel güvenlik sağlar. İzoleli yapısı sayesinde boru ile kablo arasındaki teması güvenli hale getirir.\n\nSıkmalı ve vidalı tasarımı, montaj sırasında hızlı ve sağlam bir bağlantı oluşturur. UL 467, ANSI C80.1, WW-C-563 ve CSA C22.2 No. 41-13 standartlarına uyum gösterir.",
    applications: ["IMC veya Rigid boruların kutu veya muhafazalara sonlandırılması", "Topraklama kablosunun hızlı montajı", "Kablo izolasyonunun korunması", "Endüstriyel tesisler, panolar ve dış ortam elektrik tesisatları"],
    specs: [
      { label: "Hammadde", value: "Çelik · Zamak · Alüminyum" },
      { label: "Yapı", value: "İzoleli, sıkmalı ve vidalı" },
      { label: "Uyumluluk", value: "IMC ve Rigid borular" },
      { label: "Standart", value: "UL 467 · ANSI C80.1 · WW-C-563 · CSA C22.2 No. 41-13" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "A (inch)", "B (inch)", "C (inch)", "Ağırlık (Kg)"],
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
    name: "EMT Boru Bükme Aparatı",
    zone: "genel",
    image: `${U}/2025/11/EMT-Boru-Bukme-Aparati_adanex.webp`,
    summary:
      "Boru Bükme Aparatı, EMT ve IMC boruların sahada hızlı, doğru ve kontrollü bir şekilde bükülmesi için tasarlanmış portatif bir bükme ekipmanıdır.",
    description:
      "Boru Bükme Aparatı, EMT ve IMC boruların sahada hızlı, doğru ve kontrollü bir şekilde bükülmesi için tasarlanmış portatif bir bükme ekipmanıdır. Hafif alüminyum gövdesi, hem dayanıklılık hem de kolay taşıma imkânı sunar. Çelik sapı sayesinde kullanıcıya güçlü bir tutuş sağlar ve büküm sırasında yüksek kontrol kazandırır.\n\nSökülebilir yapısı ile depolama ve nakliye süreçlerini kolaylaştırır. Elektrik tesisatlarında profesyonel kullanım için ideal olan bu bükme aparatı, uzun ömürlü ve güvenilir bir çözümdür.",
    applications: ["EMT boruların bükülmesi", "IMC boruların kontrollü bükülmesi", "Elektrik tesisatı saha uygulamaları"],
    specs: [
      { label: "Hammadde", value: "Alüminyum gövde, çelik saplı" },
      { label: "Tasarım", value: "Sökülebilir, portatif, ergonomik" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "Ağırlık (kg/adet)"],
      rows: [
        ["ADA.EMT.EF.171", '1/2″ EMT', "2.57"],
        ["ADA.EMT.EF.172", '3/4″ EMT, 1/2″ IMC', "1.89"],
        ["ADA.EMT.EF.173", '1″ EMT, 3/4″ IMC', "2.50"],
      ],
    }],
  },
  "emt-boru-kaucuk-entul": {
    name: "EMT Boru Kauçuk Entül",
    zone: "genel",
    image: `${U}/2026/01/kaucuk-entul-adanex-e1768212752401.webp`,
    summary:
      "EMT Boru Kauçuk Entül, EMT boruların sonlandırma noktalarında kabloların kesilmesini, aşınmasını ve zarar görmesini önlemek amacıyla kullanılan koruyucu bir ekipmandır.",
    description:
      "EMT Boru Kauçuk Entül, boru ağızlarına takılarak kablolar ile metal yüzey arasında güvenli bir bariyer oluşturur ve tesisat güvenliğini artırır. UL 797, ANSI C80.1 ve WW-C-563 normlarına uygun olarak üretilir.\n\nKauçuk malzemeden imal edilmesi sayesinde hem yüksek esneklik hem de uzun ömürlü dayanıklılık sağlar. Esnek gövde yapısı, EMT boru uçlarına kolay ve hızlı montaj imkânı sunar.",
    applications: ["EMT boruların uç kısımlarında kabloların güvenli şekilde sonlandırılması", "Kabloların keskin boru kenarlarıyla temasını engelleme", "İç ve dış mekân elektrik tesisat uygulamaları"],
    specs: [
      { label: "Hammadde", value: "Kauçuk" },
      { label: "Kullanım", value: "EMT boru sonlandırmalarında kablo koruması" },
      { label: "Standart", value: "UL 797 · ANSI C80.1 · WW-C-563" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)"],
      rows: [
        ["ADA.SENT.30.01", '1/2″'], ["ADA.SENT.30.02", '3/4″'], ["ADA.SENT.30.03", '1″'],
        ["ADA.SENT.30.04", '1 1/4″'], ["ADA.SENT.30.05", '1 1/2″'], ["ADA.SENT.30.06", '2″'],
        ["ADA.SENT.30.07", '2 1/2″'], ["ADA.SENT.30.08", '3″'], ["ADA.SENT.30.09", '4″'],
      ],
    }],
  },
  "emt-seffaf-entul": {
    name: "EMT Şeffaf Entül",
    zone: "genel",
    image: `${U}/2025/11/EMT-Seffaf-Entul_adanex.webp`,
    summary:
      "EMT Şeffaf Entül, PVC malzemeden üretilmiş koruyucu bir uç kapama elemanıdır. EMT boruların uçlarına takılarak boru içindeki kabloların keskin kenarlara temas etmesini engeller.",
    description:
      "EMT Şeffaf Entül, PVC malzemeden üretilmiş koruyucu bir uç kapama elemanıdır. EMT boruların uçlarına takılarak boru içindeki kabloların keskin kenarlara temas etmesini engeller ve kablo izolasyonunun zarar görmesini önler. Esnek PVC yapısı sayesinde boru ucuna kolayca oturur.\n\nYapısı gereği kabloların yıpranma, aşınma ve darbe kaynaklı hasarlara karşı korunmasını sağlar. İç ve dış mekan elektrik tesisatlarında güvenli, pratik ve uzun ömürlü bir çözüm sunar.",
    applications: ["EMT boruların uçlarında kablo koruma", "Kabloların keskin boru kenarlarına temasını engelleme", "İç ve dış mekan tesisat uygulamaları"],
    specs: [
      { label: "Hammadde", value: "Polivinil Klörür (PVC)" },
      { label: "Yapı", value: "Esnek gövde" },
      { label: "Montaj", value: "EMT boru uçlarına kolay montaj" },
    ],
    tables: [{
      columns: ["Kod No", "Ölçü (inch)", "A (mm)", "B (mm)", "C (mm)", "Ambalaj (Adet)"],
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

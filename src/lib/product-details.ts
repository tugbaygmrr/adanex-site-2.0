/**
 * Ürün detay içerikleri — kaynak: adanex.com.tr ürün sayfaları (birebir/verbatim).
 * description: açıklama paragrafları (\n\n ile), applications: kullanım alanları,
 * specs: teknik özellik tablosu (etiket/değer).
 */

export type ProductDetail = {
  description: string;
  applications: string[];
  specs: { label: string; value: string }[];
};

const THREADS = "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228";

export const kabloRakorDetails: Record<string, ProductDetail> = {
  "ip68-super-etanj-polyamid-kablo-rakor": {
    description:
      "Maksimum Sızdırmazlık • Basınç Dengeleme • Profesyonel Endüstriyel Koruma\n\nIP-68 Süper Etanj Polyamid Ventilli Kablo Rakoru, gelişmiş “vent” yapısı sayesinde iç basıncı dengelerken dış etkenlere karşı tam sızdırmazlık sunar. Nem, yoğuşma ve basınç değişimlerini güvenli şekilde dış ortama aktarır. Elektronik panolar, otomasyon sistemleri, dış ortam kutuları ve sıcaklık farklarının yoğun olduğu bölgelerde uzun ömürlü, güvenilir ve profesyonel bir çözüm sağlar. Hassas ekipmanların korunması gereken tüm endüstriyel uygulamalarda maksimum performans sunar.",
    applications: ["Elektrik panoları", "otomasyon kutuları", "dış ortam aydınlatma direkleri", "güneş enerjisi sistemleri", "telekomünikasyon altyapıları", "makine otomasyonu ve sıcaklık değişimlerinin yoğun olduğu dış ortamlar"],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-20°C / +80°C" },
      { label: "Hammadde", value: "Polyamid PA 6" },
      { label: "Sızdırmazlık", value: "IP 68" },
      { label: "Renk", value: "RAL 7001 (Gri) · RAL 7035 (Açık Gri) · RAL 9005 (Siyah)" },
    ],
  },
  "ip68-super-etanj-polyamid-ventilli-kablo-rakor": {
    description:
      "Maksimum Sızdırmazlık • Basınç Dengeleme • Profesyonel Endüstriyel Koruma\n\nIP-68 Süper Etanj Polyamid Ventilli Kablo Rakoru, gelişmiş “vent” yapısı sayesinde iç basıncı dengelerken dış etkenlere karşı tam sızdırmazlık sunar. Nem, yoğuşma ve basınç değişimlerini güvenli şekilde dış ortama aktarır. Elektronik panolar, otomasyon sistemleri, dış ortam kutuları ve sıcaklık farklarının yoğun olduğu bölgelerde uzun ömürlü, güvenilir ve profesyonel bir çözüm sağlar. Hassas ekipmanların korunması gereken tüm endüstriyel uygulamalarda maksimum performans sunar.",
    applications: ["Elektrik panoları", "otomasyon kutuları", "dış ortam aydınlatma direkleri", "güneş enerjisi sistemleri", "telekomünikasyon altyapıları", "makine otomasyonu ve sıcaklık değişimlerinin yoğun olduğu dış ortamlar"],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-20°C / +80°C" },
      { label: "Hammadde", value: "Polyamid PA 6" },
      { label: "Sızdırmazlık", value: "IP 68" },
      { label: "Renk", value: "RAL 7001 (Gri) · RAL 7035 (Açık Gri) · RAL 9005 (Siyah)" },
    ],
  },
  "ip68-super-etanj-pirinc-kablo-rakor-nikel": {
    description:
      "IP-68 Süper Etanj Pirinç Kablo Rakoru – Nikel Kaplama, ağır endüstriyel koşullarda kablo giriş noktalarında maksimum koruma sağlamak amacıyla geliştirilmiş yüksek performanslı bir bağlantı elemanıdır. Metal gövdesi, nikel kaplama yüzeyi ve gelişmiş sızdırmazlık yapısı sayesinde suya, toza, neme ve kimyasal etkilere karşı tam koruma sunar.\n\nPirinç gövde, yüksek mekanik dayanım ve uzun ömür sağlarken; nikel kaplama, korozyon ve yüzey aşınmasına karşı üstün bir bariyer oluşturur. Süper Etanj contalama teknolojisi, kabloyu homojen basınç ile kavrar ve zorlu ortamlarda bile tam sızdırmazlık sağlar.\n\nBu rakor, elektrik panoları, otomasyon hatları, makine kabinleri, dış ortam kutuları, enerji sistemleri ve proses tesisleri gibi dayanım gereksinimi yüksek tüm uygulamalarda güvenilir ve profesyonel bir çözüm sunar. Su temasının yoğun olduğu, yüksek titreşimin bulunduğu ve mekanik darbeye açık bölgelerde uzun ömürlü kullanım sağlar.\n\nDenizcilik, petrol ve kimya tesisleri, solar enerji sistemleri, motor–sensör bağlantıları ve endüstriyel panolarda güvenle tercih edilir. Geniş ölçü seçenekleri sayesinde farklı kablo çaplarına uyum sağlar ve montaj sırasında yüksek stabilite sunar.",
    applications: ["Endüstriyel elektrik panoları", "Makine otomasyonu (CNC, proses makineleri)", "Dış ortam (IP korumalı) kutular", "Petrol, kimya ve rafineri tesisleri", "Solar inverter & enerji sistemleri", "Sensör–motor bağlantı kutuları", "Denizcilik ve ağır sanayi"],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 & Nikel & Paslanmaz" },
      { label: "Sızdırmazlık", value: "IP 68" },
      { label: "Renk", value: "Standart" },
    ],
  },
  "ip68-waterproof-pirinc-kablo-rakor-nikel": {
    description:
      "IP-68 Süper Etanj Waterproof Pirinç Kablo Rakoru – Nikel Kaplama, elektrik panoları, fabrika otomasyon sistemleri ve dış ortam bağlantı noktalarında yüksek su geçirmezlik, güçlü mekanik dayanım ve uzun ömürlü kullanım sunmak için tasarlanmış profesyonel bir kablo rakorudur. Pirinç gövdesi ve nikel kaplama yüzeyi sayesinde ağır endüstriyel koşullarda bile korozyona karşı yüksek direnç sağlar.\n\nGelişmiş Süper Etanj contalama teknolojisi ile IP-68 sınıfında tam sızdırmazlık sunar ve su, yağ, nem, kimyasal temasının yoğun olduğu sahalarda maksimum koruma sağlar. Waterproof yapısı sayesinde basınçlı su, yağmurlama, nemli ortamlar ve zorlu dış mekan şartlarında güvenle kullanılabilir.\n\nMetal gövdesinin sağladığı stabilite, yüksek darbe ve titreşim dayanımı ile sanayi tipi uygulamalarda uzun süreli performans garanti eder. Geniş kablo sıkma aralığı, tam yüzey kavrama sağlayan contalama sistemi ve profesyonel sıkma yapısı sayesinde en zorlu tesisat koşullarında bile güvenli bağlantı sunar.\n\nBu rakor, elektrik panolarından enerji dağıtım kutularına, denizcilik uygulamalarından kimya tesislerine kadar birçok endüstriyel alanda tercih edilen yüksek seviye bir waterproof çözümüdür. Özellikle su, yağ, kimyasal ve dış ortam etkilerinin yoğun olduğu bölgelerde üstün koruma sağlar.",
    applications: ["Dış ortam panoları", "Makine kabinleri ve proses otomasyonu", "Solar inverter kutuları ve enerji sistemleri", "Denizcilik ve marina elektriği", "Kimya, petrol ve endüstriyel proses tesisleri", "Yer altı kutuları", "Sensör, motor, pompa ve saha ekipmanları", "CCTV ve güvenlik sistemleri"],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 & Nikel & Paslanmaz" },
      { label: "Sızdırmazlık", value: "IP 68" },
      { label: "Renk", value: "Standart" },
    ],
  },
  "ip55-kelepceli-pirinc-kablo-rakor": {
    description:
      "IP-55 Kelepçeli Pirinç Kablo Rakoru, elektrik panoları, makine bağlantı noktaları ve endüstriyel sistemlerde kabloların sağlam ve güvenli şekilde sabitlenmesi için tasarlanmış dayanıklı bir metal rakordur. Pirinç gövdesi, güçlü kelepçeli tutma mekanizması ve IP-55 koruma seviyesi sayesinde kabloyu hem mekanik yüklerden korur hem de sıçrayan suya karşı güvenli bir çalışma alanı sağlar.\n\nKelepçeli sıkma yapısı, kabloyu geniş bir yüzeyden kavrayarak çekme, titreşim ve hareketli mekanik yüklerin bulunduğu ortamlarda gevşemeyi önler. Bu özellik, ürünü özellikle makine imalatı, CNC sistemleri, motor-pompa bağlantıları ve hareketli sanayi ekipmanlarında ideal bir çözüm haline getirir.\n\nPirinç metal gövde, standart plastik rakorlara göre çok daha yüksek mekanik dayanım sunar; kimyasal ortamlara, darbeye, titreşime ve uzun süreli yük altında deformasyona karşı dayanıklılığı artırır. Orta seviye sızdırmazlık gerektiren uygulamalar için üretilen IP-55 sınıfı, kablonun girdiği noktalarda su sıçramalarına karşı güvenli bir koruma sağlar.\n\nBu rakor, ağır iş koşullarında uzun süreli performans gerektiren profesyonel uygulamalarda güvenilir bir kablo sabitleme bileşeni olarak tercih edilir.",
    applications: ["Endüstriyel makine imalatı", "CNC makineleri ve hareketli sistemler", "Motor ve pompa bağlantıları", "Elektrik ve otomasyon panoları", "Petrol, kimya ve proses tesisleri", "Kompresör ve pnömatik hidrolik sistemler", "Fabrika içi kablo yönetimi", "Titreşimli ve yüksek yük altında çalışan alanlar"],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Pirinç & Nikel & Paslanmaz" },
      { label: "Sızdırmazlık", value: "IP 55" },
      { label: "Renk", value: "Standart" },
    ],
  },
  "ip55-normal-pirinc-kablo-rakor": {
    description:
      "IP-55 Normal Pirinç Kablo Rakoru, elektrik panolarında, makine bağlantı noktalarında ve endüstriyel kablolama hatlarında güvenli kablo sabitleme sağlamak için tasarlanmış bir metal rakordur. Pirinç gövde yapısı sayesinde yüksek mekanik dayanım sunar ve IP-55 seviyesindeki koruma sınıfı ile toza karşı sınırlı koruma ve her yönden gelen su sıçramalarına dayanıklılık sağlar.\n\nBu rakor, hem iç ortam hem de hafif dış ortam uygulamalarında uzun ömürlü performans sunar. Titreşimli ve yoğun kablo hareketinin olduğu uygulamalarda stabil bağlantı sağlayan standart sıkma mekanizmasına sahiptir. Kabloyu çevresel olarak kavrayarak güvenli bir sabitleme oluşturur ve endüstriyel ekipmanlarda sorunsuz kullanım imkânı tanır.\n\nKullanım alanları arasında elektrik panoları, makine gövdeleri, CNC ve motor bağlantıları, fabrika içi kontrol ve güç kablolamaları, proses hatları ve sıçrama riski bulunan endüstriyel ortamlar bulunur. Metal pirinç gövdesi sayesinde plastik rakorlara göre çok daha dayanıklı ve profesyonel bir çözüm sunar.",
    applications: ["Elektrik ve otomasyon panoları", "Makine gövdeleri ve şaseleri", "CNC, motor ve pompa bağlantıları", "Fabrika içi güç ve kontrol kablolamaları", "Petrol, kimya ve proses tesisleri", "Hafif dış ortam ve sıçrama riski olan sanayi hatları", "Endüstriyel saha kutuları ve cihaz bağlantıları"],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Pirinç & Nikel & Paslanmaz" },
      { label: "Sızdırmazlık", value: "IP 55" },
      { label: "Renk", value: "Standart" },
    ],
  },
  "emc-ip68-pirinc-kablo-rakor-nikel": {
    description:
      "EMC IP-68 Süper Etanj Pirinç Kablo Rakoru – Nikel Kaplama, elektromanyetik parazitlere (EMC) karşı üstün koruma sağlayan ve IP-68 seviyesinde tam sızdırmazlık sunan profesyonel bir kablo rakoru çözümüdür. Pirinç gövdesi ve nikel kaplama yüzeyi, ağır endüstriyel ortamlarda yüksek mekanik dayanım, uzun ömür ve korozyon direnci sağlar.\n\nEMC yapısı, kablonun ekranlama örgüsü ile tam yüzey temas kurarak elektromanyetik girişimleri engeller. Bu özellik, sinyal bütünlüğünün korunmasını, ölçüm doğruluğunun artmasını ve endüstriyel kontrol sistemlerinde güvenilir iletişim sağlanmasını mümkün kılar. IP-68 sızdırmazlık seviyesi ise rakorun toza, suya, neme ve dış ortam etkilerine karşı maksimum dayanım sunmasını sağlar.\n\nBu rakor; endüstriyel otomasyon hatları, sinyal ve haberleşme kabloları, sensör ve encoder bağlantıları, robotik sistemler, proses makineleri, denizcilik uygulamaları ve yüksek elektromanyetik gürültünün bulunduğu tüm tesislerde güvenle kullanılır. Nikel kaplama sayesinde tuzlu nem, kimyasal ortamlar, titreşim ve mekanik darbeye karşı uzun ömürlü bir performans elde edilir.\n\nMontaj sırasında kablo örgüsünün EMC temas yüzeyine tam oturması, pano deliğinin çapaksız olması ve sıkma somununun üretici tork değerinde sıkılması önerilir. Bu sayede hem EMC koruması hem de IP-68 sızdırmazlık performansı tam olarak sağlanır.\n\nEMC IP-68 pirinç rakor, elektronik, otomasyon ve endüstriyel sinyal uygulamalarında güvenliği ve performansı bir üst seviyeye taşımak isteyen profesyonel kullanıcılar için ideal bir çözümdür.",
    applications: ["Elektrik ve otomasyon panoları", "Dış ortam bağlantı kutuları", "Güneş enerjisi inverter kutuları", "Telekom ekipmanları", "Makine otomasyonu ve sensör kutuları", "Denizcilik ve liman uygulamaları", "Sıcaklık farkının yoğun olduğu dış ortam sistemleri"],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Pirinç / Nikel" },
      { label: "Sızdırmazlık", value: "IP 68" },
      { label: "Sertifika", value: "DNV-GL & UL" },
      { label: "Renk", value: "Standart" },
    ],
  },
  "topraklamali-pirinc-kablo-rakor": {
    description:
      "Topraklamalı Pirinç Kablo Rakoru (Contalı – Contasız), metal gövdeli panolarda, endüstriyel makine bağlantılarında ve topraklama gerektiren tüm tesisatlarda güvenli kablo sabitleme ve iletkenlik sağlamak için tasarlanmış yüksek performanslı bir kablo rakor sistemidir. MS-58 pirinç gövdesi, nikel kaplı yüzey koruması ve üstün iletkenlik özellikleri sayesinde hem mekanik dayanım hem de düşük dirençli topraklama bağlantıları için ideal bir çözüm sunar.\n\nBu rakor serisi, contalı ve contasız seçenekleriyle farklı çevresel koşullara ve uygulama ihtiyaçlarına uyum sağlar. Contalı versiyon, IP sınıfının yükseltilmesi gereken dış ortam veya yüksek nemli alanlarda maksimum izolasyon sağlarken, contasız model iç ortam ve standart endüstriyel kullanımda daha hızlı montaj ve ekonomik avantaj sunar.\n\nTopraklama fonksiyonlu özel tasarımı, metal panolarda elektriksel sürekliliği artırarak işletme güvenliğini üst seviyeye taşır. Mekanik darbelere, titreşime ve çevresel etkilere dayanıklı yapı; uzun ömürlü, güvenilir ve profesyonel bağlantı sağlar.",
    applications: ["Metal elektrik panoları", "Makine ve otomasyon kabinleri", "Motor, sensör ve saha ekipmanları", "Endüstriyel üretim hatları", "Kimya, petrol, proses tesisleri", "Dış ortam enerji ve aydınlatma sistemleri", "Topraklamanın zorunlu olduğu saha kutuları"],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Nikel" },
      { label: "Norm", value: "DIN 89280 · VG 88812 · VG 88773" },
      { label: "Renk", value: "Standart" },
    ],
  },
  "pirinc-kortapa": {
    description:
      "Pirinç Körtapa, elektrik panolarında, makine gövdelerinde, bağlantı kutularında ve kullanılmayan kablo girişlerinde güvenli körleme sağlamak amacıyla üretilmiş dayanıklı bir metal kapama elemanıdır. MS-58 pirinç ve nikel içeriği sayesinde yüksek mekanik dayanım sunar ve hem iç hem de dış ortam koşullarında güvenilir performans sağlar.\n\nYapısı gereği korozyona, titreşime, darbelere ve ısı değişimlerine karşı dirençlidir. Bu sayede endüstriyel tesislerde, enerji dağıtım sistemlerinde, saha kutularında ve ağır çalışma şartlarının bulunduğu ortamlarda uzun ömürlü bir çözüm sunar. Kullanılmayan dişli girişlerin güvenli şekilde izole edilmesini sağlayarak pano içindeki ekipmanların korunmasına yardımcı olur.\n\nPirinç malzemenin profesyonel görünümü ve yüksek dayanımı, plastik kör tapalara göre çok daha sağlam ve endüstriyel standartlara uygun bir bağlantı çözümü sunar. Enerji, otomasyon, üretim hatları, CNC makineleri, saha aydınlatma kutuları gibi birçok sektörde tercih edilir.\n\nDoğru montaj ve uygun diş yapısının seçilmesiyle körtapa tam sızdırmazlık sağlar ve kullanılmayan girişlerin kapatılmasında maksimum güvenlik elde edilir.",
    applications: [],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Pirinç & Nikel" },
      { label: "Direktif", value: "2014/34/EU" },
      { label: "Kullanım", value: "Standart kablolarda kullanılır." },
      { label: "Renk", value: "Standart" },
    ],
  },
  "polyamid-kortapa": {
    description:
      "Polyamid Körtapa, elektrik panolarında, bağlantı kutularında ve kullanılmayan kablo girişlerinde güvenli körleme sağlar. Polyamid PA6 malzemenin yüksek mekanik dayanımı, kimyasal direnci ve hafif yapısı sayesinde ürün hem iç hem dış ortam uygulamalarında uzun ömürlü performans sunar.\n\nToz, nem, kir ve yabancı cisim girişini önleyerek pano içi ekipmanların korunmasını sağlar. Geniş PG ve Metrik ölçü seçeneklerine sahip olması, ürünü birçok endüstriyel uygulamayla tam uyumlu hale getirir.\n\nRAL 7001 gri, RAL 7035 açık gri ve RAL 9005 siyah renk seçenekleri, tasarım bütünlüğü gerektiren panolarda estetik bir görünüm oluşturur.\n\nPolyamid yapısı, özellikle titreşimli ortamlarda gevşeme yapmadan stabil bir kullanım sunar ve korozyon oluşumunu engellediği için metal kör tapalara göre daha uzun ömürlü bir çözüm sağlar.",
    applications: ["Elektrik panoları", "Bağlantı kutuları", "Otomasyon & kontrol panoları", "CNC, makine ekipmanları", "Aydınlatma armatürleri", "Endüstriyel saha kutuları", "Boş bağlantı girişlerinin kapatılması"],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-20°C / +80°C" },
      { label: "Hammadde", value: "Polyamid PA6" },
      { label: "Renk", value: "RAL 7001 (Gri) · RAL 7035 (Açık Gri) · RAL 9005 (Siyah)" },
    ],
  },
  "polyamid-pano-havalandirma-tapasi": {
    description:
      "IP-54 & IP-68 Polyamid Pano Havalandırma Tapası, elektrik panolarında, otomasyon kabinlerinde ve dış ortam kutularında yoğuşmayı azaltmak, basınç farklarını dengelemek ve elektronik bileşenlerin ömrünü uzatmak için tasarlanmış profesyonel bir havalandırma bileşenidir. Polyamid gövdesi, yüksek koruma sınıfları ve özel hava geçiş teknolojisi sayesinde pano içindeki nem miktarını düzenler, su girişine karşı koruma sağlar ve zorlu çevresel koşullarda bile kararlı performans sunar.\n\nÜrün, sıcaklık değişimlerinden kaynaklanan yoğuşma problemlerini minimize ederken kontrollü hava sirkülasyonu sağlar. Bu sayede pano içerisindeki devre kartları, sensörler, güç üniteleri ve bağlantı ekipmanları çok daha güvenli bir şekilde çalışır. Hafif, dayanıklı, halojensiz ve korozyona uğramayan yapıdaki polyamid malzeme sayesinde hem iç ortam hem de dış ortam uygulamalarında uzun ömürlü bir çözüm sağlar.\n\nElektrik panoları, makine kabinleri, telekom kutuları, inverter sistemleri, aydınlatma kutuları ve yer altı bağlantı kutuları gibi nem ve sıcaklık farkının oluşturduğu risklerin bulunduğu tüm uygulamalarda ideal bir kullanım sunar.",
    applications: ["Elektrik panoları", "Otomasyon ve kontrol kabinleri", "Inverter ve güneş enerjisi kutuları", "Telekom panoları", "Makine kabinleri", "HVAC ve iklimlendirme kontrol üniteleri", "Dış ortam aydınlatma kutuları", "Yer altı bağlantı kutuları"],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-20°C / +80°C" },
      { label: "Hammadde", value: "Polyamid PA 6 & Paslanmaz" },
      { label: "Sızdırmazlık", value: "IP 54 / IP 68" },
      { label: "Renk", value: "RAL 7001 (Gri) · RAL 7035 (Açık Gri)" },
    ],
  },
  "polyamid-paslanmaz-drenaj-tapasi": {
    description:
      "IP-54 Polyamid & Paslanmaz Drenaj Tapası, elektrik panolarında, otomasyon kabinlerinde ve dış ortam bağlantı kutularında oluşan yoğuşma suyunu güvenli şekilde dışarı tahliye etmek için tasarlanmış bir drenaj bileşenidir. Pano tabanında biriken nemin suya dönüşmesiyle oluşan kondenzasyonun dışarı atılmasını sağlayarak elektronik bileşenlerin ömrünü uzatır ve pano içi nem dengesini korur.\n\nPolyamid gövde hafiflik ve kimyasal dayanım sunarken, paslanmaz çelik bileşenler zorlu çevresel koşullarda yüksek mekanik dayanım sağlar. Bakım gerektirmeyen yapısı ve montaj kolaylığıyla hem iç hem dış ortam panolarında güvenilir bir drenaj çözümü sunar. Yoğuşmanın yoğun olduğu inverter kutuları, telekom panoları, aydınlatma kutuları ve dış ortam uygulamalarında profesyonel kullanım için ideal bir üründür.",
    applications: ["Elektrik ve dağıtım panoları", "Otomasyon ve kontrol kabinleri", "Solar & inverter kutuları", "Dış ortam aydınlatma kutuları", "Telekom panoları", "Makine gövdeleri", "HVAC kontrol kutuları", "Kamera ve güvenlik panoları"],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-20°C / +80°C" },
      { label: "Hammadde", value: "Polyamid PA 6 & Paslanmaz" },
      { label: "Sızdırmazlık", value: "IP 54" },
      { label: "Renk", value: "RAL 7001 (Gri) · RAL 7035 (Açık Gri)" },
    ],
  },
  "tp-kaucuk-kortapa": {
    description:
      "TP & Kauçuk Körtapa, elektrik panolarında, otomasyon kutularında, makine gövdelerinde ve çeşitli endüstriyel saha ekipmanlarında kullanılmayan kablo girişlerinin güvenli ve sızdırmaz şekilde kapatılması için tasarlanmış profesyonel bir körleme elemanıdır. Termoplastik (TP) ve kauçuk malzeme kombinasyonu, yapıya hem esneklik hem de dayanıklılık kazandırır.\n\nTitreşimli ortamlarda gevşeme yapmayan elastik gövdesi sayesinde, pano içi veya dış ortam fark etmeksizin uzun ömürlü bir kapatma performansı sunar. Yüksek neme, toza, yağlara ve dış ortam etkilerine karşı dayanıklı yapısı ile endüstriyel alanlarda sorunsuz kullanım sağlar.\n\nMontajı son derece hızlıdır; ek bir vida, somun veya özel ekipman gerektirmez. Deliğe manuel olarak bastırıldığında sıkı bir tutuş sağlayarak yüzeyde yüksek sızdırmazlık oluşturur.",
    applications: ["Elektrik panoları", "Bağlantı kutuları", "Makine gövdeleri", "Enerji dağıtım ekipmanları", "Telekom & CCTV kutuları", "Tüm kullanılmayan kablo girişlerinin kapatılması"],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-20°C / +80°C" },
      { label: "Hammadde", value: "Polyamid PA6 + TP / Kauçuk" },
      { label: "Renk", value: "RAL 7035 (Açık Gri) · RAL 9005 (Siyah)" },
    ],
  },
  "pirinc-somun": {
    description:
      "Pirinç Somun, elektrik panolarında, kablo rakoru montajlarında, bağlantı kutularında ve birçok endüstriyel ekipmanda kullanılan yüksek dayanımlı bir sabitleme elemanıdır. Pirinçten üretilmiş olması, hem mekanik dayanım hem de korozyon direnci açısından üstün performans sağlar. Kablo rakorlarıyla birlikte kontra somun olarak kullanılabilir veya metal yüzeylerde sağlam bir sıkma gereksinimini karşılamak için tek başına tercih edilebilir.",
    applications: ["Elektrik panoları ve dağıtım kutuları", "Kablo rakorlarının sabitlenmesi", "Otomasyon ve kontrol ekipmanları", "Makine ve mekanik montaj uygulamaları", "Enerji ve telekom saha ekipmanları", "Endüstriyel yüzeylerde sabitleme gerektiren tüm noktalar"],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Pirinç & Nikel & Paslanmaz" },
      { label: "Renk", value: "Standart" },
    ],
  },
  "polyamid-somun": {
    description:
      "Polyamid Somun, elektrik panolarında, bağlantı kutularında, kablo rakorlarında ve endüstriyel montaj uygulamalarında kullanılan hafif, yalıtkan ve uzun ömürlü bir sabitleme bileşenidir. Polyamid PA6 malzeme yapısı elektriksel iletkenliği tamamen ortadan kaldırır, paslanma yapmaz ve kimyasal ortamlarda yüksek stabilite sağlar.\n\nMetal somunlara kıyasla çok daha hafif yapıda olması, titreşimli ortamlarda gevşeme riskini azaltır ve plastik ekipmanlarla tam uyumlu bağlantı sağlar. RAL 7001 gri, RAL 7035 açık gri ve RAL 9005 siyah renk seçenekleri ile kullanıcıya geniş uyumluluk sunar.\n\nKablo rakorlarının pano yüzeylerine sabitlenmesi başta olmak üzere, otomasyon, telekomünikasyon, elektrik ve makine sektörlerinde yaygın şekilde tercih edilir. Yalıtım gerektiren uygulamalarda güvenli ve ekonomik bir çözüm sunar.",
    applications: ["Elektrik panoları", "Bağlantı kutuları", "Kablo rakor sabitleme", "Telekom & zayıf akım sistemleri", "Makine içi montaj", "Aydınlatma armatürleri"],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-20°C / +80°C" },
      { label: "Hammadde", value: "Polyamid PA 6" },
      { label: "Renk", value: "RAL 7001 (Gri) · RAL 7035 (Açık Gri) · RAL 9005 (Siyah)" },
    ],
  },
  "adaptor-reduksiyon-nipel": {
    description:
      "Adaptör / Redüksiyon / Nipel, elektrik panoları, bağlantı kutuları, saha ekipmanları ve endüstriyel tesisatlarda farklı diş ölçülerine sahip bağlantı elemanlarının birbiriyle uyumlu hâle getirilmesi için kullanılan profesyonel metal bağlantı bileşenleridir. Pirinç veya benzeri yüksek dayanımlı metallardan üretilen bu parçalar, kablo rakorları ve dişli bağlantı elemanları arasında doğru geçişi sağlar.\n\nBu ürün grubu, kablo girişlerinin büyütülmesi, küçültülmesi veya iki farklı dişli parçanın birleştirilmesi gereken tüm endüstriyel uygulamalarda güvenli ve uzun ömürlü bir çözüm sunar.",
    applications: ["Elektrik panoları ve saha kutuları", "Makine ve otomasyon ekipmanları", "Enerji dağıtım sistemleri", "Ölçüm, sensör ve kontrol bağlantıları", "CNC ve proses makineleri", "Dış ortam enerji kabinleri", "Kablo rakorlarının giriş ölçülerine uyum sağlama gereken her alan"],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Pirinç & Nikel & Paslanmaz" },
      { label: "Renk", value: "Standart" },
    ],
  },
  "trafo-pirinc-kablo-rakor": {
    description:
      "Trafo Pirinç Kablo Rakoru (Wiping Brass Gland), özellikle transformatör kablo girişleri için geliştirilmiş yüksek dayanımlı bir bağlantı ekipmanıdır. Wiping tipi özel yapısı sayesinde kablo kılıfı ile rakor arasında düzgün ve temiz bir yüzey oluşturur. Bu yapı, trafo bağlantılarında hem mekanik bütünlüğü hem de sızdırmazlık güvenliğini en üst seviyeye taşır.\n\nPirinç gövdesi sayesinde yüksek sıcaklıklara, titreşimli ortamlara ve ağır endüstriyel koşullara karşı maksimum dayanım gösterir. Trafoların OG ve AG kablo girişlerinde uzun süreli metal stabilitesi sunarak profesyonel bir bağlantı performansı oluşturur.",
    applications: ["Dağıtım ve güç trafoları", "Trafo hücreleri ve pano bağlantıları", "OG ve AG enerji kabloları", "Endüstriyel enerji dağıtım sistemleri", "Dış ortam trafolarında saha kablo girişleri"],
    specs: [
      { label: "Diş Normları", value: THREADS },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Pirinç & Nikel" },
      { label: "Renk", value: "Standart" },
    ],
  },
  "exproof-zirhsiz-kablo-rakoru": {
    description:
      "Exproof Zırhsız Kablo Rakoru, patlayıcı gaz ve toz ortamlarında kullanılan zırhsız kabloların ekipmanlara güvenli şekilde bağlanması için tasarlanmış yüksek koruma sınıfına sahip bir bağlantı elemanıdır. Alev geçirmez gövdesi, sızdırmazlık sağlayan özel iç sıkma mekanizması ve Ex d / Ex e / Ex tb koruma yapıları ile tehlikeli bölgelerde güvenli kullanım sunar.\n\nBu rakor, zırhsız kablonun dış kılıfına zarar vermeden sıkma yapar ve kabloyu çepeçevre kavrayan yüzey tasarımıyla çekme, gerilme ve titreşim kaynaklı zorlamalara karşı güvenli tutuş sağlar. Toz, nem, gaz ve dış ortam etkilerine karşı yüksek yalıtım performansı sunması sayesinde uzun ömürlü, güvenilir bir kablo giriş çözümü sağlar.\n\nPetrokimya tesisleri, LNG–CNG sahaları, rafineriler, solvent dolum üniteleri, boya tesisleri ve tüm Exproof motor / sensör / saha ekipmanlarında güvenle kullanılabilir. Zone 1–2 ve Zone 21–22 bölgelerine uygundur.",
    applications: ["Petrokimya tesisleri", "LNG–CNG sahaları", "Rafineriler", "Solvent dolum üniteleri", "Boya tesisleri", "Exproof motor / sensör / saha ekipmanları"],
    specs: [
      { label: "Hammadde", value: "Pirinç – Nikel Kaplama (MS58) · Paslanmaz Çelik AISI 304 (EN 1.4301)" },
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Sızdırmazlık", value: "IP 68" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Koruma Kodu", value: "I M2 Ex db eb I Mb · II 2G Ex db eb IIC Gb · II 2D Ex ta IIIC Da" },
      { label: "Sertifika", value: "AtextIEP 20 ATEX 0804X" },
      { label: "Direktif", value: "2014/34/EU" },
    ],
  },
  "a2-exproof-zirhsiz-pirinc-kablo-rakor": {
    description:
      "CW Exproof Zırhlı Pirinç Kablo Rakoru, patlayıcı gaz, buhar veya toz içeren ATEX/Ex sınıfındaki tehlikeli bölgelerde zırhlı kabloların güvenli şekilde ekipmanlara bağlanması için geliştirilmiş ağır hizmet tipi bir bağlantı ekipmanıdır. Zırhlı kabloların hem mekanik hem elektriksel sürekliliğini sağlamak üzere özel kavrama yapısıyla üretilir.\n\nPirinç gövde yapısı yüksek mekanik dayanım, mükemmel korozyon direnci ve uzun ömürlü kullanım avantajı sunar. Exproof tasarım yapısı sayesinde Zone 1–2 (gaz) ve Zone 21–22 (toz) bölgelerinde güvenli çalışmayı destekler. Ürün, ATEX markalama değerleri olan IEP 12 ATEX 107X – II 2GD Ex d IIC / Ex Td A21 standartlarını karşılar.\n\nZırhlı kablonun armor tabakasını güçlü şekilde kavrayan sıkma mekanizması, kablonun zırh yapısını ekipman kasasına ileterek güvenli topraklama ve mekanik bütünlük sağlar. Hem ağır iş makinelerinde hem rafineri, kimya ve petrol tesislerinde yüksek performansla çalışır.",
    applications: ["Petrol & gaz tesisleri", "kimya endüstrisi", "enerji istasyonları", "motor–pompa bağlantıları", "tehlikeli ortam otomasyon sistemleri", "marin ve tersane uygulamaları"],
    specs: [
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Pirinç" },
      { label: "Markalama", value: "IEP 12 ATEX 107X – II 2GD Ex d IIC / Ex Td A21" },
      { label: "Kullanım", value: "ATEX/Ex tehlikeli bölgelerde zırhlı kablo bağlantılarında kullanılır." },
    ],
  },
  "exproof-zirhsiz-pirinc-kablo-rakor-spiral-tutuculu": {
    description:
      "Exproof Zırhsız Pirinç Kablo Rakoru – Spiral Tutuculu, patlayıcı gaz, buhar ve toz içeren ortamlarda zırhsız kabloların güvenli şekilde ekipmanlara bağlanması için geliştirilmiş özel bir bağlantı elemanıdır. Alev sızdırmaz (Ex d) gövde yapısı ile hem elektriksel hem mekanik güvenlik sağlar.\n\nPirinç gövdesi yüksek mekanik dayanım, titreşim direnci ve uzun ömürlü kullanım sunarken, spiral kablo tutucu bölümü kablonun keskin açıyla bükülmesini, kırılmasını ve zarar görmesini engelleyen ek bir koruma sağlar. Bu yapı, hareketli ekipman bağlantıları ve kablo gerilme riskinin bulunduğu tüm tehlikeli bölgelerde güvenliği artırır.\n\nÜrün, ATEX işaretlemelerine uygun olarak üretilir ve IECEx gerekliliklerine uyum sağlar. Bu sayede petrol–gaz tesislerinden kimya proseslerine, boya–solvent ortamlarından tozlu endüstriyel alanlara kadar geniş bir kullanım yelpazesinde yüksek güvenli bağlantı çözümü sunar.",
    applications: ["Petrol–gaz tesisleri", "kimya sanayi", "rafineriler", "maden", "ağır sanayi", "solventli üretim ortamları", "exproof motor–pano bağlantıları"],
    specs: [
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Pirinç" },
      { label: "Markalama", value: "IEP 12 ATEX 107X – II 2GD Ex d IIC / Ex Td A21" },
    ],
  },
  "exproof-zirhsiz-pirinc-kablo-rakor": {
    description:
      "Exproof Zırhsız Pirinç Kablo Rakoru, patlayıcı gaz, buhar ve toz içeren tehlikeli ortamlarda zırhsız kabloların güvenli bağlantısını sağlamak için üretilmiş profesyonel bir kablo giriş elemanıdır. Alev sızdırmaz (Ex d) iç tasarımı, yüksek dayanımlı pirinç gövdesi ve ATEX işaretlemelerine uyumlu yapısı sayesinde hem elektriksel hem mekanik güvenlik sağlar.\n\nZırhsız kabloların dış kılıfını zarar vermeden sıkabilen iç yapısı, kablo giriş noktasında tam yüzeyli bir kavrama sağlayarak sızdırmazlık oluşturur. Bu özelliği, özellikle kimyasal proses tesisleri, petrol ve gaz endüstrileri, solvent–boya alanları, maden tesisleri ve Exproof aydınlatma sistemleri gibi yüksek riskli alanlarda maksimum güvenlik sağlar.\n\nAğır yük, titreşim, yüksek ısı farkı ve zorlu dış koşullara dayanıklı olan pirinç gövde, uzun süreli kullanım için tasarlanmıştır. Exproof sınıfındaki ekipmanlar için zorunlu olan mekanik bütünlük ve alev bariyeri gereksinimlerini eksiksiz karşılar.",
    applications: ["Petrol ve gaz tesisleri", "Rafineriler ve petrokimya kompleksleri", "Kimya ve boya üretim tesisleri", "Exproof motor ve saha cihazı bağlantıları", "Madenler ve ağır sanayi işletmeleri", "Aydınlatma armatürleri, junction box girişleri", "ATEX Zone 1 – Zone 2 bölgeleri"],
    specs: [
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Pirinç" },
      { label: "Markalama", value: "IEP 12 ATEX 107X · II 2GD Ex d IIC – Ex Td A21" },
    ],
  },
  "e1w-exproof-zirhli-pirinc-kablo-rakor": {
    description:
      "E1W Exproof Zırhlı Pirinç Kablo Rakoru, patlayıcı gaz ve buharların bulunduğu tehlikeli endüstriyel ortamlarda zırhlı kabloların güvenli şekilde sonlandırılması için tasarlanmış profesyonel bir bağlantı elemanıdır. Alev sızdırmaz (flameproof) gövde yapısı, oluşabilecek iç ark veya kıvılcımların dış ortama ulaşmasını engeller ve ATEX gerekliliklerine uygun güvenli bir tesisat sağlar.\n\nPirinç gövdesi sayesinde yüksek darbe dayanımı, uzun ömürlü mekanik stabilite ve kimyasal direnci bir arada sunar. Özel zırh kavrama mekanizması, kablo zırhını tam yüzey temaslı olarak yakalar ve pano veya ekipman kasası ile sağlam bir elektriksel ve mekanik bağlantı oluşturur. Bu yapı hem güvenli topraklama hem de mekanik yüklerin doğru şekilde absorbe edilmesini sağlar.\n\nE1W Exproof rakor, petrol ve gaz tesisleri, rafineriler, kimya fabrikaları, tank çiftlikleri, ağır sanayi hatları, denizcilik uygulamaları ve ATEX Zone 1 – Zone 2 ortamları gibi yüksek riskli alanlarda kullanım için ideal ve zorunlu bir güvenlik elemanıdır.",
    applications: ["Petrol ve gaz tesisleri", "Rafineriler", "Kimya fabrikaları", "Tank çiftlikleri", "Ağır sanayi hatları", "Denizcilik uygulamaları", "ATEX Zone 1 – Zone 2 ortamları"],
    specs: [
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Pirinç" },
      { label: "Markalama", value: "IEP 12 ATEX 107X · II 2GD Ex d IIC Ex Td A21" },
    ],
  },
  "cwy-exproof-zirhli-pirinc-kablo-rakor": {
    description:
      "CWY Exproof Zırhlı Pirinç Kablo Rakoru, patlayıcı gaz, buhar ve iletken tozların bulunduğu tehlikeli endüstriyel ortamlarda zırhlı kabloların güvenli şekilde sonlandırılması için tasarlanmış gelişmiş bir bağlantı elemanıdır. Alev sızdırmaz (flameproof) gövde yapısı, kablo girişinde oluşabilecek iç ark veya kıvılcımların dış ortama taşmasını engeller ve ATEX ile IECEx gerekliliklerine uygun bir güvenlik standardı sağlar.\n\nMS-58 pirinçten üretilmiş sağlam gövdesi, darbe dayanımı, uzun ömürlü mekanik stabilite ve kimyasal direnç açısından yüksek performans sunar. Modelin özel zırh kavrama mekanizması, kablo zırhını tam yüzey temaslı olarak kavrar ve pano, motor gövdesi veya saha ekipmanı ile güçlü bir elektriksel ve mekanik bağ oluşturur. Bu yapı hem güvenli topraklama sağlar hem de kablonun taşıdığı mekanik yükleri doğru biçimde absorbe eder.\n\nCWY Exproof rakor, petrol ve gaz tesisleri, rafineriler, kimya proses hatları, maden ocakları, LPG–CNG istasyonları, tank sahaları, ağır sanayi imalat alanları ve ATEX Zone 1 – Zone 2 bölgelerinde kullanılmak üzere geliştirilmiş kritik bir güvenlik bileşenidir. Zırhlı kabloların kullanıldığı tüm riskli ortamlarda güvenli, uzun ömürlü ve sızdırmaz bir kablo geçiş çözümü sunar.",
    applications: ["Petrol ve gaz tesisleri", "Rafineriler", "Kimya proses hatları", "Maden ocakları", "LPG–CNG istasyonları", "Tank sahaları", "ATEX Zone 1 – Zone 2 bölgeleri"],
    specs: [
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Pirinç" },
      { label: "Markalama", value: "IEP 12 ATEX 107X · II 2GD Ex d IIC Ex Td A21" },
    ],
  },
  "cw-exproof-zirhli-pirinc-kablo-rakor": {
    description:
      "CW Exproof Zırhlı Pirinç Kablo Rakoru, patlayıcı gaz, buhar ve iletken tozların bulunduğu tehlikeli endüstriyel ortamlarda zırhlı kabloların güvenli şekilde sonlandırılması için tasarlanmış profesyonel bir bağlantı elemanıdır. Exproof yapısı, iç ark veya kıvılcımların dış ortama iletilmesini engelleyerek Zone 1, Zone 2, Zone 21 ve Zone 22 bölgelerinde güvenli kullanım sağlar.\n\nPirinç gövde yapısı, ağır endüstriyel şartlarda yüksek mekanik dayanım, termal stabilite ve korozyon direnci sunar. Zırhlı kablolar için geliştirilmiş özel sıkma mekanizması, kablo zırhını güçlü şekilde kavrayarak pano, motor gövdesi veya saha ekipmanı ile sağlam bir elektriksel ve mekanik bağlantı oluşturur. Bu yapı, işletme güvenliğini artırırken kablonun taşıdığı mekanik yüklerin doğru biçimde aktarılmasına katkı sağlar.\n\nCW modelinin sunduğu tasarım, toz, nem, yağ, kimyasal buhar ve dış ortam koşullarından kaynaklanan risklere karşı kablo giriş noktalarında üstün koruma sağlar. Zırhlı kablo kullanılan tüm ATEX/Ex sınıfı ortamlarda yüksek performans, uzun ömür ve güvenilirlik sunar.\n\nPetrol ve gaz tesisleri, kimyasal proses alanları, rafineriler, tank çiftlikleri, maden ortamları, enerji dağıtım sistemleri ve marin uygulamalar gibi ağır hizmet koşullarında tercih edilen CW Exproof rakor, zırhlı kablo montajının güvenli ve standartlara uygun şekilde tamamlanmasını sağlar.",
    applications: ["Petrol ve gaz tesisleri", "Kimyasal proses alanları", "Rafineriler", "Tank çiftlikleri", "Maden ortamları", "Enerji dağıtım sistemleri", "Marin uygulamalar"],
    specs: [
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Pirinç" },
    ],
  },
  "exproof-kortapa-pirinc-nikel": {
    description:
      "Exproof Körtapa, patlayıcı gaz, buhar ve toz içeren tehlikeli ortamlarda kullanılmayan kablo girişlerini güvenli şekilde kapatmak için tasarlanmış, exproof sınıfında yüksek dayanımlı bir körleme elemanıdır. Gövdesi MS-58 kalite pirinçten üretilmiş olup nikel kaplama yüzeyi sayesinde zorlu endüstriyel koşullara karşı üstün korozyon dayanımı sunar.\n\nATEX işaretlemeleri ile uyumlu bu körtapa, exproof muhafazalarda sızdırmazlığın korunmasına, kıvılcım veya ark kaynaklı ateşleme riskinin önlenmesine ve ekipmanın alev sızdırmaz bütünlüğünün devamına katkı sağlar. Pirinç metal gövde yüksek darbe direnci, termal stabilite ve uzun ömür sunarak tüm tehlikeli saha uygulamalarında güvenilir kapatma çözümü oluşturur.",
    applications: ["Petrol – gaz tesisleri", "Kimya ve petrokimya fabrikaları", "Rafineriler ve akaryakıt alanları", "Toz patlaması riskli endüstriyel tesisler", "Exproof elektrik panoları ve ekipman kutuları", "Boya, solvent, reçine üretim alanları"],
    specs: [
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Pirinç" },
      { label: "Markalama", value: "IEP 12 ATEX 107X · II 2GD Ex d IIC Ex Td A21" },
    ],
  },
  "exproof-pirinc-nikel-reduksiyon-adaptor": {
    description:
      "Exproof Pirinç Nikel Redüksiyon ve Adaptör, patlayıcı gaz, buhar ve toz bulunan tehlikeli ortamlarda diş geçişlerini güvenli şekilde dönüştürmek için kullanılan exproof sınıfında profesyonel bir bağlantı elemanıdır. Pirinç gövde yapısı ve nikel kaplama yüzeyi sayesinde yüksek mekanik dayanım, uzun ömür ve kimyasal direnci bir arada sunar.\n\nBu redüksiyon ve adaptörler; kablo rakorları, ekipman girişleri ve saha bağlantılarında farklı diş çaplarının veya diş normlarının birbiriyle uyumlu hale getirilmesini sağlar. ATEX ve IECEx gerekliliklerine uygun olarak üretilen ürün, tehlikeli bölgelerde güvenli montaj imkânı sunar ve ekipmanın exproof bütünlüğünü destekler.\n\nExproof sistemlerde ekipman girişleri ile rakorlar arasında doğru uyumluluğu sağlayarak hem mekanik hem elektriksel sürekliliğin korunmasına katkıda bulunur.",
    applications: ["Petrokimya tesisleri", "Rafineriler, LNG hatları", "Kimya ve boya üretim tesisleri", "Tehlikeli bölge saha kutuları", "Exproof motorlar, sensör kutuları, armatürler", "Kablo rakoru ve ekipman giriş uyumsuzluklarını gidermek"],
    specs: [
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Pirinç" },
      { label: "Markalama", value: "IEP 12 ATEX 107X · II 2GD Ex d IIC Ex Td A21" },
    ],
  },
  "exproof-polyamid-kablo-rakor": {
    description:
      "Exproof Polyamid Kablo Rakoru, patlayıcı gaz ve toz bulunan Ex ortamlarında kablo girişlerinin güvenli bir şekilde sabitlenmesi, sızdırmaz hale getirilmesi ve mekanik olarak korunması amacıyla tasarlanmış profesyonel bir kablo rakorudur. Polyamid PA6 malzemeden üretilen bu rakor, kimyasal dayanım, hafiflik, esneklik ve korozyon direnci gibi avantajları bir arada sunar. Ex-proof yapısı sayesinde cihaz ve pano bağlantılarında alev geçişini engeller, güvenli bir bağlantı bölgesi oluşturur.\n\nZone 1 – Zone 2 gaz ortamları ile Zone 21 – Zone 22 toz ortamlarında güvenli kablo geçişi sağlar. Ex d ve Ex e koruma konseptleriyle uyumlu yapısı, zorlu endüstriyel ortamlarda etkin performans göstermesini sağlar. Dış ortam, iç ortam, kimyasal tesis ve ağır sanayi gibi birçok alanda yüksek güvenlikli bir bağlantı elemanı olarak tercih edilir.",
    applications: ["Exproof elektrik panoları", "Saha kutuları ve junction boxlar", "Sensör ve motor bağlantı girişleri", "Kimya tesisleri", "Petrol ve doğalgaz endüstrisi", "Boya, tiner ve solvent üretim alanları", "Rafineriler, LNG tesisleri", "Ağır sanayi ve proses hatları"],
    specs: [
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "PA6 Polyamid" },
      { label: "Markalama", value: "IMQ 13 ATEX 010X · IECEx IMQ 13.0003X" },
    ],
  },
  "exproof-polyamid-kortapa": {
    description:
      "Exproof Polyamid Körtapa, patlayıcı gaz ve toz bulunan Exproof Zone alanlarında kullanılmayan kablo girişlerini güvenli şekilde kapatmak için tasarlanmış profesyonel bir körleme elemanıdır. Alev sızdırmaz (flameproof) tasarımı sayesinde Ex d ve Ex e tip koruma sınıflarıyla uyumludur ve tehlikeli bölgelerde kullanılan muhafazaların gaz geçirmez bütünlüğünü korur.\n\nPA6 Polyamid malzemeden üretilen gövde, hafifliği, kimyasal dayanımı, paslanmaz yapısı ve titreşim karşısındaki stabil performansı sayesinde zorlu endüstriyel ortamlarda uzun ömürlü kullanım sunar. Petro-kimya tesisleri, rafineriler, LPG–CNG sistemleri, proses panoları ve saha kutularında kullanılmayan tüm girişlerin güvenli şekilde kapatılması için ideal bir çözümdür.",
    applications: ["Exproof elektrik ekipmanları", "Saha kutuları & junction boxlar", "LPG–CNG sistemleri", "Rafineri, petro-kimya ve solvent tesisleri", "Tank çiftlikleri", "Proses ekipmanları", "Pano giriş körlemeleri"],
    specs: [
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "PA6 Polyamid" },
      { label: "Markalama", value: "IMQ 13 ATEX 010X · IECEx IMQ 13.0003X" },
      { label: "Renk", value: "Siyah" },
    ],
  },
  "agir-hizmet-spiral-boru-pirinc-kablo-rakor": {
    description:
      "Ağır Hizmet Kablo Tutuculu Spiral Boru Pirinç Kablo Rakoru, spiral koruma boruları ile kullanılan kabloların darbe, titreşim, mekanik yük ve dış ortam etkilerine karşı güvenli şekilde korunması için tasarlanmış profesyonel bir ağır hizmet bağlantı elemanıdır.\n\nPirinç MS-58 gövdesi yüksek darbe dayanımı, deformasyon direnci ve uzun ömür sunarken; spiral boru tutucu mekanizması, spiral koruma borusunun rakora tam kilitlenmesini ve kablonun birlikte sabitlenmesini sağlar. Bu yapısı sayesinde borunun çıkmasını, gevşemesini veya hareket etmesini engeller ve kablo hattının bütünlüğünü korur.\n\nAğır hizmet tipi sıkma mekanizması kabloyu güçlü bir şekilde kavrar, böylece makine hatları, CNC eksenleri, hareketli kablo taşıyıcılar, saha uygulamaları ve dış ortam montajlarında maksimum stabilite sağlar. Kimyasallar, yağlar, solventler ve zorlu çevresel koşullara karşı dirençli yapısı ile endüstriyel ortamlarda uzun süreli kullanım için idealdir.\n\nOtomasyon sistemleri, enerji dağıtım hatları, proses makineleri, dış saha ekipmanları, mekanik yük altında çalışan endüstriyel tesisler ve spiral boru kullanılan tüm kablo koruma sistemlerinde güvenle tercih edilir.",
    applications: ["Otomasyon sistemleri", "Enerji dağıtım hatları", "Proses makineleri", "Dış saha ekipmanları", "Mekanik yük altında çalışan endüstriyel tesisler", "Spiral boru kullanılan kablo koruma sistemleri"],
    specs: [
      { label: "Hammadde", value: "Pirinç – Nikel Kaplama (MS58) · Çelik Çinko Kaplama Ferrule" },
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Sızdırmazlık", value: "IP 65" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Kullanım", value: "Metal makineler ve muhafazalar için çelik spiral hortumlarda kullanılır. Zorlu ortamlardaki endüstriyel uygulamalarda tercih edilir." },
    ],
  },
  "bwl-bwlx-zirhli-pirinc-kablo-rakor": {
    description:
      "BWL & BWLX Zırhlı Pirinç Kablo Rakoru, zırhlı (armoured) kabloların güvenli şekilde sabitlenmesi ve kablo zırhının pano veya ekipman kasasıyla doğru şekilde temas etmesi için tasarlanmış profesyonel bir bağlantı elemanıdır. Pirinç gövde yapısı ve yüksek dayanımlı sıkma mekanizması sayesinde zırhlı kabloların hem mekanik bütünlüğünü hem de elektriksel sürekliliğini korur.\n\nAğır endüstriyel tesisler, petrokimya alanları, enerji dağıtım sistemleri, açık saha kablolamaları ve yüksek titreşimli ortamlar gibi zorlu koşullarda uzun ömürlü ve güvenilir performans sağlar.",
    applications: ["Petrokimya ve proses tesisleri", "Rafineriler ve tank çiftlikleri", "Endüstriyel otomasyon ve makine üretimi", "Enerji dağıtım ve dış ortam kablo sistemleri", "Liman, marina ve denizcilik uygulamaları", "Yüksek darbe ve titreşim riski bulunan üretim hatları"],
    specs: [
      { label: "Diş Normları", value: "PG DIN 46320 · Metrik EN 60423 · NPT ANSI B1.20.1 · GAS ISO 228" },
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "MS-58 Pirinç & Nikel & Paslanmaz" },
      { label: "Renk", value: "Standart" },
    ],
  },
  "topraklama-ekipmani": {
    description:
      "Topraklama Ekipmanı, elektrik panoları, saha kutuları, otomasyon kabinleri, enerji sistemleri ve makine şasilerinde güvenli toprak sürekliliğini sağlamak için kullanılan profesyonel bağlantı elemanları grubudur. Metal yüzeylerde oluşabilecek statik elektrik birikimini engeller, kaçak akımları güvenli şekilde toprağa iletir ve hem ekipman hem kullanıcı güvenliğini üst seviyeye çıkarır.\n\nEndüstriyel sistemlerde gerekli güvenlik standartlarının sağlanmasında kritik bir role sahiptir. Topraklama ekipmanları; pano içi bağlantılardan saha uygulamalarına kadar geniş bir kullanım alanı sunar ve elektriksel güvenliğin sürdürülebilir şekilde korunmasını sağlar.",
    applications: ["Elektrik panoları", "Otomasyon ve makine kabinleri", "Saha kutuları ve dağıtım panoları", "Petrol, kimya ve proses tesisleri", "Fabrika üretim hatları", "Enerji ve aydınlatma altyapıları", "Hareketli makine parçaları arası toprak geçişi"],
    specs: [],
  },
  "epdm-rakor-kilifi": {
    description:
      "EPDM Rakor Kılıfı, kablo rakorlarının dış yüzeyine uygulanarak ek yalıtım, darbe dayanımı, çevresel koruma ve sızdırmazlık desteği sağlayan elastomer kaplama çözümüdür. EPDM (Etilen Propilen Dien Monomer) malzemeden üretilen bu koruyucu kılıf, UV ışınlarına, ozona, neme, yağlara ve kimyasal etkilere karşı yüksek dayanımı ile bilinir.\n\nElektrik panoları, dış ortam bağlantı kutuları, aydınlatma sistemleri, proses tesisatları ve exproof ekipmanlarda rakorun ömrünü uzatmak, korozyonu azaltmak ve izolasyon seviyesini artırmak için tercih edilir. Esnek yapısı sayesinde her rakor tipine sıkı bir şekilde oturarak profesyonel bir koruma katmanı oluşturur.\n\nEPDM kılıf, hem standart kablo rakorlarına hem de exproof rakor tiplerine uygulanabilir, rakorun metal yüzeyini izole ederek çevresel koşullara karşı ek savunma sağlar.",
    applications: ["Elektrik panoları", "Exproof saha ekipmanları", "Dış ortam aydınlatma bağlantıları", "Makine ve proses tesisleri", "Enerji & telekom saha bağlantıları", "Denizcilik ve yüksek nemli bölgeler"],
    specs: [
      { label: "Isıya Dayanımı", value: "-40°C / +80°C" },
      { label: "Hammadde", value: "EPDM · PVC" },
      { label: "Ürün Tipi", value: "EPDM Rakor Kılıfı" },
    ],
  },
};

/**
 * Exproof Elektrik Malzemeleri — kaynak: adanex.com.tr (birebir).
 * Otomatik üretildi (_gen.cjs); elle düzenlemeyin.
 */
import type { ProductTable } from "./product-tables";

export type ExproofEntry = {
  name: string;
  zone: "0" | "1" | "2" | "genel";
  image: string;
  summary: string;
  description: string;
  applications: string[];
  specs: { label: string; value: string }[];
  tables: ProductTable[];
};

export const exproofOrder: string[] = ["exit-yonlendirme-armaturu-zone-2","exproof-led-projektor-zone-2","exproof-etanj-polikarbon-armatur-zone-2","exproof-zone-1-led-lineer-armatur-slim-kasa","exproof-floresan-armatur-zone-1","exproof-led-dizgili-lineer-armatur-zone-1","exproof-kafesli-glob-armatur-zone-1","exproof-kafesli-seyyar-el-baladozu-zone-1","exproof-led-projektor-zone-1","exproof-led-projektor-ex-d-zone-1-21","exproof-exit-armatur-zone-1","exproof-evo-tank-aydinlatma-armaturu","exproof-terminal-kutulari-panolar","exproof-kumanda-kutulari","exproof-vinc-kumanda-kutulari","exproof-aluminyum-buat-kutusu","exproof-buat-kutusu","exproof-buat-kutusu-ii","exproof-kombinasyon-fis-priz-kutusu","exproof-tekli-fis-priz","exproof-elektrik-anahtari","exproof-acil-stop-butonu","exproof-camli-yangin-butonu-cekic-ile-zone-1","exproof-limit-switch","exproof-yatay-dusey-durdurucu","exproof-flasorlu-siren","exproof-siren-korna","exproof-kamera-muhafazasi","exproof-gaz-dedektoru","exproof-topraklama-cihazi-ve-pensesi","exproof-topraklama-cihazi-ve-pensesi-yeni-nesil","exproof-kablo-koruma-spiralleri","exproof-flex-boru","exproof-elektrik-motoru"];

export const exproofData: Record<string, ExproofEntry> = {
 "exit-yonlendirme-armaturu-zone-2": {
  "name": "EXIT Yönlendirme Armatürü Zone-2",
  "zone": "2",
  "image": "/products/exproof/exit-yonlendirme-armaturu-zone-2.png",
  "summary": "EXIT Yönlendirme Armatürü Zone-2, patlayıcı gaz ve toz ortamlarında acil çıkış yönlendirmesi ve güvenli tahliye için tasarlanmış ATEX sertifikalı Ex-proof yönlendirme armatürüdür.",
  "description": "EXIT Yönlendirme Armatürü Zone-2, patlayıcı gaz ve toz ortamlarında acil çıkış yönlendirmesi ve güvenli tahliye için tasarlanmış ATEX sertifikalı Ex-proof yönlendirme armatürüdür. Zone 2, Zone 21 ve Zone 22 alanlarında kullanılabilen ürün, elektrik kesintisi veya acil durumlarda personelin güvenli şekilde yönlendirilmesine yardımcı olur.\n\nYüksek görünürlüğe sahip LED aydınlatma teknolojisi sayesinde uzun mesafelerden rahatlıkla fark edilir. Farklı yönlendirme seçenekleri (sağ, sol, aşağı yön, EXIT ve ÇIKIŞ ibareleri) sayesinde tesis ihtiyaçlarına uygun çözümler sunar. UV dayanımlı polikarbon gövde yapısı ve IP65 koruma sınıfı ile hem iç hem de dış ortamlarda güvenle kullanılabilir.\n\nPetrokimya tesisleri, LNG-LPG sahaları, boya üretim tesisleri, kimya fabrikaları, depolama alanları, enerji santralleri ve endüstriyel üretim alanlarında acil çıkış yönlendirmesi amacıyla tercih edilmektedir.\n\nEXIT Yönlendirme Armatürü, ATEX 2014/34/EU direktifine uygun olarak üretilmiştir ve Zone 2, Zone 21 ve Zone 22 alanlarında kullanım için tasarlanmıştır.\n\nÜrün, II 3G nA IIC T4 Gc ve II 3D tc IIIC T85°C Dc IP65 işaretlemelerine sahiptir. Bu yapı sayesinde patlayıcı gaz ve toz ortamlarında güvenli şekilde çalışabilir.\n\nPolikarbon gövde yapısı UV ışınlarına, kimyasallara ve dış ortam koşullarına karşı yüksek dayanım sağlar. IP65 koruma sınıfı sayesinde toz ve su girişine karşı etkin koruma sunar. LED teknolojisi yaklaşık 150 lm/W ışık verimliliği sağlayarak düşük enerji tüketimiyle yüksek görünürlük oluşturur.\n\n4000K, 5000K ve 6500K renk sıcaklığı seçenekleri bulunur. CRI ≥80 değeri sayesinde yönlendirme işaretleri net ve kolay algılanabilir şekilde görünür. Opsiyonel acil durum kiti ile enerji kesintilerinde 1 ila 3 saat arasında çalışmaya devam edebilir.",
  "applications": [],
  "specs": [
   {
    "label": "Ürün Kodu",
    "value": "ADA.SEDEX.E15"
   },
   {
    "label": "Sertifikasyon",
    "value": "Zone-2 / Zone-21 / Zone-22, ATEX 2014/34/EU"
   },
   {
    "label": "Markalama",
    "value": "II 3G nA IIC T4 Gc"
   },
   {
    "label": "Markalama",
    "value": "II 3D tc IIIC T85°C Dc IP65"
   },
   {
    "label": "Gövde",
    "value": "Polikarbon, UV ve kimyasal dayanımlı"
   },
   {
    "label": "Koruma Sınıfı",
    "value": "IP65"
   },
   {
    "label": "Çalışma Voltajı",
    "value": "220 / 230 VAC"
   },
   {
    "label": "Frekans",
    "value": "50 Hz"
   },
   {
    "label": "Işık Verimliliği",
    "value": "~150 lm/W"
   },
   {
    "label": "Renk Sıcaklığı",
    "value": "4000K / 5000K / 6500K"
   },
   {
    "label": "CRI",
    "value": "≥80"
   },
   {
    "label": "Acil Durum Kiti",
    "value": "Opsiyonel (1 Saat – 3 Saat)"
   }
  ],
  "tables": [
   {
    "columns": [
     "Model Kodu",
     "Güç",
     "Uzunluk",
     "Tip",
     "Işık Akısı",
     "Kullanım Alanı"
    ],
    "rows": [
     [
      "ADA.SEDEX.E15",
      "15 W",
      "60 cm",
      "EXIT Yönlendirme Armatürü",
      "~2.250 lm",
      "Zone-2 / Zone-21 / Zone-22"
     ]
    ]
   }
  ]
 },
 "exproof-led-projektor-zone-2": {
  "name": "Exproof Led Projektör Zone-2",
  "zone": "2",
  "image": "/products/exproof/exproof-led-projektor-zone-2.png",
  "summary": "Exproof LED Projektör, patlayıcı gaz ve toz ortamlarında yüksek verimli ve güvenli aydınlatma sağlamak için geliştirilmiş endüstriyel Ex-proof aydınlatma çözümüdür.",
  "description": "Exproof LED Projektör, patlayıcı gaz ve toz ortamlarında yüksek verimli ve güvenli aydınlatma sağlamak için geliştirilmiş endüstriyel Ex-proof aydınlatma çözümüdür. Zone 2, Zone 21 ve Zone 22 alanlarında kullanılabilen bu projektör serisi; petrokimya tesisleri, rafineriler, LPG-LNG sahaları, boya tesisleri, kimya fabrikaları, madenler ve ağır sanayi uygulamalarında üstün performans sunar.\n\nYüksek verimli Samsung LED chip teknolojisi sayesinde düşük enerji tüketimiyle maksimum ışık çıkışı sağlar. Alüminyum enjeksiyon gövde yapısı, ısı dağılımını optimize ederek LED ömrünü uzatır ve zorlu çalışma koşullarında güvenilir kullanım sunar.\n\nIP66 koruma sınıfı sayesinde toz, nem ve güçlü su jetlerine karşı dayanıklıdır. IK08 darbe dayanımı ile mekanik etkilere karşı yüksek koruma sağlar. Uzun ömürlü sürücü yapısı ve düşük bakım maliyeti sayesinde endüstriyel tesislerde sürdürülebilir aydınlatma çözümü oluşturur.\n\nAyarlanabilir montaj ayağı sayesinde farklı açılarda montaj yapılabilir. Ex-proof bağlantı yapısı ve pirinç-nikel Ex rakor sistemi ile güvenli kablo bağlantısı sağlar.\n\nExproof LED Projektör serisi, II 3G Ex ec IIC T4 Gc ve II 3D Ex tc IIIC T135°C Dc işaretlemelerine sahiptir. Bu yapı, cihazın patlayıcı gaz ve toz ortamlarında güvenli şekilde kullanılmasını sağlar. Zone 2-21-22 alanlarına uygun olarak tasarlanmıştır.\n\nProjektör gövdesi yüksek dayanımlı alüminyum enjeksiyon teknolojisi ile üretilmiştir. Bu yapı hem hafiflik sağlar hem de LED kaynaklı ısının hızlı şekilde dağıtılmasına yardımcı olur. IK08 darbe dayanımı sayesinde titreşimli ve ağır çalışma ortamlarında güvenli kullanım sunar.\n\nSamsung LED chip kullanılan sistemde ışık verimliliği 150 lm/W seviyesine ulaşır. 30W ile 250W arasındaki farklı güç seçenekleri sayesinde küçük alanlardan geniş saha aydınlatmalarına kadar farklı uygulamalarda kullanılabilir.\n\n100-277 VAC çalışma gerilimi ve 50/60 Hz frekans desteği sayesinde farklı enerji altyapılarına uyumludur. Güç faktörü değerinin >0,95 olması enerji verimliliğini artırır.\n\nProjektör serisi:\n\n- 4000K\n\n- 5000K\n\n- 6500K\n\nrenk sıcaklığı seçenekleriyle üretilmektedir. Uzun ömürlü LED sürücü sistemi sayesinde 100.000 saatten fazla kullanım ömrü sunar.",
  "applications": [],
  "specs": [
   {
    "label": "Markalama",
    "value": "II 3G Ex ec IIC T4 Gc"
   },
   {
    "label": "Markalama",
    "value": "II 3D Ex tc IIIC T135°C Dc"
   },
   {
    "label": "Kullanım Sahası",
    "value": "Zone 2-21-22"
   },
   {
    "label": "LED Teknolojisi",
    "value": "Samsung LED Chip"
   },
   {
    "label": "Koruma Sınıfı",
    "value": "IP66"
   },
   {
    "label": "Darbe Dayanımı",
    "value": "IK08"
   },
   {
    "label": "Çalışma Sıcaklığı",
    "value": "-40°C / +60°C"
   },
   {
    "label": "Ömür",
    "value": ">100.000 Saat"
   },
   {
    "label": "Gövde Malzemesi",
    "value": "Alüminyum"
   },
   {
    "label": "Diğer",
    "value": "1 metre kablo, pirinç-nikel Ex rakor, kör tapa ve bağlantı aparatları dahildir."
   }
  ],
  "tables": [
   {
    "columns": [
     "Model",
     "Güç (W)",
     "Işık Akısı (lm)",
     "Işık Verimliliği",
     "Renk Sıcaklığı",
     "CRI",
     "Gerilim",
     "Frekans",
     "Güç Faktörü"
    ],
    "rows": [
     [
      "ADA.PRJZ.50W",
      "50 W",
      "7.500 lm",
      "150 lm/W",
      "4000K 5000K 6500K",
      "≥80",
      "100-277 VAC",
      "50/60 Hz",
      ">0,95"
     ],
     [
      "ADA.PRJZ.70W",
      "70 W",
      "10.500 lm",
      "150 lm/W"
     ],
     [
      "ADA.PRJZ.100W",
      "100 W",
      "15.000 lm",
      "150 lm/W"
     ],
     [
      "ADA.PRJZ.130W",
      "130 W",
      "19.500 lm",
      "150 lm/W"
     ],
     [
      "ADA.PRJZ.150W",
      "150 W",
      "22.500 lm",
      "150 lm/W"
     ],
     [
      "ADA.PRJZ.180W",
      "180 W",
      "27.000 lm",
      "150 lm/W"
     ],
     [
      "ADA.PRJZ.250W",
      "250 W",
      "37.500 lm",
      "150 lm/W"
     ]
    ]
   }
  ]
 },
 "exproof-etanj-polikarbon-armatur-zone-2": {
  "name": "Exproof Etanj Polikarbon Armatür Zone-2",
  "zone": "2",
  "image": "/products/exproof/exproof-etanj-polikarbon-armatur-zone-2.png",
  "summary": "Exproof Etanj Polikarbon Armatür Zone-2, patlayıcı gaz ve toz ortamlarında güvenli aydınlatma sağlamak amacıyla geliştirilmiş yüksek verimli endüstriyel aydınlatma çözümüdür.",
  "description": "Exproof Etanj Polikarbon Armatür Zone-2, patlayıcı gaz ve toz ortamlarında güvenli aydınlatma sağlamak amacıyla geliştirilmiş yüksek verimli endüstriyel aydınlatma çözümüdür. Zone 2, Zone 21 ve Zone 22 alanlarında kullanılabilen bu armatür serisi; petrokimya tesisleri, kimya fabrikaları, depolama alanları, boya tesisleri, gıda üretim tesisleri ve genel endüstriyel uygulamalar için güvenli ve uzun ömürlü aydınlatma sunar.\n\nUV ışınlarına, kimyasallara ve dış ortam koşullarına dayanıklı polikarbon gövdesi sayesinde zorlu çalışma şartlarında yüksek performans sağlar. IP65 koruma sınıfı ile toz ve su girişine karşı etkin koruma sunarken, LED teknolojisi sayesinde düşük enerji tüketimiyle yüksek ışık verimliliği elde edilir.\n\nFarklı güç ve uzunluk seçenekleri sayesinde hem dar alanlarda hem de geniş endüstriyel sahalarda kullanılabilir. Acil durum kitli modeller sayesinde enerji kesintilerinde de güvenli aydınlatma sağlanabilir.\n\nExproof Etanj Polikarbon Armatür serisi, ATEX 2014/34/EU direktifine uygun olarak üretilmiştir. Ürün, II 3G nA IIC T4 Gc ve II 3D tc IIIC T85°C Dc işaretlemelerine sahiptir ve Zone 2, Zone 21 ve Zone 22 alanlarında güvenli kullanım sunar.\n\nPolikarbon gövde yapısı UV ışınlarına, neme ve birçok kimyasala karşı dayanıklıdır. Hafif yapısı sayesinde montaj kolaylığı sağlarken, uzun yıllar boyunca bakım gereksinimini minimum seviyede tutar.\n\nLED ışık kaynağı yaklaşık 150 lm/W verimlilik sunar. 4000K, 5000K ve 6500K renk sıcaklığı seçenekleri sayesinde farklı çalışma ortamlarına uyum sağlar. CRI ≥80 değeri ile renklerin doğal algılanmasına yardımcı olur.\n\n220/230 VAC çalışma gerilimi ve 50 Hz frekans desteği sayesinde standart endüstriyel enerji altyapılarıyla uyumludur. Opsiyonel acil durum kiti sayesinde elektrik kesintilerinde 1 ila 3 saat arasında aydınlatma sağlayabilir.",
  "applications": [],
  "specs": [
   {
    "label": "Sertifikasyon",
    "value": "Zone-2 / Zone-21 / Zone-22, ATEX 2014/34/EU"
   },
   {
    "label": "Markalama",
    "value": "II 3G nA IIC T4 Gc"
   },
   {
    "label": "Markalama",
    "value": "II 3D tc IIIC T85°C Dc IP65"
   },
   {
    "label": "Gövde",
    "value": "Polikarbon, UV ve kimyasal dayanımlı"
   },
   {
    "label": "Koruma Sınıfı",
    "value": "IP65"
   },
   {
    "label": "Çalışma Voltajı",
    "value": "220 / 230 VAC"
   },
   {
    "label": "Frekans",
    "value": "50 Hz"
   },
   {
    "label": "Işık Verimliliği",
    "value": "~150 lm/W"
   },
   {
    "label": "Renk Sıcaklığı",
    "value": "4000K / 5000K / 6500K"
   },
   {
    "label": "CRI",
    "value": "≥80"
   },
   {
    "label": "Acil Durum Kiti",
    "value": "Opsiyonel (1 saat – 3 saat)"
   }
  ],
  "tables": [
   {
    "columns": [
     "Model Kodu",
     "Güç (W)",
     "Uzunluk",
     "Tip",
     "Işık Akısı (lm)",
     "Kullanım Alanı"
    ],
    "rows": [
     [
      "ADA.SEDEX.L20",
      "20 W",
      "60 cm",
      "LED Dizgili",
      "~3.000 lm",
      "Zone-2 / Zone-21 / Zone-22"
     ],
     [
      "ADA.SEDEX.L40",
      "40 W",
      "120 cm",
      "LED Dizgili",
      "~6.000 lm"
     ],
     [
      "ADA.SEDEX.L60",
      "60 W",
      "150 cm",
      "LED Dizgili",
      "~9.000 lm"
     ],
     [
      "ADA.SEDEX.F2X9",
      "2×9 W",
      "60 cm",
      "LED Floresanlı",
      "~2.500 lm"
     ],
     [
      "ADA.SEDEX.F2X18",
      "2×18 W",
      "120 cm",
      "LED Floresanlı",
      "~5.000 lm"
     ],
     [
      "ADA.SEDEX.F2X24",
      "2×24 W",
      "150 cm",
      "LED Floresanlı",
      "~6.500 lm"
     ],
     [
      "ADA.SEDEX.E15",
      "15 W",
      "60 cm",
      "EXIT Modeli",
      "~2.250 lm"
     ]
    ]
   }
  ]
 },
 "exproof-zone-1-led-lineer-armatur-slim-kasa": {
  "name": "Exproof Zone-1 Led Lineer Armatür Slim Kasa",
  "zone": "1",
  "image": "/products/exproof/exproof-zone-1-led-lineer-armatur-slim-kasa.png",
  "summary": "Exproof Zone-1 Led Lineer Armatür Slim Kasa, patlayıcı gaz, buhar ve yanıcı toz bulunan tehlikeli ortamlarda güvenli ve verimli aydınlatma sağlamak amacıyla geliştirilmiş explosion proof PGR serisi profesyonel bir lineer aydınlatma armatürüdür.",
  "description": "Exproof Zone-1 Led Lineer Armatür Slim Kasa, patlayıcı gaz, buhar ve yanıcı toz bulunan tehlikeli ortamlarda güvenli ve verimli aydınlatma sağlamak amacıyla geliştirilmiş explosion proof PGR serisi profesyonel bir lineer aydınlatma armatürüdür. ATEX Zone 1-21 ve Zone 2-22 sınıflandırmasına uygun yapısı sayesinde yüksek riskli endüstriyel alanlarda güvenle kullanılır.\n\nYüksek verimli Samsung LED teknolojisi ile donatılan armatür, 150 lm/W ışık verimliliği sunarak düşük enerji tüketimiyle maksimum aydınlatma performansı sağlar. 6500K renk sıcaklığı, çalışma alanlarında net görüş ve homojen ışık dağılımı oluşturur.\n\nÇelik gövde ve darbelere dayanıklı polikarbonat cam yapısı sayesinde uzun ömürlü kullanım sunan Exproof Led Lineer Armatür, elektrostatik toz boyalı yüzeyiyle korozyona ve dış etkilere karşı yüksek dayanım gösterir. Slim kasa tasarımı sayesinde dar alanlarda dahi kolay montaj imkânı sağlar.\n\nElektriksel Özellikler\n\n- Güç Seçenekleri: 10W / 20W / 40W\n\n- Işık Verimliliği: 150 Lümen / Watt\n\n- Renk Sıcaklığı: 6500 Kelvin\n\n- LED Tipi: Samsung LED\n\n- Çalışma Sıcaklığı: -20°C < Ta < +40°C\n\nExproof & Sertifikasyon\n\n- ATEX Zone 1 – Zone 2 (Gaz)\n\n- ATEX Zone 21 – Zone 22 (Toz)\n\n- Koruma Sınıfı: IP66\n\n- ATEX Kodları:II 2G Ex eb mb IIC T5 GbII 2D Ex tc IIIC T90°C Db\n\n- ATEX Sertifika No: IEP 21 ATEX 0964\n\nUygulanan Standartlar\n\n- EN 60079-0\n\n- EN 60079-7\n\n- EN 60079-18\n\n- EN 60079-31\n\nYapısal Özellikler\n\n- Çelik Gövde\n\n- Polikarbonat Cam\n\n- Elektrostatik Toz Boyalı Yüzey\n\n- Montaj ayakları gövde ile bütünleşik\n\n- 1 metre montajlı kablo\n\n- Maksimum Ağırlık: 3 kg\n\nMontaj & Kullanım\n\n- Kolay ve hızlı montaj\n\n- Titreşimli ortamlara uygun sağlam yapı\n\n- Bakım gerektirmeyen LED sistemi\n\n- 2 yıl garanti süresi",
  "applications": [],
  "specs": [
   {
    "label": "Ürün Serisi",
    "value": "Explosion Proof PGR Serisi"
   },
   {
    "label": "Ürün Tipi",
    "value": "Exproof Lineer LED Aydınlatma Armatürü"
   },
   {
    "label": "ATEX Bölgeleri",
    "value": "Zone 1 – Zone 21 / Zone 2 – Zone 22"
   },
   {
    "label": "Güç Seçenekleri",
    "value": "10W / 20W / 40W"
   },
   {
    "label": "Işık Akısı",
    "value": "150 Lümen / Watt"
   },
   {
    "label": "Renk Sıcaklığı",
    "value": "6500 Kelvin"
   },
   {
    "label": "LED Tipi",
    "value": "Samsung LED"
   },
   {
    "label": "Çalışma Sıcaklığı",
    "value": "-20°C < Ta < +40°C"
   },
   {
    "label": "Koruma Sınıfı",
    "value": "IP66"
   },
   {
    "label": "Garanti Süresi",
    "value": "2 Yıl"
   },
   {
    "label": "Ağırlık",
    "value": "Maksimum 3 kg"
   },
   {
    "label": "Gövde Yapısı",
    "value": "Çelik gövde"
   },
   {
    "label": "Cam Tipi",
    "value": "Darbeye dayanıklı polikarbonat cam"
   },
   {
    "label": "Yüzey Kaplama",
    "value": "Elektrostatik toz boyalı"
   },
   {
    "label": "Montaj",
    "value": "Gövdeyle bütünleşik montaj ayakları, kolay montaj"
   },
   {
    "label": "Kablo",
    "value": "1 metre montajlı kablo"
   },
   {
    "label": "Uygulanan Standartlar",
    "value": "EN 60079-0 EN 60079-7 EN 60079-18 EN 60079-31"
   },
   {
    "label": "ATEX Gaz Sınıfı",
    "value": "II 2G Ex eb mb IIC T5 Gb"
   },
   {
    "label": "ATEX Toz Sınıfı",
    "value": "II 2D Ex tc IIIC T90°C Db"
   },
   {
    "label": "Sertifika No",
    "value": "IEP 21 ATEX 0964"
   },
   {
    "label": "Kullanım Alanları",
    "value": "Mühimmat depoları Kimyasal tesisler ve depolama alanları Toz ve yaş boyahaneler Rafineriler Hastaneler & Okullar Kazan daireleri Benzin istasyonları Otomotiv tesisleri Yem fabrikaları ve depolama alanları"
   }
  ],
  "tables": []
 },
 "exproof-floresan-armatur-zone-1": {
  "name": "Exproof Floresan Armatür Zone-1",
  "zone": "1",
  "image": "/products/exproof/exproof-floresan-armatur-zone-1.png",
  "summary": "Exproof floresan armatür, patlayıcı gaz ve toz ortamlarında güvenli aydınlatma sağlamak için tasarlanmış, ATEX sertifikalı yüksek koruma sınıfına sahip bir endüstriyel armatürdür.",
  "description": "Exproof floresan armatür, patlayıcı gaz ve toz ortamlarında güvenli aydınlatma sağlamak için tasarlanmış, ATEX sertifikalı yüksek koruma sınıfına sahip bir endüstriyel armatürdür. Zone 1–2 ve Zone 21–22 tehlikeli alanlarda kullanılabilir.\n\nGövde, mekanik darbelere ve kimyasal etkilere karşı yüksek dayanım sunan Alüminyum ETIAL 140 malzemeden üretilmiştir; aydınlatma tüpü ise yüksek geçirgenliğe sahip borosilikat cam ile korunur. Bu yapı, hem uzun ömürlü hem de güvenli bir aydınlatma performansı sağlar.\n\nElektronik balast sistemi sayesinde titreşimsiz ışık verir, enerji verimliliğini artırır ve lambanın ömrünü uzatır. 6000K renk sıcaklığıyla berrak ve güçlü bir aydınlatma sunan ürün, endüstriyel tesisler, petrol & gaz alanları, kimya tesisleri ve tehlikeli ortam sahaları için ideal bir çözümdür.\n\nBu exproof floresan armatür, ATEX işaretlemesine uygun olarak üretilmiştir:\n\nEx d IIC T6 IP65 II 2G Ex d IIC T6 Gb II 2D Ex tb IIIC T85°C Db IP66\n\nBu sınıflandırmalar:\n\n- IIC Gaz Grubu → En tehlikeli gaz ortamlarında kullanım\n\n- T6 Isı Sınıfı → Yüzey sıcaklığı 85°C’nin altında\n\n- IP65–IP66 Koruma → Toz ve su girişine karşı tam dayanım\n\n- Ex d Alevsızdırmaz Yapı → İç ark / kıvılcım dış ortama çıkamaz\n\nArmatür 220V / 50Hz besleme ile çalışır ve T8 floresan tüpe uygundur. Yüksek ışık akısı ile geniş alan aydınlatmalarında üstün performans sergiler.",
  "applications": [],
  "specs": [],
  "tables": [
   {
    "columns": [
     "Model",
     "Ağırlık (kg) Weight",
     "A",
     "B",
     "C",
     "D",
     "E",
     "Kmax",
     "Güç Wattage (W)",
     "Duy Caps",
     "Işık Akısı (lümen) Luminous flux",
     "Renk Sıcaklığı (K) Color Temp."
    ],
    "rows": [
     [
      "EVFR.118-NK",
      "5.50",
      "860",
      "147",
      "156",
      "600",
      "137",
      "40",
      "18",
      "T8",
      "1350",
      "6000"
     ],
     [
      "EVFR.136-NK",
      "7.00",
      "1460",
      "147",
      "156",
      "1200",
      "137",
      "40",
      "36",
      "T8",
      "2350",
      "6000"
     ]
    ]
   },
   {
    "columns": [
     "Model",
     "Ağırlık (kg) Weight",
     "A",
     "B",
     "C",
     "D",
     "E",
     "Kmax",
     "Güç Wattage (W)",
     "Duy Caps",
     "Işık Akısı (lümen) Luminous flux",
     "Renk Sıcaklığı (K) Color Temp."
    ],
    "rows": [
     [
      "EVFR.218-NK",
      "12.00",
      "860",
      "147",
      "237",
      "600",
      "137",
      "40",
      "2×18",
      "T8",
      "2700",
      "6000"
     ],
     [
      "EVFR.236-NK",
      "14.00",
      "1460",
      "147",
      "237",
      "1200",
      "137",
      "40",
      "2×36",
      "T8",
      "4700",
      "6000"
     ]
    ]
   }
  ]
 },
 "exproof-led-dizgili-lineer-armatur-zone-1": {
  "name": "Exproof Led Dizgili Lineer Armatür Zone-1",
  "zone": "1",
  "image": "/products/exproof/exproof-led-dizgili-lineer-armatur-zone-1.png",
  "summary": "Exproof LED dizgili lineer armatür, patlayıcı gaz ve toz ortamlarında güvenli ve yüksek verimli aydınlatma sağlamak için tasarlanmış ATEX sertifikalı bir endüstriyel aydınlatma ürünüdür.",
  "description": "Exproof LED dizgili lineer armatür, patlayıcı gaz ve toz ortamlarında güvenli ve yüksek verimli aydınlatma sağlamak için tasarlanmış ATEX sertifikalı bir endüstriyel aydınlatma ürünüdür. Zone 1–2 ve Zone 21–22 sınıfı tehlikeli bölgelerde kullanım için uygundur.\n\nLineer LED dizgi yapısı sayesinde homojen ışık dağılımı sunar, uzun ömürlüdür ve minimum bakım gerektirir. Alüminyum gövde yapısı; darbe dayanımı, korozyon direnci ve termal stabilite sağlayarak armatürün zorlu çevre koşullarında dahi güvenle kullanılmasını mümkün kılar.\n\nEnerji verimliliği yüksek olan 19W, 45W, 2×19W ve 2×45W seçenekleri ile farklı aydınlatma ihtiyaçlarına uyum sağlar. Acil durum kitli modeller (1 saat veya 3 saat) tesislerde olası elektrik kesintilerinde güvenlik gereksinimlerini karşılar.\n\nArmatürün ATEX markalaması: II 2G Ex d IIC T6 Gb / II 2D Ex tb IIIC T85°C Db IP6x\n\nBu sertifikasyon:\n\n- IIC Gaz Grubu → Hidrojen dahil en tehlikeli gazlara uygun\n\n- T6 Isı Sınıfı → Yüzey sıcaklığı 85°C altında\n\n- IP6x → Toza tamamen dayanıklı yapı\n\n- Ex d Alevsızdırmaz Gövde → İç devre kıvılcımı dış ortama geçmez\n\nLED teknolojisi sayesinde düşük enerji tüketimi sağlar, titreşimsiz ve stabil ışık üretir. Borosilikat cam koruma tüpü yüksek şeffaflık ve sıcaklık dayanımı sunar. Petrol & gaz tesisleri, kimya fabrikaları, boya üretim hatları, depolama alanları ve riskli proses bölgeleri için ideal bir aydınlatma çözümüdür.",
  "applications": [],
  "specs": [],
  "tables": [
   {
    "columns": [
     "Model",
     "Ağırlık (kg) Weight",
     "A",
     "B",
     "C",
     "D",
     "E",
     "Kmax",
     "Güç Wattage (W)",
     "Duy Caps",
     "Işık Akısı (lümen) Luminous flux",
     "Renk Sıcaklığı (K) Color Temp."
    ],
    "rows": [
     [
      "EVFRL.218-NK",
      "12.00",
      "860",
      "147",
      "237",
      "600",
      "137",
      "40",
      "2×20/40",
      "T8",
      "132 lm/w",
      "4000/7000"
     ],
     [
      "EVFRL.236-NK",
      "14.00",
      "1460",
      "147",
      "237",
      "1200",
      "137",
      "40",
      "2×40/60",
      "T8",
      "132 lm/w",
      "4000/7000"
     ]
    ]
   }
  ]
 },
 "exproof-kafesli-glob-armatur-zone-1": {
  "name": "Exproof Kafesli Glob Armatür Zone-1",
  "zone": "1",
  "image": "/products/exproof/exproof-kafesli-glob-armatur-zone-1.png",
  "summary": "Exproof kafesli glob armatür, patlayıcı gaz ve toz bulunan tehlikeli bölgelerde güvenli aydınlatma sağlayan, dayanıklı gövde yapısına sahip ATEX sertifikalı bir aydınlatma ürünüdür.",
  "description": "Exproof kafesli glob armatür, patlayıcı gaz ve toz bulunan tehlikeli bölgelerde güvenli aydınlatma sağlayan, dayanıklı gövde yapısına sahip ATEX sertifikalı bir aydınlatma ürünüdür. Zone 1–2 ve Zone 21–22 sınıfı tehlikeli ortamlarda kullanım için tasarlanmıştır.\n\nKafesli koruma yapısı, darbelere karşı ek güvenlik sağlar ve glob camın kırılma riskini minimize eder. Gövde, yüksek dayanımlı Alüminyum ETIAL 140 malzemeden üretilmiş olup korozyona dayanıklı yapıya sahiptir.\n\nBu armatür, EVC.100 / EVC.200 / EVC.300 gibi geniş model aralığıyla farklı watt seçeneklerini destekler. Enerji tasarruflu lambalar, LED lambalar veya akkor lambalar ile uyumludur.\n\nMontaj seçenekleri:\n\n- Buatlı tavan tipi\n\n- Duvar tipi\n\n- Askı halkalı tip\n\nBu sayede farklı endüstriyel uygulamalarda esnek kullanım imkânı sunar.",
  "applications": [
   "Buatlı tavan tipi",
   "Duvar tipi",
   "Askı halkalı tip"
  ],
  "specs": [],
  "tables": [
   {
    "columns": [
     "Model",
     "Reflektörsüz Without Reflector",
     "Reflektörlü With Reflector",
     "Güç Wattage",
     "Ağırlık (kg) Weight",
     "Max. kablo çapı Max. cable diameter",
     "Duy Tipi Caps",
     "ØA NPT",
     "ØA METRIC",
     "ØB",
     "ØC",
     "ØD",
     "E",
     "F",
     "G",
     "H",
     "ØJ"
    ],
    "rows": [
     [
      "EVC.100",
      "EVC.100",
      "EVCR.100",
      "100 W",
      "3.00",
      "Ø14",
      "E27",
      "2 × 1/2″",
      "2 × M20x1.5",
      "130",
      "270",
      "152",
      "295",
      "15",
      "45",
      "70",
      "7"
     ],
     [
      "EVC.200",
      "EVC.200",
      "EVCR.200",
      "200 W",
      "5.20",
      "Ø19",
      "E27",
      "2 × 3/4″",
      "2 × M25x1.5",
      "178",
      "290",
      "198",
      "385",
      "30",
      "65",
      "105",
      "9"
     ],
     [
      "EVC.300",
      "EVC.300",
      "EVCR.300",
      "300 W",
      "7.30",
      "Ø19",
      "E40",
      "2 × 3/4″",
      "2 × M25x1.5",
      "265",
      "420",
      "283",
      "513",
      "30",
      "65",
      "105",
      "9"
     ]
    ]
   },
   {
    "columns": [
     "Model",
     "Lamba Tipi / Lamp Type",
     "Güç Wattage (W)",
     "Duy Caps",
     "Işık Akısı (lümen) Luminous flux",
     "Renk Sıcaklığı (K) Color Temp."
    ],
    "rows": [
     [
      "EVC.100",
      "Akkor Lamba / Incandescent Lamp",
      "100",
      "E27",
      "1300",
      "2700"
     ],
     [
      "",
      "Enerji Tasarruflu Lamba / Energy Saving Lamp",
      "23",
      "E27",
      "1505",
      "2700"
     ],
     [
      "",
      "Led Lamba / LED Lamp",
      "9",
      "E27",
      "806",
      "2700"
     ],
     [
      "EVC.200",
      "Akkor Lamba / Incandescent Lamp",
      "200",
      "E27",
      "3000",
      "2700"
     ],
     [
      "",
      "Enerji Tasarruflu Lamba / Energy Saving Lamp",
      "42",
      "E27",
      "3110",
      "6500"
     ],
     [
      "",
      "Led Lamba / LED Lamp",
      "13.5",
      "E27",
      "1521",
      "2700"
     ],
     [
      "EVC.300",
      "Akkor Lamba / Incandescent Lamp",
      "300",
      "E40",
      "4000",
      "2700"
     ],
     [
      "",
      "Enerji Tasarruflu Lamba / Energy Saving Lamp",
      "60",
      "E27",
      "4310",
      "2700"
     ],
     [
      "",
      "Enerji Tasarruflu Lamba / Energy Saving Lamp",
      "75",
      "E40",
      "5550",
      "6500"
     ]
    ]
   }
  ]
 },
 "exproof-kafesli-seyyar-el-baladozu-zone-1": {
  "name": "Exproof Kafesli Seyyar El Baladözü Zone-1",
  "zone": "1",
  "image": "/products/exproof/exproof-kafesli-seyyar-el-baladozu-zone-1.png",
  "summary": "Exproof kafesli seyyar el baladozu, patlayıcı gaz ve toz içeren tehlikeli bölgelerde güvenli ve taşınabilir aydınlatma sağlamak için tasarlanmış bir el tipi aydınlatma armatürüdür.",
  "description": "Exproof kafesli seyyar el baladozu, patlayıcı gaz ve toz içeren tehlikeli bölgelerde güvenli ve taşınabilir aydınlatma sağlamak için tasarlanmış bir el tipi aydınlatma armatürüdür. Zone 1–2 ve Zone 21–22 kullanıma uygun olan bu ürün, bakım, kontrol, müdahale ve geçici aydınlatma gerektiren sahalarda maksimum güvenlik sağlar.\n\nArmatürün dış kısmındaki koruyucu kafes , darbeye karşı ekstra güvenlik sağlar ve cam bölümün kırılmasını önler. Gövde yapısı darbeye dayanıklı alüminyum alaşımdan imal edilmiş olup borosilikat cam tüp ile korunmuştur. Ürün; kıvılcım oluşumuna karşı tam güvenlik sağlayan alevsızdırmaz gövde (Ex d) yapısına sahiptir.\n\nHafif tasarımı, ergonomik tutma yapısı, uzun kullanım kabiliyeti ve yüksek ısıya dayanıklı komponentleri sayesinde endüstriyel bakım ekiplerinin vazgeçilmez ekipmanıdır.",
  "applications": [],
  "specs": [],
  "tables": [
   {
    "columns": [
     "Model",
     "Reflektörsüz Without Reflector",
     "Reflektörlü With Reflector",
     "Güç Wattage",
     "Ağırlık (kg) Weight",
     "Max. kablo çapı Max. cable diameter",
     "Duy Tipi Caps",
     "ØA NPT",
     "ØA METRIC",
     "ØB",
     "ØC",
     "ØD",
     "E",
     "K",
     "M"
    ],
    "rows": [
     [
      "EVP.100",
      "EVP.100",
      "–",
      "100 W",
      "3.25",
      "Ø14",
      "E27",
      "1/2″",
      "M20x1.5",
      "130",
      "152",
      "456",
      "154",
      "60",
      ""
     ]
    ]
   }
  ]
 },
 "exproof-led-projektor-zone-1": {
  "name": "Exproof Led Projektör Zone-1",
  "zone": "1",
  "image": "/products/exproof/exproof-led-projektor-zone-1.png",
  "summary": "Exproof LED projektörler, patlayıcı gaz ve toz bulunan tehlikeli çalışma alanlarında yüksek performanslı ve güvenli aydınlatma sağlamak için tasarlanmış ATEX sertifikalı armatürlerdir.",
  "description": "Exproof LED projektörler, patlayıcı gaz ve toz bulunan tehlikeli çalışma alanlarında yüksek performanslı ve güvenli aydınlatma sağlamak için tasarlanmış ATEX sertifikalı armatürlerdir. Zone 1–2 gaz ve Zone 21–22 toz ortamlarına uygundur.\n\nYüksek kaliteli Samsung LED chip teknolojisi sayesinde üstün ışık verimi, düşük enerji tüketimi ve uzun ömür sunar. 30W’tan 200W’a kadar geniş watt seçenekleri sayesinde hem dar alanların hem de geniş endüstriyel sahaların aydınlatılmasında kullanılabilir.\n\nDayanıklı alüminyum gövde , yüksek ısı dağıtımı ve korozyon dayanımı sağlar. IP66 koruma sınıfı sayesinde yağmur, toz, nem, kimyasal buhar ve zorlu dış ortam koşullarına karşı mükemmel dayanım sunar.\n\nStandart paket içeriğinde 1 metre kablo, 1 adet pirinç-nikel exproof rakor, 1 kör tapa ve bağlantı aparatları yer alır.\n\nBu projektör; petrol & gaz rafinerileri, kimya tesisleri, boya üretim alanları, depolama tank sahaları, platformlar, dolum alanları ve ağır endüstriyel tesisler için ideal çözüm sunar.",
  "applications": [],
  "specs": [],
  "tables": [
   {
    "columns": [
     "Model",
     "Güç (W)",
     "Işık Akısı (lm)",
     "Renk Sıcaklığı (K)",
     "LED Tipi",
     "Koruma Sınıfı",
     "Ex Markalama",
     "Kullanım Sahası"
    ],
    "rows": [
     [
      "ADA.PRJE.30W",
      "30 W",
      "4500 lm",
      "6500 K",
      "Samsung LED Chip",
      "IP66",
      "II 2G Ex eb mb IIC T5 Gb II 2D Ex tb IIIC (T90°C) Db",
      "Zone 1-2-21-22"
     ],
     [
      "ADA.PRJE.50W",
      "50 W",
      "7500 lm",
      "6500 K",
      "Samsung LED Chip",
      "IP66",
      "II 2G Ex eb mb IIC T5 Gb II 2D Ex tb IIIC (T90°C) Db",
      "Zone 1-2-21-22"
     ],
     [
      "ADA.PRJE.80W",
      "80 W",
      "12000 lm",
      "6500 K",
      "Samsung LED Chip",
      "IP66",
      "II 2G Ex eb mb IIC T5 Gb II 2D Ex tb IIIC (T90°C) Db",
      "Zone 1-2-21-22"
     ],
     [
      "ADA.PRJE.100W",
      "100 W",
      "15000 lm",
      "6500 K",
      "Samsung LED Chip",
      "IP66",
      "II 2G Ex eb mb IIC T5 Gb II 2D Ex tb IIIC (T90°C) Db",
      "Zone 1-2-21-22"
     ],
     [
      "ADA.PRJE.130W",
      "130 W",
      "19500 lm",
      "6500 K",
      "Samsung LED Chip",
      "IP66",
      "II 2G Ex eb mb IIC T5 Gb II 2D Ex tb IIIC (T90°C) Db",
      "Zone 1-2-21-22"
     ],
     [
      "ADA.PRJE.150W",
      "150 W",
      "22500 lm",
      "6500 K",
      "Samsung LED Chip",
      "IP66",
      "II 2G Ex eb mb IIC T5 Gb II 2D Ex tb IIIC (T90°C) Db",
      "Zone 1-2-21-22"
     ],
     [
      "ADA.PRJE.180W",
      "180 W",
      "27000 lm",
      "6500 K",
      "Samsung LED Chip",
      "IP66",
      "II 2G Ex eb mb IIC T5 Gb II 2D Ex tb IIIC (T90°C) Db",
      "Zone 1-2-21-22"
     ],
     [
      "ADA.PRJE.200W",
      "200 W",
      "30000 lm",
      "6500 K",
      "Samsung LED Chip",
      "IP66",
      "II 2G Ex eb mb IIC T5 Gb II 2D Ex tb IIIC (T90°C) Db",
      "Zone 1-2-21-22"
     ]
    ]
   }
  ]
 },
 "exproof-led-projektor-ex-d-zone-1-21": {
  "name": "Exproof Led Projektör Ex-d Zone-1-21",
  "zone": "1",
  "image": "/products/exproof/exproof-led-projektor-ex-d-zone-1-21.png",
  "summary": "Exproof LED Projektör, patlayıcı gaz ve toz ortamlarında güvenli aydınlatma sağlamak üzere tasarlanmış yüksek performanslı bir aydınlatma armatürüdür.",
  "description": "Exproof LED Projektör, patlayıcı gaz ve toz ortamlarında güvenli aydınlatma sağlamak üzere tasarlanmış yüksek performanslı bir aydınlatma armatürüdür. Ex d koruma tipi , aleve dayanıklı gövde yapısı ve IP66 koruma sınıfı sayesinde zorlu endüstriyel koşullarda uzun ömürlü kullanım sunar.\n\nPRJE.250-LED modeli, 16500 lümen ışık çıkışı , 132 W güç tüketimi ve 4100 K renk sıcaklığı ile yüksek verimlilik gerektiren proses alanları, kimyasal tesisler, rafineri sahaları, boya üretim hatları ve patlayıcı malzeme depolarında ideal bir çözümdür.\n\nBorosilikat cam difüzörü, yüksek darbe dayanımı sunarken; E40 duy yapısı ve alev sızdırmaz gövde tasarımı, ATEX uyumlu maksimum güvenlik sağlar. Alüminyum gövde yüzeyi, korozyona dayanıklı yapısıyla dış mekanlarda bile stabil performans sergiler.",
  "applications": [],
  "specs": [],
  "tables": [
   {
    "columns": [
     "Model",
     "Güç (W)",
     "Işık Akısı (lm)",
     "Renk Sıcaklığı (K)",
     "Ağırlık (kg)",
     "Kapasitör (µF)",
     "Duy Tipi",
     "Giriş Ölçüsü NPT",
     "Giriş Ölçüsü METRIC",
     "Ölçüler (mm) A",
     "Ölçüler (mm) B",
     "Ölçüler (mm) C",
     "Ölçüler (mm) D",
     "Ölçüler (mm) E",
     "Ölçüler (mm) F",
     "Ölçüler (mm) G",
     "Ölçüler (mm) H",
     "Ölçüler (mm) J",
     "Ölçüler (mm)",
     "Brüt Hacim (cm³)"
    ],
    "rows": [
     [
      "PRJE.250-LED",
      "132 W",
      "16500",
      "4100",
      "30.00",
      "18",
      "E40",
      "3/4″",
      "M25x1.5",
      "389",
      "500",
      "350",
      "350",
      "355",
      "364",
      "535",
      "214",
      "21150 + 2304",
      "",
      ""
     ]
    ]
   }
  ]
 },
 "exproof-exit-armatur-zone-1": {
  "name": "Exproof Exit Armatür Zone-1",
  "zone": "1",
  "image": "/products/exproof/exproof-exit-armatur-zone-1.png",
  "summary": "Exproof Exit armatür, patlayıcı gaz ve toz ortamlarında acil yönlendirme ve kaçış yolu işaretlemesi için kullanılan, ATEX sertifikalı güvenlik armatürüdür.",
  "description": "Exproof Exit armatür, patlayıcı gaz ve toz ortamlarında acil yönlendirme ve kaçış yolu işaretlemesi için kullanılan, ATEX sertifikalı güvenlik armatürüdür. Zone 1–2 gaz bölgelerinde ve Zone 21–22 toz bölgelerinde kullanılmak üzere tasarlanmıştır.\n\nAlevsızdırmaz gövde yapısı Ex d IIB T6 sınıfındadır ve yüksek darbe dayanımlı alüminyum ETIAL 140 malzeme ile borosilikat cam difüzör içerir. IP55 koruma sınıfı sayesinde toz, nem ve kimyasal ortamlara karşı dayanıklıdır.\n\nLED veya floresan seçenekleriyle sunulan çıkış armatürü, acil tahliye durumlarında yüksek görünürlük sağlar. Farklı yönlendirme ikonları, renk seçenekleri ve metinli/figürlü tasarımlar üretilebilir (EXIT, ÇIKIŞ, yön okları vb.).",
  "applications": [],
  "specs": [],
  "tables": [
   {
    "columns": [
     "Model",
     "Tip / Type",
     "Işık Akısı (lümen) Luminous flux",
     "Güç Wattage (W)"
    ],
    "rows": [
     [
      "EXIT.01-F",
      "Floresan / Fluorescent",
      "200",
      "8"
     ],
     [
      "EXIT.01-LT",
      "LED Tüp / LED Tube",
      "600",
      "9"
     ]
    ]
   }
  ]
 },
 "exproof-evo-tank-aydinlatma-armaturu": {
  "name": "Exproof Evo Tank Aydınlatma Armatürü",
  "zone": "1",
  "image": "/products/exproof/exproof-evo-tank-aydinlatma-armaturu.png",
  "summary": "Exproof EVO tank aydınlatma armatürü, patlayıcı gaz ve toz bulunan tehlikeli endüstriyel ortamlarda güvenli ve kesintisiz aydınlatma sağlamak amacıyla tasarlanmıştır.",
  "description": "Exproof EVO tank aydınlatma armatürü, patlayıcı gaz ve toz bulunan tehlikeli endüstriyel ortamlarda güvenli ve kesintisiz aydınlatma sağlamak amacıyla tasarlanmıştır. Alev sızdırmaz yapısı, iç devrede oluşabilecek kıvılcımların dış atmosfere ulaşmasını engelleyerek Zone 1 ve Zone 21 gibi yüksek riskli alanlarda emniyetli kullanım sunar. Alüminyum ETIAL 140 gövde, yüksek darbe dayanımı ve korozyon direnci sağlarken, borosilikat cam yüksek sıcaklıklara karşı dayanıklı yapısı sayesinde ışık geçirgenliğini kayıpsız şekilde korur. Kimya tesisleri, petrol ve gaz endüstrisi, rafineriler, boya üretim alanları ve riskli depolama sahalarında uzun ömürlü ve güvenli aydınlatma için ideal bir çözümdür.\n\nTeknik Özellikler\n\nMarkalama: Ex d IIB T6 IP65 → Alevsızdırmaz gövde, T6 sıcaklık sınıfı ve toz-su dayanımı sağlar.\nStandartlar: EN 60079-0, EN 60079-1, EN 60079-31 → ATEX gerekliliklerine tam uyum gösterir.\nGövde Malzemesi: Alüminyum ETIAL 140 — hafif, dayanıklı ve korozyona dirençli bir yapı sunar.\nCam Yapısı: Borosilikat cam, yüksek ısı dayanımı ile endüstriyel ortamlara uygundur.\nMuhafaza, hem analog hem IP kamera sistemleri ile uyumlu olacak şekilde tasarlanabilir.\nİç hacmi, kamera lensinin görüş açısını engellemeyecek optimum ölçülerde geliştirilmiştir.\nHarici darbelere, kimyasal etkileşime ve zorlu sahada mekanik risklere karşı koruma sağlar.",
  "applications": [
   "Kimya tesisleri",
   "Petrol ve gaz endüstrisi",
   "Rafineriler",
   "Boya üretim alanları",
   "Riskli depolama sahaları"
  ],
  "specs": [
   {
    "label": "Kullanım Sahası",
    "value": "Zone 1-2-21-22"
   },
   {
    "label": "Markalama",
    "value": "Ex d IIB T6 IP65"
   },
   {
    "label": "Standartlar",
    "value": "EN 60079-0 / EN 60079-1 / EN 60079-31"
   },
   {
    "label": "Gövde Malzemesi",
    "value": "Alüminyum ETIAL 140"
   },
   {
    "label": "Cam Tipi",
    "value": "Borosilikat Cam"
   },
   {
    "label": "Uygun Kullanım",
    "value": "Aydınlatma sistemleri"
   }
  ],
  "tables": [
   {
    "columns": [
     "Özellik",
     "Değer"
    ],
    "rows": [
     [
      "Kullanım Sahası",
      "Zone 1-2-21-22"
     ],
     [
      "Markalama",
      "Ex d IIB T6 IP65"
     ],
     [
      "Standartlar",
      "EN 60079-0 / EN 60079-1 / EN 60079-31"
     ],
     [
      "Gövde Malzemesi",
      "Alüminyum ETIAL 140"
     ],
     [
      "Cam Tipi",
      "Borosilikat Cam"
     ],
     [
      "Uygun Kullanım",
      "Aydınlatma sistemleri"
     ]
    ]
   }
  ]
 },
 "exproof-terminal-kutulari-panolar": {
  "name": "Exproof Terminal Kutuları & Panolar",
  "zone": "1",
  "image": "/products/exproof/exproof-terminal-kutulari-panolar.png",
  "summary": "Dayanıklı ETIAL 140 alüminyum malzemeden üretilen bu muhafaza serisi, zorlu endüstriyel ortamlarda güvenli kullanım için tasarlanmıştır.",
  "description": "Dayanıklı ETIAL 140 alüminyum malzemeden üretilen bu muhafaza serisi, zorlu endüstriyel ortamlarda güvenli kullanım için tasarlanmıştır. Kimyasal tesisler, enerji santralleri, rafineriler ve dış saha uygulamaları gibi yüksek koruma gerektiren alanlarda uzun ömürlü performans sağlar. Geniş iç hacim seçenekleri, farklı montaj seçenekleri ve alev yolu yapısıyla exproof uygulamalarda güvenli çözüm sunar.\n\nTeknik Özellikler\n\nMuhafazalar yüksek mekanik dayanım sağlayan ETIAL 140 alüminyum alaşımdan üretilir. Ürünler dış darbelere, kimyasallara ve sıcaklık değişimlerine dayanacak şekilde optimize edilmiştir. Alev yolu (flame path) tasarımı, patlayıcı ortamlarda güvenli çalışma sağlar. Kapak bağlantı elemanları paslanmaz malzemedendir ve yüksek tork altında formunu korur. Çeşitli ölçülerdeki cam pencereler sinyal lambası, kontrol butonu veya gösterge uygulamaları için ideal görünürlük sunar.\n\nExproof Pano Nedir?\nExproof pano, patlayıcı gaz ve toz ortamlarında elektrik bağlantılarının güvenli şekilde korunması için tasarlanmış alev sızdırmaz muhafaza sistemidir. Ex d yapısı sayesinde iç ortamda oluşabilecek ark ve kıvılcımın dış atmosfere yayılmasını engeller.\n\nExproof Terminal Kutusu ile Exproof Pano Arasındaki Fark\nTerminal kutuları küçük bağlantılar için kullanılır. Panolar daha büyük hacimli, kontrol ekipmanlı sistemlerdir.\n\nHangi Zone Alanlarında Kullanılır?\nZone 1 Zone 2 Zone 21 Zone 22\n\nEx d IIC Ne Anlama Gelir?\nEx d → Alev sızdırmaz gövde IIC → Hidrojen ve asetilen gibi en riskli gaz grubu T6 → Maksimum yüzey sıcaklığı\n\nExproof Pano Seçerken Nelere Dikkat Edilmeli?\nİç hacim\nMontaj ayağı\nCam pencereli model\nAlev yolu uzunluğu\nIP koruma sınıfı\nOrtam sıcaklığı\n\nSık Sorulan Sorular (S.S.S)\n\nExproof pano neden gereklidir?\nExproof pano, patlayıcı gaz veya toz bulunan ortamlarda elektrik bağlantılarının güvenli şekilde muhafaza edilmesi için gereklidir. Elektriksel ark, kıvılcım veya kısa devre gibi durumlarda oluşabilecek alevin dış ortama yayılmasını engeller. Özellikle Zone 1, Zone 2, Zone 21 ve Zone 22 alanlarında Ex d alev sızdırmaz muhafaza zorunludur. Bu panolar, endüstriyel tesislerde patlama riskini minimize ederek hem can güvenliği hem de tesis güvenliği sağlar.\n\nEx d ile Ex e arasındaki fark nedir?\nEx d (alev sızdırmaz) muhafazalar, cihaz içinde oluşabilecek patlamayı gövde içinde tutacak şekilde tasarlanır ve alevin dış ortama çıkmasını engeller. Ex e (artırılmış emniyet) sistemlerde ise kıvılcım oluşmayacak şekilde tasarım yapılır; patlama containment prensibi yoktur.\nKısaca:\nEx d → Patlamayı içeride tutar.\nEx e → Patlama oluşmamasını hedefler.\nYüksek riskli gaz gruplarında genellikle Ex d tercih edilir.\n\nIIC gaz grubu ne anlama gelir?\nIIC, en yüksek riskli gaz grubudur. Hidrojen ve asetilen gibi düşük tutuşma enerjisine sahip gazları kapsar. IIC sertifikalı bir exproof pano, IIA ve IIB gruplarındaki gazlarda da güvenle kullanılabilir. Bu nedenle IIC sınıflandırma, maksimum güvenlik seviyesini ifade eder.\n\nExproof pano hangi zone alanlarında kullanılır?\nExproof panolar genellikle şu alanlarda kullanılır:\nZone 1 → Normal çalışma sırasında patlayıcı gaz oluşma ihtimali olan alan\nZone 2 → Arıza durumunda patlayıcı gaz oluşabilecek alan\nZone 21 → Normal çalışma sırasında patlayıcı toz oluşabilecek alan\nZone 22 → Arıza durumunda patlayıcı toz oluşabilecek alan\nETIAL 140 alüminyum gövdeli Ex d panolar bu alanlarda güvenli kullanım sağlar.\n\nExproof pano IP kaç olmalıdır?\nEndüstriyel kullanımda genellikle IP65 ve üzeri koruma sınıfı tercih edilir. IP65 → Toza karşı tam koruma ve düşük basınçlı suya dayanım IP66 → Güçlü su jetlerine dayanım IP67 → Geçici suya daldırmaya dayanım\nPatlayıcı ortamlarda hem Ex sertifikası hem de yeterli IP koruma seviyesi birlikte değerlendirilmelidir.\n\nCam pencereli Exproof pano güvenli midir?\nEvet. Camlı modeller, Ex sertifikalı temperli cam ve uygun alev yolu tasarımı ile üretilir. Bu sayede sinyal lambaları veya göstergeler güvenli şekilde izlenebilir. Cam bölümü de Ex d tasarım kriterlerine uygun olarak sızdırmazlık sağlar.\n\nExproof pano seçerken nelere dikkat edilmelidir?\nSeçim yapılırken şu kriterler değerlendirilmelidir:\nKullanılacak zone sınıfı\nGaz grubu (IIB / IIC)\nSıcaklık sınıfı (T6 vb.)\nİç hacim gereksinimi\nMontaj ayağı ihtiyacı\nCam pencere gerekliliği\nOrtam sıcaklığı\nKablo giriş sayısı\nYanlış seçilen pano hem güvenlik riskine hem de sertifika uyumsuzluğuna yol açabilir.\n\nExproof pano ile terminal kutusu arasındaki fark nedir?\nTerminal kutuları genellikle bağlantı klemensleri için kullanılır ve daha küçük hacimlidir. Exproof panolar ise kontaktör, röle, sigorta, PLC veya kontrol ekipmanları gibi daha büyük sistemler için kullanılır. Hacim, montaj şekli ve kullanım amacı açısından farklılık gösterirler.",
  "applications": [
   "Rafineriler",
   "LNG/LPG tesisleri",
   "Kimya sanayi",
   "Boyahaneler",
   "Gaz dolum sahaları",
   "Ahşap üretim tesisleri"
  ],
  "specs": [
   {
    "label": "Malzeme",
    "value": "Alüminyum ETIAL 140"
   },
   {
    "label": "Koruma Sınıfı",
    "value": "Ex d IIC / Ex tb IIIC"
   },
   {
    "label": "Sıcaklık Dayanımı",
    "value": "-40°C / +80°C"
   },
   {
    "label": "Kapak Civataları",
    "value": "Paslanmaz Çelik"
   },
   {
    "label": "Cam Pencereli Model",
    "value": "Opsiyonel"
   },
   {
    "label": "Montaj Ayakları",
    "value": "Dahil / Opsiyonel (modele göre)"
   },
   {
    "label": "Alev Yolu",
    "value": "Standart Exproof Yapı"
   }
  ],
  "tables": [
   {
    "columns": [
     "Özellik",
     "Değer"
    ],
    "rows": [
     [
      "Malzeme",
      "Alüminyum ETIAL 140"
     ],
     [
      "Koruma Sınıfı",
      "Ex d IIC / Ex tb IIIC"
     ],
     [
      "Sıcaklık Dayanımı",
      "-40°C / +80°C"
     ],
     [
      "Kapak Civataları",
      "Paslanmaz Çelik"
     ],
     [
      "Cam Pencereli Model",
      "Opsiyonel"
     ],
     [
      "Montaj Ayakları",
      "Dahil / Opsiyonel (modele göre)"
     ],
     [
      "Alev Yolu",
      "Standart Exproof Yapı"
     ]
    ]
   },
   {
    "columns": [
     "Model",
     "Ağırlık (kg)",
     "Dış Ölçüler (mm)",
     "İç Ölçüler (mm)",
     "Montaj Ayağı",
     "Cam Ölçüsü",
     "Alev Yolu",
     "Kapak Civataları",
     "Hacim (cm³)",
     "A",
     "B",
     "C",
     "D",
     "E",
     "A’",
     "B’",
     "C’",
     "D’",
     "E’",
     "F",
     "G",
     "ØH",
     "J",
     "K",
     "L1",
     "L2",
     "L3",
     "M",
     "n°",
     "Ø×N"
    ],
    "rows": [
     [
      "MU.10",
      "8.20",
      "210",
      "285",
      "153",
      "147",
      "134",
      "209",
      "110",
      "117",
      "98",
      "",
      "190",
      "225",
      "9",
      "–",
      "–",
      "22",
      "18",
      "18",
      "20",
      "10",
      "M8 × 30",
      "3.581,7"
     ],
     [
      "MU.20",
      "13.50",
      "330",
      "170",
      "198",
      "174",
      "137",
      "252",
      "155",
      "177",
      "137",
      "98",
      "210",
      "260",
      "9",
      "70 × 130",
      "–",
      "19",
      "18",
      "19",
      "20",
      "10",
      "M8 × 35",
      "5.272,3"
     ],
     [
      "MU.20-C",
      "15.30",
      "330",
      "170",
      "198",
      "174",
      "137",
      "252",
      "155",
      "177",
      "137",
      "98",
      "210",
      "260",
      "9",
      "70 × 130",
      "–",
      "19",
      "18",
      "19",
      "20",
      "10",
      "M8 × 35",
      "5.515,3"
     ],
     [
      "MU.23",
      "20.80",
      "430",
      "210",
      "198",
      "189",
      "168",
      "346",
      "193",
      "161",
      "118",
      "",
      "250",
      "330",
      "11",
      "130 × 150",
      "–",
      "24",
      "18",
      "19",
      "30",
      "14",
      "M8 × 35",
      "10.061,9"
     ],
     [
      "MU.23-C",
      "20.00",
      "430",
      "210",
      "198",
      "189",
      "168",
      "346",
      "193",
      "161",
      "118",
      "",
      "250",
      "330",
      "11",
      "130 × 150",
      "–",
      "24",
      "18",
      "19",
      "30",
      "14",
      "M8 × 35",
      "9.977,9"
     ],
     [
      "MU.30",
      "33.00",
      "520",
      "240",
      "228",
      "82",
      "226",
      "426",
      "179",
      "191",
      "118",
      "",
      "290",
      "420",
      "11",
      "150 × 170",
      "–",
      "25",
      "18",
      "19",
      "30",
      "16",
      "M10 × 40",
      "15.500,5"
     ],
     [
      "MU.30-C",
      "33.00",
      "520",
      "240",
      "228",
      "82",
      "226",
      "426",
      "179",
      "191",
      "118",
      "",
      "290",
      "420",
      "11",
      "150 × 170",
      "–",
      "25",
      "18",
      "19",
      "30",
      "16",
      "M10 × 40",
      "15.358,5"
     ],
     [
      "MU.30-YK18",
      "32.10",
      "520",
      "240",
      "228",
      "82",
      "226",
      "426",
      "179",
      "191",
      "118",
      "",
      "290",
      "420",
      "11",
      "150 × 170",
      "–",
      "25",
      "18",
      "19",
      "30",
      "16",
      "M10 × 40",
      "18.388,7"
     ],
     [
      "MU.30-YK18-C",
      "33.00",
      "520",
      "240",
      "228",
      "82",
      "226",
      "426",
      "179",
      "191",
      "118",
      "",
      "290",
      "420",
      "11",
      "150 × 170",
      "–",
      "25",
      "18",
      "19",
      "30",
      "16",
      "M10 × 40",
      "18.426,7"
     ],
     [
      "MU.30-YK22",
      "33.80",
      "280",
      "268",
      "219",
      "231",
      "",
      "–",
      "–",
      "–",
      "–",
      "",
      "–",
      "–",
      "",
      "150 × 170",
      "–",
      "–",
      "–",
      "–",
      "–",
      "–",
      "–",
      "22.239,8"
     ],
     [
      "MU.30-YK22-C",
      "34.50",
      "280",
      "268",
      "219",
      "231",
      "",
      "–",
      "–",
      "–",
      "–",
      "",
      "–",
      "–",
      "",
      "150 × 170",
      "–",
      "–",
      "–",
      "–",
      "–",
      "–",
      "–",
      "22.097,8"
     ],
     [
      "MU.40",
      "58.30",
      "420",
      "620",
      "225",
      "325",
      "92",
      "520",
      "172",
      "161",
      "115",
      "",
      "400",
      "530",
      "11",
      "170 × 220",
      "–",
      "27",
      "22",
      "24",
      "34",
      "20",
      "M10 × 60",
      "27.007,4"
     ],
     [
      "MU.40-C",
      "57.00",
      "420",
      "620",
      "225",
      "325",
      "92",
      "520",
      "172",
      "161",
      "115",
      "",
      "400",
      "530",
      "11",
      "170 × 220",
      "–",
      "27",
      "22",
      "24",
      "34",
      "20",
      "M10 × 60",
      "26.806,4"
     ],
     [
      "MU.50",
      "68.00",
      "620",
      "338",
      "331",
      "185",
      "320",
      "462",
      "274",
      "228",
      "",
      "",
      "400",
      "530",
      "11",
      "170 × 220",
      "–",
      "27",
      "22",
      "24",
      "34",
      "20",
      "M10 × 60",
      "45.311,4"
     ],
     [
      "MU.50-C",
      "68.80",
      "620",
      "338",
      "331",
      "185",
      "320",
      "462",
      "274",
      "228",
      "",
      "",
      "400",
      "530",
      "11",
      "170 × 220",
      "–",
      "27",
      "22",
      "24",
      "34",
      "20",
      "M10 × 60",
      "45.110,4"
     ],
     [
      "MU.50-YK32",
      "72.80",
      "620",
      "402",
      "395",
      "185",
      "320",
      "326",
      "338",
      "",
      "",
      "",
      "400",
      "530",
      "11",
      "170 × 220",
      "–",
      "27",
      "22",
      "24",
      "34",
      "20",
      "M10 × 60",
      "55.429,8"
     ],
     [
      "MU.50-YK32-C",
      "73.50",
      "620",
      "402",
      "395",
      "185",
      "320",
      "326",
      "338",
      "",
      "",
      "",
      "400",
      "530",
      "11",
      "170 × 220",
      "–",
      "27",
      "22",
      "24",
      "34",
      "20",
      "M10 × 60",
      "55.228,8"
     ]
    ]
   }
  ]
 },
 "exproof-kumanda-kutulari": {
  "name": "Exproof Kumanda Kutuları",
  "zone": "1",
  "image": "/products/exproof/exproof-kumanda-kutulari.png",
  "summary": "Exproof kumanda kutuları; tehlikeli gaz ve toz atmosferlerinde proses kontrolünü güvenli şekilde gerçekleştirmek için tasarlanmış özel kontrol üniteleridir.",
  "description": "Exproof kumanda kutuları; tehlikeli gaz ve toz atmosferlerinde proses kontrolünü güvenli şekilde gerçekleştirmek için tasarlanmış özel kontrol üniteleridir. Zone 1, Zone 2, Zone 21 ve Zone 22 sınıfı patlayıcı ortamlar için uygun olan kumanda kutuları, yüksek dayanımlı Alüminyum ETIAL 140 gövdeden üretilir ve alev sızdırmaz (Ex db) tasarımı sayesinde iç devrede oluşabilecek kıvılcım ve arkların dış ortama yayılmasını tamamen engeller.\n\nKumanda kutuları; start/stop butonları, acil stop, ışıklı sinyal lambaları, pako switch, W otomat, kilitli acil stop veya potansiyometre gibi farklı kontrol elemanlarıyla donatılabilir. Uygulama ihtiyacına göre ikili (Y), üçlü (K) veya dörtlü (L) gövde tipleri sunularak proses kontrol noktalarına özel konfigürasyonlar oluşturulabilir.\n\nKimya tesisleri, boya ve solvent üretim alanları, petrol & gaz operasyonları, tank sahaları, dolum istasyonları, gıda ve ilaç işleme tesislerinde güvenli kontrol için ideal çözümdür.\n\nTeknik Özellikler\n\nÜrün ATEX işaretlemesi:\nII 2G Ex db IIB+H2 T6 Gb II 2D Ex tb IIIC T85°C Db IP6X\nBu markalama şu avantajları sağlar:\nZone 1 – Zone 2 gaz ortamlarında kullanım\nZone 21 – Zone 22 toz ortamlarında kullanım\nIIB + H₂ gaz grubu → Hidrojen dahil yüksek riskli gazlara uyum\nT6 sıcaklık sınıfı → Maks. yüzey sıcaklığı 85°C\nEx db → Alev sızdırmaz muhafaza\nEx tb → Toz korumalı muhafaza\nIP6X → Toz girişine karşı tam koruma\n\nGövde malzemesi: Alüminyum ETIAL 140\nEleman seçenekleri: Potansiyometre, start/stop, mandal butonu, acil stop, kilitli acil stop, sinyal lambaları, pako switch, W otomat\n\nGövde Tipleri ve Kapak Düzeni\n\nGövde Tipi (Body Type)\nY → İkili Kumanda Kutusu (Two Places)\nK → Üçlü Kumanda Kutusu (Three Places)\nL → Dörtlü Kumanda Kutusu (Four Places)\n\nKapak Düzeni (Order On Cover)\nY gövde → 0–5 arası eleman\nK gövde → 0–5 arası eleman\nL gövde → 0–6, W seçenekli",
  "applications": [
   "Kimya tesisleri",
   "Boya ve solvent üretim alanları",
   "Petrol & gaz operasyonları",
   "Tank sahaları",
   "Dolum istasyonları",
   "Gıda ve ilaç işleme tesisleri"
  ],
  "specs": [
   {
    "label": "ATEX işaretlemesi",
    "value": "II 2G Ex db IIB+H2 T6 Gb / II 2D Ex tb IIIC T85°C Db IP6X"
   },
   {
    "label": "Gövde malzemesi",
    "value": "Alüminyum ETIAL 140"
   },
   {
    "label": "Eleman seçenekleri",
    "value": "Potansiyometre, start/stop, mandal butonu, acil stop, kilitli acil stop, sinyal lambaları, pako switch, W otomat"
   }
  ],
  "tables": [
   {
    "columns": [
     "Ürün Tipi / Product",
     "MUM – L – 3 1 2 5"
    ],
    "rows": [
     [
      "Gövde Tipi Body Type",
      "Y",
      "İkili Two Places",
      "Kapak Düzeni / Order On Cover: 0 – 5"
     ],
     [
      "K",
      "Üçlü Three Places",
      "Kapak Düzeni / Order On Cover: 0 – 5"
     ],
     [
      "L",
      "Dörtlü Four Places",
      "Kapak Düzeni / Order On Cover: 0 – 6, W"
     ]
    ]
   },
   {
    "columns": [
     "Kod",
     "Açıklama (TR)",
     "Description (EN)"
    ],
    "rows": [
     [
      "X",
      "Boş",
      "Empty"
     ],
     [
      "W",
      "W Otomat",
      "W Automaton"
     ],
     [
      "0",
      "Potansiyometre",
      "Potentiometer"
     ],
     [
      "1",
      "Start Butonu",
      "Start Button"
     ],
     [
      "2",
      "Stop Butonu",
      "Stop Button"
     ],
     [
      "3",
      "Acil Stop Butonu",
      "Emergency Stop Button"
     ],
     [
      "3A",
      "Kilitli Acil Stop Butonu",
      "Emergency Stop Button with Lock"
     ],
     [
      "4",
      "Kırmızı Sinyal",
      "Red Signal Lamp"
     ],
     [
      "5",
      "Yeşil Sinyal",
      "Green Signal Lamp"
     ],
     [
      "6",
      "Pako (1×20A / 0-1)",
      "Switch 1×20A (0–1)"
     ],
     [
      "7",
      "Mandal Buton (0–1 kalıcı buton)",
      "Passion Switch (latching)"
     ]
    ]
   }
  ]
 },
 "exproof-vinc-kumanda-kutulari": {
  "name": "Exproof Vinç Kumanda Kutuları",
  "zone": "1",
  "image": "/products/exproof/exproof-vinc-kumanda-kutulari.png",
  "summary": "Exproof vinç kumanda kutuları; patlayıcı gaz ve toz içeren ortamlarda çalışan vinç ve kaldırma ekipmanlarının güvenli şekilde kontrol edilmesi için tasarlanmış özel kumanda üniteleridir.",
  "description": "Exproof vinç kumanda kutuları; patlayıcı gaz ve toz içeren ortamlarda çalışan vinç ve kaldırma ekipmanlarının güvenli şekilde kontrol edilmesi için tasarlanmış özel kumanda üniteleridir. Alev sızdırmaz (Ex db) yapısı sayesinde iç devrelerde oluşabilecek ark veya kıvılcımın dış ortama ulaşmasını engeller ve tehlikeli bölgelerde güvenliği en üst seviyede sağlar.\n\nZone 1, Zone 2, Zone 21 ve Zone 22 gibi yüksek riskli patlayıcı atmosferlerde kullanılabilen kumanda kutuları, aşırı titreşim, darbe ve ağır çalışma koşullarına uygun olacak şekilde Alüminyum ETIAL 140 malzemeden üretilir.\n\nVinç hareket yönleri için (yukarı, aşağı, sağ, sol, ileri, geri) özel tasarım butonları, acil stop sistemi ve isteğe bağlı sinyal modülleri ile donatılabilir. Endüstriyel tesislerde, petrol & gaz sahalarında, kimya üretim alanlarında, depolama tesislerinde ve tehlikeli üretim hatlarında güvenli vinç kontrolü sağlar.\n\nTeknik Özellikler\n\nATEX Markalaması:\nII 2G Ex db IIB+H2 T6 Gb II 2D Ex tb IIIC T85°C Db IP6X\nBu değerler şu özellikleri sunar:\n✔ Zone 1–2 gaz ortamlarına tam uyum\n✔ Zone 21–22 toz ortamlarına tam uyum\n✔ IIB + H₂ gaz grubu (yüksek riskli hidrojen atmosferlerinde kullanım)\n✔ T6 sıcaklık sınıfı – yüzey sıcaklığı maksimum 85°C\n✔ Ex db → Alev sızdırmaz gövde\n✔ Ex tb → Toz korumalı tasarım\n✔ IP6X → Toz girişine karşı tam sızdırmazlık\n\nGövdede Kullanılan Hammadde: Alüminyum ETIAL 140\nKumanda Elemanları (Opsiyonlar):\n2/4/6 yönlü vinç yön butonları\nMandallı veya yay geri dönüşlü buton\nAcil stop\nSinyal lambası seçenekleri\nOpsiyonel kilitlemeli kontrol elemanları",
  "applications": [
   "Endüstriyel tesisler",
   "Petrol & gaz sahaları",
   "Kimya üretim alanları",
   "Depolama tesisleri",
   "Tehlikeli üretim hatları"
  ],
  "specs": [
   {
    "label": "ATEX Markalaması",
    "value": "II 2G Ex db IIB+H2 T6 Gb / II 2D Ex tb IIIC T85°C Db IP6X"
   },
   {
    "label": "Gövdede Kullanılan Hammadde",
    "value": "Alüminyum ETIAL 140"
   },
   {
    "label": "Kumanda Elemanları (Opsiyonlar)",
    "value": "2/4/6 yönlü vinç yön butonları, Mandallı veya yay geri dönüşlü buton, Acil stop, Sinyal lambası seçenekleri, Opsiyonel kilitlemeli kontrol elemanları"
   }
  ],
  "tables": []
 },
 "exproof-aluminyum-buat-kutusu": {
  "name": "Exproof Alüminyum Buat Kutusu",
  "zone": "1",
  "image": "/products/exproof/exproof-aluminyum-buat-kutusu.png",
  "summary": "Exproof alüminyum buat kutusu, patlayıcı gaz ve toz içeren tehlikeli bölgelerde elektrik bağlantılarını güvenli şekilde gerçekleştirmek için tasarlanmış hafif ve dayanıklı bir muhafaza çözümüdür.",
  "description": "Exproof alüminyum buat kutusu, patlayıcı gaz ve toz içeren tehlikeli bölgelerde elektrik bağlantılarını güvenli şekilde gerçekleştirmek için tasarlanmış hafif ve dayanıklı bir muhafaza çözümüdür. Zone 1 sınıfı tehlikeli alanlarda kullanılabilir ve ATEX uyumlu yapısı sayesinde endüstriyel tesislerde güvenli kablo dağıtımı sağlar.\n\nAlüminyum gövde, yüksek korozyon direnci ve hafiflik avantajı sunar. Yüzey yapısı darbeye, titreşime ve dış ortam etkilerine karşı dayanıklıdır. Çeşitli ölçü alternatifleri ile pano geçişi, saha bağlantıları, motor çıkışları ve exproof ekipman ara bağlantılarında geniş kullanım alanı sunar.",
  "applications": [],
  "specs": [
   {
    "label": "Kullanım Sahası",
    "value": "Zone 1 tehlikeli gaz ortamları"
   },
   {
    "label": "Markalama",
    "value": "II 2G Ex eb IIC T6 Gb II 2D Ex tb IIIC T85°C Db→ Kıvılcım güvenlikli (Ex eb) ve toz korumalı (Ex tb) yapısı ile yüksek güvenlik sağlar."
   },
   {
    "label": "Standartlar",
    "value": "EN IEC 60079-0, EN IEC 60079-7, EN IEC 60079-31→ Patlayıcı ortamlarda kullanılan elektrikli ekipmanlar için uluslararası güvenlik standartlarına uygundur."
   },
   {
    "label": "Gövde Yapısı",
    "value": "Alüminyum ETIAL serisi döküm gövde→ Hafif, sağlam ve uzun ömürlü kullanım sağlar."
   },
   {
    "label": "",
    "value": "Dış ortam koşullarına, nem ve toza karşı yüksek seviyede dayanım sunar."
   },
   {
    "label": "",
    "value": "Geniş ölçü seçenekleri sayesinde her türlü saha bağlantı ihtiyacına uyum sağlar."
   }
  ],
  "tables": [
   {
    "caption": "Buat Kutusu Ölçü Seçenekleri",
    "columns": [
     "Ölçü",
     "Özellik"
    ],
    "rows": [
     [
      "80x170x60",
      "ALÜMİNYUM BUAT SIĞ GÖVDELİ EX-PROOF"
     ],
     [
      "100x130x73",
      "ALÜMİNYUM BUAT EX-PROOF"
     ],
     [
      "130x130x90",
      "ALÜMİNYUM BUAT EX-PROOF"
     ],
     [
      "160x160x90",
      "ALÜMİNYUM BUAT EX-PROOF"
     ],
     [
      "190x250x90",
      "ALÜMİNYUM BUAT EX-PROOF"
     ],
     [
      "250x250x110",
      "ALÜMİNYUM BUAT EX-PROOF"
     ],
     [
      "310x400x140",
      "ALÜMİNYUM BUAT EX-PROOF"
     ],
     [
      "180x180x100",
      "ALÜMİNYUM BUAT EX-PROOF"
     ],
     [
      "100x100x90",
      "ALÜMİNYUM BUAT DERİN KAPAKLI EX-PROOF"
     ]
    ]
   }
  ]
 },
 "exproof-buat-kutusu": {
  "name": "Exproof Buat Kutusu",
  "zone": "1",
  "image": "/products/exproof/exproof-buat-kutusu.png",
  "summary": "Exproof buat kutusu, Zone 1 ve Zone 2 tehlikeli bölgelerde elektrik bağlantı noktalarını güvenli şekilde birleştirmek için tasarlanmış alevsızdırmaz bir bağlantı kutusudur.",
  "description": "Exproof buat kutusu, Zone 1 ve Zone 2 tehlikeli bölgelerde elektrik bağlantı noktalarını güvenli şekilde birleştirmek için tasarlanmış alevsızdırmaz bir bağlantı kutusudur. Güçlü ETIAL 140 alüminyum gövdesi, mekanik darbelere, kimyasal etkilere ve zorlu çevre koşullarına karşı dayanıklıdır. İçerisinde O-ring contası bulunan yapı, IP66 sızdırmazlık seviyesi sayesinde toz ve su girişine tamamen kapalıdır.\n\nEndüstriyel tesislerde kablo birleşim noktalarının güvenliğini sağlamak için üretilen GUF serisi, petrol & gaz tesisleri, kimya fabrikaları, rafineriler, depolama alanları ve tüm tehlikeli sahalarda uzun ömürlü ve güvenilir kullanım sunar.",
  "applications": [],
  "specs": [
   {
    "label": "",
    "value": "Exproof buat kutusu, Zone 1 ve Zone 2 tehlikeli bölgelerde elektrik bağlantı noktalarını güvenli şekilde birleştirmek için tasarlanmış alevsızdırmaz bir bağlantı kutusudur. Güçlü ETIAL 140 alüminyum gövdesi, mekanik darbelere, kimyasal etkilere ve zorlu çevre koşullarına karşı dayanıklıdır. İçerisinde O-ring contası bulunan yapı, IP66 sızdırmazlık seviyesi sayesinde toz ve su girişine tamamen kapalıdır."
   },
   {
    "label": "",
    "value": "Endüstriyel tesislerde kablo birleşim noktalarının güvenliğini sağlamak için üretilen GUF serisi, petrol & gaz tesisleri, kimya fabrikaları, rafineriler, depolama alanları ve tüm tehlikeli sahalarda uzun ömürlü ve güvenilir kullanım sunar."
   }
  ],
  "tables": [
   {
    "caption": "Teknik Özellikler",
    "columns": [
     "Özellik",
     "Değer"
    ],
    "rows": [
     [
      "Kullanım Sahası",
      "Zone 1-2"
     ],
     [
      "Markalama",
      "II 2G Ex d IIB+H2 T6 Gb"
     ],
     [
      "",
      "II 2D Ex tb IIIC T85ºC Db IP66"
     ]
    ]
   },
   {
    "caption": "GUF Serisi – Ölçüler (mm)",
    "columns": [
     "Model",
     "Ağırlık (kg)",
     "Ölçüler — A",
     "Ölçüler — B",
     "Ölçüler — C",
     "Ölçüler — E",
     "Ölçüler — ØF",
     "Ø — ØG",
     "Ø — NPT",
     "H",
     "Giriş — METRIC",
     "Giriş — İç / In",
     "J",
     "Kmax.",
     "M",
     "ØN",
     "P",
     "R",
     "S",
     "ØT",
     "X",
     "Y",
     "ØZ",
     "Topraklama — Dış / Out",
     "Topraklama"
    ],
    "rows": [
     [
      "GUF.14",
      "0.33",
      "90",
      "90",
      "61",
      "75",
      "60",
      "30",
      "15",
      "1/2″",
      "M20×1.5",
      "7",
      "25",
      "42",
      "48",
      "18",
      "10",
      "9",
      "M3",
      "10",
      "70",
      "45",
      "7",
      "M4",
      "M6"
     ],
     [
      "GUF.26",
      "0.80",
      "133",
      "133",
      "87",
      "112",
      "87",
      "36",
      "30",
      "3/4″",
      "M25×1.5",
      "10",
      "35",
      "60",
      "76",
      "25",
      "10",
      "22",
      "M3",
      "16",
      "105",
      "65",
      "9",
      "M4",
      "M6"
     ],
     [
      "GUF.36",
      "0.85",
      "133",
      "133",
      "97",
      "112",
      "87",
      "44",
      "35",
      "1″",
      "M32×1.5",
      "10",
      "35",
      "70",
      "76",
      "25",
      "10",
      "22",
      "M3",
      "16",
      "105",
      "65",
      "9",
      "M4",
      "M6"
     ],
     [
      "GUF.47",
      "1.20",
      "161",
      "161",
      "102",
      "138",
      "115",
      "55",
      "35",
      "1 1/4″",
      "M40×1.5",
      "10",
      "44",
      "66",
      "102",
      "70",
      "16",
      "70",
      "M6",
      "16",
      "130",
      "90",
      "9",
      "M4",
      "M8"
     ],
     [
      "GUF.57",
      "1.90",
      "161",
      "161",
      "107",
      "138",
      "115",
      "58",
      "39",
      "1 1/2″",
      "M50×1.5",
      "10",
      "44",
      "71",
      "102",
      "70",
      "16",
      "70",
      "M6",
      "16",
      "130",
      "90",
      "9",
      "M4",
      "M8"
     ]
    ]
   }
  ]
 },
 "exproof-buat-kutusu-ii": {
  "name": "Exproof Buat Kutusu II",
  "zone": "1",
  "image": "/products/exproof/exproof-buat-kutusu-ii.png",
  "summary": "Exproof GUB serisi buat kutuları, patlayıcı gaz ve toz ortamlarında elektrik bağlantı noktalarının güvenli bir şekilde korunması için tasarlanmış ağır hizmet tipi bağlantı kutularıdır.",
  "description": "Exproof GUB serisi buat kutuları, patlayıcı gaz ve toz ortamlarında elektrik bağlantı noktalarının güvenli bir şekilde korunması için tasarlanmış ağır hizmet tipi bağlantı kutularıdır. Gövdesi yüksek dayanımlı ETIAL 140 alüminyumdan üretilmiştir ve tüm modeller O-ring conta ile donatılarak IP66 seviyesinde tam sızdırmazlık sağlar.\n\nGUB serisi; kablo giriş sayısı, terminal kapasitesi, kablo çapı ve iç hacim açısından geniş bir seçenek yelpazesi sunar. Bu nedenle petrol & gaz tesisleri, kimya fabrikaları, enerji santralleri, depolama alanları, offshore platformlar ve Zone 1–2 tehlikeli bölgelerde kullanılan ekipmanlar için ideal bir bağlantı çözümüdür.\n\nModel seçenekleri; 50A’dan 225A’e kadar akım taşıma kapasitesi, çeşitli terminal kombinasyonları ve çoklu kablo giriş uyumluluğu ile farklı saha ihtiyaçlarını karşılayacak şekilde optimize edilmiştir.",
  "applications": [],
  "specs": [
   {
    "label": "",
    "value": "GUB serisi buat kutuları, ATEX standartlarına uygun olarak II 2G Ex d IIB+H2 T6 Gb ve II 2D Ex tb IIIC T85°C Db IP66 markalamasına sahiptir. Bu sertifikasyon, ürünün hem patlayıcı gaz ortamlarında (IIB + H₂ grubu) hem de patlayıcı toz ortamlarında güvenle kullanılabileceğini gösterir."
   },
   {
    "label": "",
    "value": "Ürünler, alev sızdırmaz gövdesi sayesinde iç devrelerde oluşabilecek ark veya kıvılcımın dış atmosfere geçişini engeller. NPT ve metrik kablo girişleri, yüzeylere açılabilecek maksimum giriş sayısıyla birleştiğinde sahada yüksek esneklik sağlar. Her modelde terminal düzeni farklı olup kablo kesiti ve akım kapasitesine göre optimize edilmiştir."
   }
  ],
  "tables": [
   {
    "columns": [
     "Model",
     "Ağırlık (kg) Weight",
     "Giriş / Entry — NPT",
     "Giriş / Entry — Metric",
     "Max. Akım Max. Limited Current (A)",
     "Max. Giriş Kablosu Kesiti Max. Cable For Entry (mm²)",
     "Max. Klemens Sayısı Max. No. of Terminals (mm²)",
     "Max. Kablo Çapı Max. Cable Diameter (mm)",
     "Montaj Alanı Montage Area — X",
     "Montaj Alanı Montage Area — Y"
    ],
    "rows": [
     [
      "GUB.00",
      "2.72",
      "4x",
      "1 1/2” — M50x1.5",
      "50",
      "4×10",
      "4×10 + 6×4",
      "Ø42",
      "70",
      "70"
     ],
     [
      "GUB.01",
      "3.70",
      "4x",
      "1 1/2” — M50x1.5",
      "50",
      "4×10",
      "4×10 + 6×4",
      "Ø42",
      "95",
      "95"
     ],
     [
      "GUB.02",
      "5.50",
      "—",
      "—",
      "75",
      "4×16",
      "4×16 + 6×10",
      "Ø42",
      "115",
      "115"
     ],
     [
      "GUB.03",
      "6.40",
      "8x",
      "2” — M60x1.5",
      "100",
      "4×25",
      "4×35 + 4×16",
      "Ø50",
      "140",
      "140"
     ],
     [
      "GUB.03-C",
      "6.40",
      "8x",
      "2” — M60x1.5",
      "100",
      "4×25",
      "4×35 + 4×16",
      "Ø50",
      "140",
      "140"
     ],
     [
      "GUB.04",
      "12.50",
      "8x",
      "2 1/2” — M75x1.5",
      "145",
      "4×50",
      "4×50 + 4×35",
      "Ø62",
      "180",
      "170"
     ],
     [
      "GUB.05",
      "22.50",
      "4x",
      "3” — M90x2",
      "185",
      "4×70",
      "4×70 + 4×35",
      "Ø75",
      "210",
      "220"
     ],
     [
      "GUB.06",
      "38.90",
      "8x",
      "3” — M90x2",
      "225",
      "4×95",
      "4×95 + 4×50",
      "Ø75",
      "236",
      "240"
     ]
    ]
   }
  ]
 },
 "exproof-kombinasyon-fis-priz-kutusu": {
  "name": "Exproof Kombinasyon Fiş & Priz Kutusu",
  "zone": "1",
  "image": "/products/exproof/exproof-kombinasyon-fis-priz-kutusu.png",
  "summary": "Exproof kombinasyon fiş ve priz kutuları, patlayıcı gaz ve toz içeren tehlikeli alanlarda güvenli enerji dağıtımı ve bağlantısı sağlamak amacıyla tasarlanmış endüstriyel güç çözümleridir.",
  "description": "Exproof kombinasyon fiş ve priz kutuları, patlayıcı gaz ve toz içeren tehlikeli alanlarda güvenli enerji dağıtımı ve bağlantısı sağlamak amacıyla tasarlanmış endüstriyel güç çözümleridir. Zone 1–2 ve Zone 21–22 kullanım alanlarına uygun olan bu kutular, aynı gövde üzerinde birden fazla priz, fiş, sigorta veya anahtar kombinasyonunun güvenli şekilde bir araya getirilmesine olanak tanır.\n\nAlevsızdırmaz (Ex db) gövdesi, darbelere ve kimyasallara dayanıklı yapısı ve IP65 seviyesindeki sızdırmazlığı sayesinde zorlu çevre koşullarında uzun süreli, güvenilir performans sağlar. Kimya tesisleri, petrol & gaz istasyonları, boya üretim alanları, dolum üniteleri ve tüm tehlikeli sahalarda enerji bağlantısı için ideal çözümdür.\n\nExproof kombinasyon fiş & priz kutusu, ATEX sertifikalı yapısıyla hem gaz hem de toz grubu tehlikeli ortamlarda güvenli kullanım sunar.\n\nMarkalama:\n• II 2G Ex db IIC T6 Gb\n• II 2D Ex tb IIIC T65°C Db IP65\n\nBu markalama; ürünün alevsızdırmaz yapıda olduğunu, yüksek endüstriyel koruma seviyesine sahip olduğunu, maksimum yüzey sıcaklığının T6 sınıfına uygun olduğunu ve IP65 seviyesinde toz & su dayanımı sunduğunu gösterir.\n\nKutu içerisine yerleştirilebilecek priz ve fiş seçenekleri uygulamaya bağlı olarak değişir; 16A, 32A veya endüstriyel priz yapıları ile sigorta, buton veya koruma ekipmanları birlikte kombine edilerek özel çözümler oluşturulabilir. Gövde, maksimum güvenlik ve uzun ömür için yüksek dayanımlı metal alaşımlardan üretilmiştir.",
  "applications": [
   "Kimya tesisleri",
   "Petrol & gaz istasyonları",
   "Boya üretim alanları",
   "Dolum üniteleri",
   "Tüm tehlikeli sahalar"
  ],
  "specs": [
   {
    "label": "Kullanım Sahası",
    "value": "Zone 1-2-21-22"
   },
   {
    "label": "Markalama",
    "value": "II 2G Ex db IIC T6 Gb\nII 2D Ex tb IIIC T65°C Db IP65"
   }
  ],
  "tables": []
 },
 "exproof-tekli-fis-priz": {
  "name": "Exproof Tekli Fiş & Priz",
  "zone": "1",
  "image": "/products/exproof/exproof-tekli-fis-priz.png",
  "summary": "Exproof tekli fiş & priz, tehlikeli bölgelerde güvenli enerji bağlantısı sağlamak için tasarlanmış endüstriyel güç ekipmanıdır.",
  "description": "Exproof tekli fiş & priz, tehlikeli bölgelerde güvenli enerji bağlantısı sağlamak için tasarlanmış endüstriyel güç ekipmanıdır. Alev sızdırmaz (Ex db) yapısı sayesinde Zone 1–2 ve toz grubu Zone 21–22 sınıflandırmalarına uygun olarak çalışır. Gövde tamamen metal yapıda olup darbe, titreşim, kimyasal etki ve zorlu çevresel koşullara dayanacak şekilde üretilmiştir.\n\nÜrün, fiş-priz bağlantısının güvenli ve kontrollü yapılmasını sağlar. Özel kilitleme mekanizması; fiş takılıyken kapağın kapanmasına, enerji altındayken fişin çıkartılamamasına olanak tanır. Böylece operatör güvenliği maksimum seviy eye çıkarılır. Petrol ve gaz sahaları, kimya tesisleri, depolama alanları, dolum istasyonları, boya üretim tesisleri ve tüm tehlikeli endüstriyel bölgelerde kullanılmak için ideal bir çözümdür.\n\nExproof fiş & priz ünitesi, ATEX standartlarına uygun olarak II 2G Ex db IIC T6 Gb ve II 2D Ex tb IIIC T65°C Db IP65 işaretlemeleriyle sertifikalandırılmıştır.\n\nBu yapı:\n\nGaz Grubu IIC → Hidrojen dahil en tehlikeli gaz gruplarında kullanılabilir\n\nT6 Isı Sınıfı → Maksimum yüzey sıcaklığı 85°C altında kalır\n\nIP65 Koruma Sınıfı → Toz ve su girişine karşı tam koruma\n\nEx db Yapısı → İç ark/kıvılcımların dış ortama sızmasını engeller\n\nFarklı akım kapasitelerine (16A – 32A – 63A – 125A) uyumlu modeller mevcuttur. Fiş ve priz teması gümüş kaplama kontaklarla güçlendirilmiş olup uzun ömürlü, düşük dirençli bir bağlantı sağlar. Kilitli fiş-priz yapısı kullanıcı hatalarını engelleyerek güvenli çalışma ortamı oluşturur.",
  "applications": [
   "Petrol ve gaz sahaları",
   "Kimya tesisleri",
   "Depolama alanları",
   "Dolum istasyonları",
   "Boya üretim tesisleri",
   "Tüm tehlikeli endüstriyel bölgeler"
  ],
  "specs": [],
  "tables": [
   {
    "columns": [
     "Model",
     "Ağırlık (kg)\n\nWeight",
     "Güç Wattage",
     "Gövde Tipi\n\nBody Type",
     "A",
     "B",
     "C",
     "D",
     "E",
     "ØF (NPT)",
     "G (METRIC)",
     "H",
     "J",
     "K",
     "L",
     "M",
     "N",
     "O",
     "P",
     "R",
     "S"
    ],
    "rows": [
     [
      "FSQC.11",
      "2.60",
      "1x10A",
      "1",
      "165",
      "104",
      "114",
      "60",
      "110",
      "3/4”",
      "M25x1.5",
      "9",
      "27",
      "50",
      "141",
      "75",
      "66",
      "60",
      "47",
      "27",
      "66",
      "32"
     ],
     [
      "FSQC.21",
      "4.00",
      "1x20A",
      "1",
      "195",
      "115",
      "135",
      "60",
      "123",
      "3/4”",
      "M25x1.5",
      "9",
      "25",
      "56",
      "210",
      "94",
      "85",
      "71",
      "62",
      "25",
      "84",
      "35"
     ],
     [
      "FSQC.23",
      "3.50",
      "3x20A",
      "1",
      "195",
      "130",
      "132",
      "60",
      "123",
      "3/4”",
      "M25x1.5",
      "9",
      "25",
      "56",
      "210",
      "94",
      "85",
      "71",
      "62",
      "25",
      "84",
      "35"
     ],
     [
      "FSQC.31",
      "4.50",
      "1x32A",
      "1",
      "260",
      "162",
      "168",
      "100",
      "155",
      "3/4”",
      "M25x1.5",
      "9",
      "48",
      "71",
      "229",
      "113",
      "105",
      "93",
      "70",
      "34",
      "105",
      "43"
     ],
     [
      "FSQC.33",
      "4.50",
      "3x32A",
      "1",
      "260",
      "162",
      "168",
      "100",
      "155",
      "3/4”",
      "M25x1.5",
      "9",
      "48",
      "71",
      "229",
      "113",
      "105",
      "93",
      "70",
      "34",
      "105",
      "43"
     ],
     [
      "FSQC.43",
      "5.50",
      "3x40A",
      "2",
      "343",
      "223",
      "227",
      "85",
      "245",
      "1”",
      "M32x1.5",
      "10",
      "87",
      "175",
      "260",
      "122",
      "110",
      "100",
      "78",
      "40",
      "110",
      "43"
     ],
     [
      "FSQC.53",
      "6.70",
      "3x63A",
      "2",
      "343",
      "223",
      "227",
      "85",
      "245",
      "1”",
      "M32x1.5",
      "10",
      "87",
      "175",
      "260",
      "122",
      "110",
      "100",
      "78",
      "40",
      "110",
      "43"
     ]
    ]
   }
  ]
 },
 "exproof-elektrik-anahtari": {
  "name": "Exproof Elektrik Anahtarı",
  "zone": "1",
  "image": "/products/exproof/exproof-elektrik-anahtari.png",
  "summary": "Exproof elektrik anahtarları, patlayıcı gaz ve toz içeren tehlikeli ortamlarda güvenli enerji kontrolü sağlamak üzere tasarlanmıştır.",
  "description": "Exproof elektrik anahtarları, patlayıcı gaz ve toz içeren tehlikeli ortamlarda güvenli enerji kontrolü sağlamak üzere tasarlanmıştır. ATEX sertifikasına sahip olan EFSC serisi, endüstriyel tesislerde aç-kapa, kutup değiştirici veya komütatör gibi farklı anahtarlama işlemleri için güvenilir bir çözüm sunar. Yüksek dayanımlı ETIAL 140 alüminyum gövdesi dış darbelere karşı dirençlidir ve IP koruma yapısıyla toz ve su girişini engeller.\n\nKimya, petrol, doğalgaz, rafineri, boya tesisleri ve dış saha uygulamaları için ideal bir kullanım sunar.",
  "applications": [],
  "specs": [
   {
    "label": "",
    "value": "EFSC serisi exproof elektrik anahtarları, Zone 1-2 ile Zone 21-22 tehlikeli bölgelerde kullanılmak üzere tasarlanmış olup, Ex db koruma tipiyle iç kıvılcımın dış atmosfere geçişini engeller. Gövdede kullanılan ETIAL 140 alüminyum, yüksek mekanik dayanım ve uzun ömür sağlar. Ürün 1x20A’dan 3x32A’ya kadar çeşitli güç seçenekleri sunar. Anahtar fonksiyonları aç/kapa, kutup değiştirici, yaylı kutup değiştirici ve komütatör olarak konfigüre edilebilir. Tüm modeller 3/4” NPT veya M25x1.5 metrik giriş seçeneklerine sahiptir."
   }
  ],
  "tables": [
   {
    "caption": "Exproof Elektrik Anahtarı – Ölçü Tablosu",
    "columns": [
     "Model",
     "Ölçüler (mm) — A",
     "Ölçüler (mm) — B",
     "Ölçüler (mm) — C",
     "Ölçüler (mm) — D",
     "Ölçüler (mm) — E",
     "Ölçüler (mm) — F",
     "Ölçüler (mm) — G",
     "Ölçüler (mm) — H",
     "Ölçüler (mm) — Ø"
    ],
    "rows": [
     [
      "ADA.21",
      "150.50",
      "130",
      "60",
      "105",
      "118",
      "19",
      "15.50",
      "26",
      "7.50"
     ],
     [
      "ADA.22",
      "150.50",
      "130",
      "60",
      "105",
      "118",
      "19",
      "15.50",
      "26",
      "7.50"
     ],
     [
      "ADA.23",
      "150.50",
      "130",
      "60",
      "105",
      "118",
      "19",
      "3.00",
      "26",
      "7.50"
     ],
     [
      "ADA.21-A",
      "150.50",
      "130",
      "60",
      "105",
      "118",
      "19",
      "15.50",
      "26",
      "7.50"
     ],
     [
      "ADA.22-A",
      "150.50",
      "130",
      "60",
      "105",
      "118",
      "19",
      "3.00",
      "26",
      "7.50"
     ],
     [
      "ADA.21-K",
      "150.50",
      "130",
      "60",
      "105",
      "118",
      "19",
      "15.50",
      "26",
      "7.50"
     ],
     [
      "ADA.21-V",
      "150.50",
      "130",
      "60",
      "105",
      "118",
      "19",
      "15.50",
      "26",
      "7.50"
     ],
     [
      "ADA.21-Y",
      "150.50",
      "130",
      "60",
      "105",
      "118",
      "19",
      "15.50",
      "26",
      "7.50"
     ],
     [
      "ADA.31",
      "191.50",
      "184",
      "65",
      "162",
      "172",
      "33",
      "42.00",
      "27",
      "9.00"
     ],
     [
      "ADA.32",
      "191.50",
      "184",
      "65",
      "162",
      "172",
      "33",
      "42.00",
      "27",
      "9.00"
     ],
     [
      "ADA.33",
      "191.50",
      "184",
      "65",
      "162",
      "172",
      "33",
      "29.00",
      "27",
      "9.00"
     ]
    ]
   },
   {
    "caption": "Exproof Elektrik Anahtarı – Teknik Bilgiler",
    "columns": [
     "Model",
     "Ağırlık (kg)",
     "Güç",
     "Açıklama",
     "Giriş (NPT)",
     "Giriş (METRIC)"
    ],
    "rows": [
     [
      "ADA.21",
      "1.40",
      "1×20A",
      "Aç/Kapa – On/Off",
      "3/4″",
      "M25×1.5"
     ],
     [
      "ADA.22",
      "1.40",
      "2×20A",
      "Aç/Kapa – On/Off",
      "3/4″",
      "M25×1.5"
     ],
     [
      "ADA.23",
      "1.40",
      "3×20A",
      "Aç/Kapa – On/Off",
      "3/4″",
      "M25×1.5"
     ],
     [
      "ADA.31",
      "3.10",
      "1×32A",
      "Aç/Kapa – On/Off",
      "3/4″",
      "M25×1.5"
     ],
     [
      "ADA.21-A",
      "1.40",
      "1×20A",
      "Kutup Değiştirici",
      "3/4″",
      "M25×1.5"
     ],
     [
      "ADA.21-V",
      "1.40",
      "1×20A",
      "Vaviyen – 2 Step",
      "3/4″",
      "M25×1.5"
     ],
     [
      "ADA.21-Y",
      "1.40",
      "1×20A",
      "Yaylı Kutup Değiştirici",
      "3/4″",
      "M25×1.5"
     ]
    ]
   }
  ]
 },
 "exproof-acil-stop-butonu": {
  "name": "Exproof Acil Stop Butonu",
  "zone": "1",
  "image": "/products/exproof/exproof-acil-stop-butonu.png",
  "summary": "Exproof acil stop butonu, patlayıcı gaz ve toz ortamlarında çalışan endüstriyel tesislerde acil durum müdahalesi için tasarlanmış güvenli bir kontrol ekipmanıdır.",
  "description": "Exproof acil stop butonu, patlayıcı gaz ve toz ortamlarında çalışan endüstriyel tesislerde acil durum müdahalesi için tasarlanmış güvenli bir kontrol ekipmanıdır. Ürün, Zone 1-2-21-22 kullanım alanlarına uygun olarak üretilmiş olup ani durdurma gerektiren proseslerde operatör güvenliğini artırır. Yüksek dayanımlı gövdesi, Ex db koruma tipi ve IP65 sızdırmazlık seviyesi sayesinde zorlu dış saha koşullarında uzun süreli kullanım sunar. Kilitli ve kilitsiz model seçenekleri ile farklı proses ihtiyaçlarına uyum sağlar.\n\nTeknik Özellikler\n\nExproof acil stop butonu, patlayıcı gaz ve toz ortamlarında çalışan endüstriyel tesislerde acil durum müdahalesi için tasarlanmış güvenli bir kontrol ekipmanıdır. Ürün, Zone 1-2-21-22 kullanım alanlarına uygun olarak üretilmiş olup ani durdurma gerektiren proseslerde operatör güvenliğini artırır. Yüksek dayanımlı gövdesi, Ex db koruma tipi ve IP65 sızdırmazlık seviyesi sayesinde zorlu dış saha koşullarında uzun süreli kullanım sunar. Kilitli ve kilitsiz model seçenekleri ile farklı proses ihtiyaçlarına uyum sağlar.",
  "applications": [],
  "specs": [
   {
    "label": "Kullanım Sahası",
    "value": "Zone 1 – 2 – 21 – 22"
   },
   {
    "label": "Markalama",
    "value": "II 2G Ex db IIC T6 Gb / II 2D Ex tb IIIC T65° Db, IP65"
   }
  ],
  "tables": [
   {
    "columns": [
     "Özellik",
     "Değer"
    ],
    "rows": [
     [
      "Kullanım Sahası",
      "Zone 1 – 2 – 21 – 22"
     ],
     [
      "Markalama",
      "II 2G Ex db IIC T6 Gb / II 2D Ex tb IIIC T65° Db, IP65"
     ]
    ]
   },
   {
    "columns": [
     "Ürün Tipi Product",
     "Kapak Düzeni / Order On Cover",
     "H (mm)"
    ],
    "rows": [
     [
      "0",
      "Potansiyometre / Potentiometer",
      "108"
     ],
     [
      "1",
      "Start Butonu / Start Button",
      "115"
     ],
     [
      "2",
      "Stop Butonu / Stop Button",
      "115"
     ],
     [
      "3",
      "Acil Stop Butonu / Emergency Stop Button",
      "146"
     ],
     [
      "3A",
      "Kilitli Acil Stop Butonu / Emergency Stop Button With Lock",
      "146"
     ],
     [
      "4",
      "Kırmızı Sinyal / Red Signal Lamp",
      "110"
     ],
     [
      "5",
      "Yeşil Sinyal / Green Signal Lamp",
      "110"
     ]
    ]
   }
  ]
 },
 "exproof-camli-yangin-butonu-cekic-ile-zone-1": {
  "name": "Exproof Camlı Yangın Butonu (Çekiç ile) Zone-1",
  "zone": "1",
  "image": "/products/exproof/exproof-camli-yangin-butonu-cekic-ile-zone-1.png",
  "summary": "Exproof camlı yangın butonu, patlayıcı gaz ve toz ortamlarında acil durum alarmı vermek için tasarlanmış güvenli ve dayanıklı bir kontrol ekipmanıdır.",
  "description": "Exproof camlı yangın butonu, patlayıcı gaz ve toz ortamlarında acil durum alarmı vermek için tasarlanmış güvenli ve dayanıklı bir kontrol ekipmanıdır. ATEX sertifikalı yapısı sayesinde Zone 1, Zone 2, Zone 21 ve Zone 22 tehlikeli bölgelerde kullanılabilir. Alevsızdırmaz (Ex db) koruma tipi, buton içinde oluşabilecek kıvılcımın dış ortama geçmesini engelleyerek yüksek güvenlik sağlar.\n\nÜrün, kırılabilir cam koruma yapısıyla acil durumda hızlı aktivasyon sunar ve alarm sistemine anında sinyal gönderir. Kimya tesisleri, rafineriler, gaz dolum tesisleri, boya depoları, endüstriyel üretim sahaları ve offshore platform gibi riskli ortamlarda güvenilir performans sağlar.",
  "applications": [],
  "specs": [
   {
    "label": "",
    "value": "Exproof camlı yangın butonu, darbe dayanımı yüksek bir gövdeye ve IP65 koruma sınıfına sahiptir. Bu yapısı sayesinde yağmur, toz, nem ve kimyasal ortamlarda sorunsuz çalışır."
   },
   {
    "label": "",
    "value": "ATEX markalaması:II 2G Ex db IIC T6 GbII 2D Ex tb IIIC T65°C Db IP65"
   },
   {
    "label": "",
    "value": "Bu sınıflandırma; ürünün hem gaz (IIC) hem de toz ortamlarında kullanılabileceğini, maksimum yüzey sıcaklığının T6 (85°C) güvenlik seviyesinde olduğunu ve yüksek sızdırmazlık gereksinimlerini karşıladığını gösterir."
   },
   {
    "label": "",
    "value": "Kırılabilir cam yüzey, acil durumlarda operatör tarafından kolay ve hızlı aktivasyon sağlar. Mekanizma darbe sonrası güvenilir bir elektriksel tetikleme oluşturur. Farklı alarm sistemleriyle uyumlu kontak yapısı sayesinde endüstriyel tesislere entegrasyonu kolaydır."
   }
  ],
  "tables": []
 },
 "exproof-limit-switch": {
  "name": "Exproof Limit Switch",
  "zone": "1",
  "image": "/products/exproof/exproof-limit-switch.png",
  "summary": "Exproof Limit Switch, patlayıcı gaz ve toz ortamlarında mekanik hareketin güvenli şekilde algılanması için tasarlanmış alev sızdırmaz (Ex d) tip endüstriyel konum şalteridir.",
  "description": "Exproof Limit Switch, patlayıcı gaz ve toz ortamlarında mekanik hareketin güvenli şekilde algılanması için tasarlanmış alev sızdırmaz (Ex d) tip endüstriyel konum şalteridir. Özellikle vana pozisyonu, kapak, sürgü, aktüatör ve mekanik ekipman hareketlerinin izlenmesi gereken Ex bölgelerde güvenli sinyal üretir.\n\nFL serisi gövde yapısı, alüminyum ETIAL 140 döküm muhafaza ve Ex d alev sızdırmazlık teknolojisi ile iç ortamda oluşabilecek ark veya kıvılcımın dış ortama ulaşmasını tamamen engeller. Zone 1 ve Zone 2 bölgelerinde, IIB ve IIC gaz gruplarında T6 sıcaklık sınıfında güvenli çalışır.\n\nPetrokimya tesisleri, rafineriler, LPG – LNG sahaları, kimya tesisleri, boya hatları, gaz istasyonları ve yanıcı ortamların bulunduğu tüm otomasyon sistemlerinde güvenle kullanılabilir. Yatay veya dikey montaj seçenekleri sayesinde farklı mekanik düzenlere uyum sağlar.\n\nTeknik Özellikler\n\nExproof Limit Switch, Ex d IIB / IIC T6 sınıflandırmasına sahiptir. Bu yapı, cihazın içerisinde oluşabilecek elektriksel ark veya kıvılcımın gövde dışına çıkmasını önleyerek patlayıcı ortamda güvenli çalışmasını sağlar. IP65 koruma sınıfı sayesinde toz ve su sıçramalarına karşı tam koruma sunar.\n\nGövde malzemesi olarak kullanılan Alüminyum ETIAL 140, hem yüksek mekanik dayanım hem de mükemmel ısı dağılımı sağlar. Bu sayede cihaz yüksek ortam sıcaklıklarında bile güvenli şekilde çalışır.\n\nÜrün EN 60079-0, EN 60079-1 ve EN 60079-31 standartlarına uygun olarak üretilmiş ve TSE 14.31.35-EX/173 sertifikası ile belgelendirilmiştir. Zone 1 ve Zone 2 alanlarında gaz ve toz patlama riski bulunan tesislerde kullanılabilir.\n\nFarklı bağlantı dişleri (1/2″ ve 3/4″) ile vana, aktüatör ve saha ekipmanlarına doğrudan bağlanabilir. Yatay ve dikey tip gövde alternatifleri farklı montaj ihtiyaçlarına uyum sağlar.",
  "applications": [
   "Petrokimya tesisleri",
   "Rafineriler",
   "LPG – LNG sahaları",
   "Kimya tesisleri",
   "Boya hatları",
   "Gaz istasyonları",
   "Yanıcı ortamların bulunduğu tüm otomasyon sistemleri"
  ],
  "specs": [
   {
    "label": "Sınıflandırma",
    "value": "Ex d IIB / IIC T6"
   },
   {
    "label": "Koruma Sınıfı",
    "value": "IP65"
   },
   {
    "label": "Patlayıcı Bölge",
    "value": "Zone 1 – Zone 2"
   },
   {
    "label": "Standartlar",
    "value": "EN 60079-0, EN 60079-1, EN 60079-31"
   },
   {
    "label": "Sertifika",
    "value": "TSE 14.31.35-EX/173"
   },
   {
    "label": "Gövde Malzemesi",
    "value": "Alüminyum ETIAL 140"
   },
   {
    "label": "Koruma Tipi",
    "value": "Ex d (Alev Sızdırmaz)"
   },
   {
    "label": "ATEX İşareti",
    "value": "Ex d IIB / IIC T6"
   },
   {
    "label": "Bağlantı Dişi",
    "value": "1/2” – 3/4”"
   }
  ],
  "tables": [
   {
    "columns": [
     "Özellik",
     "Değer"
    ],
    "rows": [
     [
      "Sınıflandırma",
      "Ex d IIB / IIC T6"
     ],
     [
      "Koruma Sınıfı",
      "IP65"
     ],
     [
      "Patlayıcı Bölge",
      "Zone 1 – Zone 2"
     ],
     [
      "Standartlar",
      "EN 60079-0, EN 60079-1, EN 60079-31"
     ],
     [
      "Sertifika",
      "TSE 14.31.35-EX/173"
     ],
     [
      "Gövde Malzemesi",
      "Alüminyum ETIAL 140"
     ],
     [
      "Koruma Tipi",
      "Ex d (Alev Sızdırmaz)"
     ],
     [
      "ATEX İşareti",
      "Ex d IIB / IIC T6"
     ],
     [
      "Bağlantı Dişi",
      "1/2” – 3/4”"
     ]
    ]
   },
   {
    "columns": [
     "Model",
     "Tip",
     "Bağlantı",
     "Ağırlık",
     "Gövde"
    ],
    "rows": [
     [
      "FL.2 H2",
      "Yatay Limit Şalter",
      "1/2″",
      "0.65 kg",
      "Alüminyum ETIAL 140"
     ],
     [
      "FL.2",
      "Yatay Limit Şalter",
      "1/2″",
      "0.71 kg",
      "Alüminyum ETIAL 140"
     ],
     [
      "FC.2",
      "Dikey Limit Şalter",
      "3/4″",
      "1.30 kg",
      "Alüminyum ETIAL 140"
     ]
    ]
   }
  ]
 },
 "exproof-yatay-dusey-durdurucu": {
  "name": "Exproof Yatay Düşey Durdurucu",
  "zone": "1",
  "image": "/products/exproof/exproof-yatay-dusey-durdurucu.png",
  "summary": "Exproof yatay/düşey durdurucu, tehlikeli gaz ve toz içeren ortamlarda kablo hatlarının güvenli şekilde sonlandırılması, yönlendirilmesi ve mekanik olarak sabitlenmesi için tasarlanmış ATEX uyumlu bir bağlantı bileşenidir.",
  "description": "Exproof yatay/düşey durdurucu, tehlikeli gaz ve toz içeren ortamlarda kablo hatlarının güvenli şekilde sonlandırılması, yönlendirilmesi ve mekanik olarak sabitlenmesi için tasarlanmış ATEX uyumlu bir bağlantı bileşenidir. Zone 1–2 ile Zone 21–22 sınıflarındaki patlayıcı ortamlarda güvenli kullanım sağlar.\n\nAlüminyum ETIAL 140 gövde yapısı sayesinde darbeye, korozyona ve yüksek ısı değişimlerine karşı dayanıklıdır. Yatay ve düşey kullanım pozisyonlarına uygun tasarımı, montaj süreçlerinde esneklik sunar. Farklı kablo çapları ve bağlantı standartlarına uyum sağlayan gövde tipleri sayesinde birçok endüstriyel tesiste sorunsuz şekilde kullanılabilir.\n\nPetrokimya tesisleri, rafineriler, boya üretim alanları, kimya proses hatları ve tozlu ortamların bulunduğu endüstriyel bölgelerde kablo güvenliği ve yangın riskinin azaltılması için ideal bir çözümdür.\n\nMarkalama:\n• Ex d IIC IP65 koruma sınıfı\n• Alevsızdırmaz gövde yapısı sayesinde iç ark ve kıvılcımı dış ortama iletmez.\n• IP65 koruma derecesi ile toz ve su püskürmesine karşı tam koruma sağlar.\n\nStandart Uyumu:\n• EN 60079-0\n• EN 60079-1\n• EN 60079-31\nBu standartlar, ürünün hem gaz hem de toz ortamlarında yüksek seviyede güvenlik sağladığını belgelemektedir.\n\nGenel Teknik Özellikler:\n• Alüminyum ETIAL 140 gövde – hafif, korozyona dayanıklı ve uzun ömürlü yapı\n• NPT ve Metric giriş seçenekleriyle farklı montaj gereksinimlerine uyum\n• Yatay ve düşey uygulamalar için optimize edilmiş tasarım\n• Kablo yönlendirme ve hattın emniyetli şekilde sabitlenmesi için geliştirilmiş mekanik dayanım\n• Kimyasal ortamlarda, dış saha uygulamalarında ve proses hatlarında yüksek performans",
  "applications": [
   "Petrokimya tesisleri",
   "Rafineriler",
   "Boya üretim alanları",
   "Kimya proses hatları",
   "Tozlu ortamların bulunduğu endüstriyel bölgeler"
  ],
  "specs": [
   {
    "label": "Markalama",
    "value": "Ex d IIC IP 65"
   },
   {
    "label": "Standartlar",
    "value": "EN 60079-0 / EN 60079-1 / EN 60079-31"
   },
   {
    "label": "Gövde Malzemesi",
    "value": "Alüminyum ETIAL 140"
   },
   {
    "label": "Kullanım Alanı",
    "value": "Yatay ve düşey kablo durdurma uygulamaları"
   }
  ],
  "tables": []
 },
 "exproof-flasorlu-siren": {
  "name": "Exproof Flaşörlü Siren",
  "zone": "1",
  "image": "/products/exproof/exproof-flasorlu-siren.png",
  "summary": "Exproof flaşörlü siren, patlayıcı gaz ve toz ortamlarının bulunduğu Zone 1 ve Zone 21 sahalarında yüksek sesli uyarı ve güçlü görsel ikaz sağlamak üzere tasarlanmıştır.",
  "description": "Exproof flaşörlü siren, patlayıcı gaz ve toz ortamlarının bulunduğu Zone 1 ve Zone 21 sahalarında yüksek sesli uyarı ve güçlü görsel ikaz sağlamak üzere tasarlanmıştır. Alev sızdırmaz (Ex-d) yapısı, dahili ib koruma seviyesi ve endüstriyel tip dayanıklı gövdesiyle tehlikeli bölgelerde güvenli kullanım sunar.\n\nRN-3000X serisi, farklı fonksiyon, renk, giriş, sertifika ve siren montaj seçenekleri ile çok yönlü konfigürasyon imkânı sağlar. Kimya tesisleri, rafineriler, boya hatları, depolama alanları ve proses tesislerinde etkili bir alarm ve uyarı çözümüdür.",
  "applications": [],
  "specs": [
   {
    "label": "Kullanım Alanı",
    "value": "Patlayıcı gaz ve toz içeren Zone 1 ve Zone 21 bölgeleri için tasarlanmıştır."
   },
   {
    "label": "Markalama",
    "value": "Ex db ib IIC T6 Gb / Ex tb IIIC T85°C Db koruma seviyelerine sahiptir."
   },
   {
    "label": "Standart Uyumu",
    "value": "EN/IEC 60079-0, 60079-1, 60079-11 ve 60079-31 normlarına tam uygunluk sağlar."
   },
   {
    "label": "Gövdede IP66 koruma",
    "value": ", dış ortam koşullarında toz ve suya karşı üst seviye dayanım sağlar."
   },
   {
    "label": "Giriş Seçenekleri",
    "value": "1/2” NPT, 3/4” NPT, M20 ve M25 seçenekleriyle farklı tesis altyapılarına uyum sağlar."
   },
   {
    "label": "Güç Opsiyonları",
    "value": "110/220VAC veya 24VDC ile çalışabilir."
   },
   {
    "label": "Fonksiyon Modları",
    "value": "Sadece siren, sadece flaşör veya siren + flaşör kombinasyonlu çalıştırılabilir."
   }
  ],
  "tables": [
   {
    "caption": "RN-3000X Sesli İkaz Cihazı Konfigürasyon Seçenekleri",
    "columns": [
     "Cihaz",
     "Kod",
     "Fonksiyon Seçenekler",
     "Renk Kod",
     "Renk Seçenek",
     "Giriş Kod",
     "Giriş Seçenek",
     "Sertifika Kod",
     "Sertifika",
     "Siren Kod",
     "Siren Seçenek",
     "Güç Kod",
     "Güç Seçenek"
    ],
    "rows": [
     [
      "RN-3",
      "0",
      "Siren ve Flaşör: Ampul kapaklı bağlantı kutusu",
      "0",
      "Kırmızı",
      "0",
      "1/2″ NPT",
      "0",
      "ATEX / IECEx",
      "Yok",
      "Centered",
      "A",
      "110/220VAC"
     ],
     [
      "RN-3",
      "1",
      "Flaşör: Ampul kapaklı bağlantı kutusu",
      "1",
      "Sarı",
      "1",
      "3/4″ NPT",
      "1",
      "UKEX",
      "S",
      "Side",
      "D",
      "24VDC"
     ],
     [
      "RN-3",
      "2",
      "Siren: Düz kapaklı bağlantı kutusu (camsız)",
      "2",
      "Yeşil",
      "2",
      "M20",
      "2",
      "INMETRO",
      "",
      "",
      "",
      ""
     ],
     [
      "RN-3",
      "3",
      "İşlevsiz: Düz pencere kapaklı bağlantı kutusu",
      "3",
      "Mavi",
      "3",
      "M25",
      "3",
      "UL",
      "",
      "",
      "",
      ""
     ],
     [
      "RN-3",
      "4",
      "İşlevsiz: Düz pencere kapaklı bağlantı kutusu (camsız)",
      "4",
      "Işıksız",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      ""
     ]
    ]
   }
  ]
 },
 "exproof-siren-korna": {
  "name": "Exproof Siren / Korna",
  "zone": "1",
  "image": "/products/exproof/exproof-siren-korna.png",
  "summary": "Exproof siren / korna, patlayıcı gaz ve toz bulunan tehlikeli bölgelerde yüksek sesli uyarı verme amacıyla kullanılan ATEX uyumlu bir ikaz cihazıdır.",
  "description": "Exproof siren / korna, patlayıcı gaz ve toz bulunan tehlikeli bölgelerde yüksek sesli uyarı verme amacıyla kullanılan ATEX uyumlu bir ikaz cihazıdır. Alevsızdırmaz gövde yapısı, iç devrelerde oluşabilecek kıvılcım veya arkın dış ortama ulaşmasını engeller ve güvenli çalışma sağlar.\n\nCihaz, Zone 1, Zone 2, Zone 21 ve Zone 22 gibi yüksek riskli ortamlarda acil durum, ekipman arızası, proses uyarısı ve güvenlik bildirimleri için ideal bir çözümdür. Endüstriyel tesislerde, rafineri ve kimya sahalarında, boya ve solvent üretim alanlarında güvenilir bir uyarı sistemi olarak kullanılır. Dayanıklı alüminyum gövde yapısı dış ortam koşullarına karşı uzun ömürlü kullanım sağlar.\n\nMarkalama: Ex d IIB T6 IP65\n→ T6 sıcaklık sınıfı ile düşük yüzey sıcaklığı sağlar.\n→ IP65 koruma sınıfı sayesinde toz ve su girişine karşı yüksek dayanım sunar.\n\nStandartlar: EN 60079-0, EN 60079-1, EN 60079-31\n→ Patlayıcı atmosferlerde kullanım için gerekli tüm ATEX alevsızdırmazlık gereksinimlerini karşılar.\n\nAlevsızdırmaz gövde tasarımı, siren içindeki elektriksel devrelerin güvenli şekilde çalışmasını sağlar.\n\nCihaz yüksek ses basıncı üretir ve geniş bir alana uyarı sinyali iletebilir.\n\nZorlu proses alanlarında, ağır hizmet koşullarına uygun şekilde geliştirilmiştir.",
  "applications": [
   "Endüstriyel tesisler",
   "Rafineri ve kimya sahaları",
   "Boya ve solvent üretim alanları"
  ],
  "specs": [
   {
    "label": "Kullanım Sahası",
    "value": "Zone 1-2-21-22"
   },
   {
    "label": "Markalama",
    "value": "Ex d IIB T6 IP65"
   },
   {
    "label": "Standartlar",
    "value": "EN 60079-0 / EN 60079-1 / EN 60079-31"
   }
  ],
  "tables": []
 },
 "exproof-kamera-muhafazasi": {
  "name": "Exproof Kamera Muhafazası",
  "zone": "1",
  "image": "/products/exproof/exproof-kamera-muhafazasi.png",
  "summary": "Exproof kamera muhafazası, patlayıcı gaz ve toz bulunan tehlikeli endüstriyel ortamlarda güvenli kamera kullanımı sağlamak için tasarlanmış koruyucu bir gövdedir.",
  "description": "Exproof kamera muhafazası, patlayıcı gaz ve toz bulunan tehlikeli endüstriyel ortamlarda güvenli kamera kullanımı sağlamak için tasarlanmış koruyucu bir gövdedir. Alev sızdırmaz yapısı sayesinde iç devrede oluşabilecek kıvılcımların dış atmosfere temas etmesini engeller. Böylece Zone 1 ve Zone 21 gibi yüksek riskli bölgelerde güvenli izleme ve kayıt alınmasını mümkün kılar.\n\nAlüminyum ETIAL 140 gövde, darbe dayanımı ve yüksek korozyon direnci sunar. Borosilikat cam ise ısıya dayanıklı, şeffaf ve optik görüntü aktarımı kayıpsız bir koruma sağlar. Endüstriyel tesislerde kamera sistemlerinin uzun ömürlü ve güvenli çalışması için ideal bir çözümdür. Kimya, petrol & gaz, rafineri, boya üretim tesisleri ve riskli depolama alanlarında geniş kullanım imkanı sunar.",
  "applications": [],
  "specs": [
   {
    "label": "Kullanım Sahası",
    "value": "Zone 1-2-21-22"
   },
   {
    "label": "Markalama",
    "value": "Ex d IIB T6 IP65"
   },
   {
    "label": "Standartlar",
    "value": "EN 60079-0 / EN 60079-1 / EN 60079-31"
   },
   {
    "label": "Gövde Malzemesi",
    "value": "Alüminyum ETIAL 140"
   },
   {
    "label": "Cam Tipi",
    "value": "Borosilikat Cam"
   },
   {
    "label": "Uygun Kullanım",
    "value": "Analog ve IP kamera sistemleri"
   }
  ],
  "tables": []
 },
 "exproof-gaz-dedektoru": {
  "name": "Exproof Gaz Dedektörü",
  "zone": "1",
  "image": "/products/exproof/exproof-gaz-dedektoru.png",
  "summary": "Exproof gaz dedektörü, patlayıcı gazların bulunduğu tehlikeli ortamlarda güvenli algılama ve hızlı uyarı sağlamak amacıyla geliştirilmiş endüstriyel bir güvenlik cihazıdır.",
  "description": "Exproof gaz dedektörü, patlayıcı gazların bulunduğu tehlikeli ortamlarda güvenli algılama ve hızlı uyarı sağlamak amacıyla geliştirilmiş endüstriyel bir güvenlik cihazıdır. Zone 1, Zone 2 ve M2 sınıfı tehlikeli alanlarda kullanıma uygundur ve ATEX sertifikalı yapısı sayesinde yüksek riskli proseslerde güvenliği garanti eder.\n\nDedektör, PID, pelistör, elektrokimyasal, infrared veya yarı iletken sensör seçenekleriyle farklı gaz tiplerine göre optimum algılama performansı sunar. Hızlı tepki süreleri, yüksek hassasiyet seviyesi ve kararlı çalışma yapısı sayesinde endüstriyel tesislerde sürekli ve güvenilir izleme imkânı sağlar. 128×64 OLED ekran veya LED durum göstergesiyle kullanıcıya net bilgi sunar.\n\nEpoksi boyalı alüminyum veya 316 paslanmaz çelik gövde yapısı; korozyon, darbe ve dış ortam koşullarına karşı yüksek dayanım sağlar. Gelişmiş röle çıkışları, Modbus RTU iletişim protokolü ve geniş kablo giriş seçenekleri ile tesis otomasyon sistemleriyle tam uyumluluk sağlar.",
  "applications": [
   "Petrol & gaz tesisleri",
   "Rafineriler",
   "Boya üretim hatları",
   "Kimya prosesleri",
   "Enerji santralleri",
   "Yer altı maden ocaklarında güvenli gaz izleme uygulamaları"
  ],
  "specs": [
   {
    "label": "Kullanım Alanı",
    "value": "Zone 1, Zone 2 ve M2 sınıfı tehlikeli bölgeler"
   },
   {
    "label": "ATEX Markalama",
    "value": "II 2G Ex db IIC T6 Gb"
   },
   {
    "label": "ATEX Markalama",
    "value": "II 2G Ex mb db IIC T6 Gb"
   },
   {
    "label": "ATEX Markalama",
    "value": "I M2 Ex db I Mb"
   },
   {
    "label": "Standartlar",
    "value": "IEC EN 60079-0, 60079-1, 60079-18, 60079-29-1"
   },
   {
    "label": "Sensör Tipleri",
    "value": "PID, pelistör, elektrokimyasal, infrared veya yarı iletken (modele göre)"
   },
   {
    "label": "Tepki Süresi",
    "value": "T90 <15–30 sn aralığı (sensör tipine bağlı)"
   },
   {
    "label": "Giriş Gerilimi",
    "value": "10–32VDC (nominal 24VDC)"
   },
   {
    "label": "Ekran",
    "value": "128×64 OLED veya 5 LED durum göstergesi"
   },
   {
    "label": "Gövde",
    "value": "Epoksi boyalı alüminyum döküm veya 316L paslanmaz çelik"
   },
   {
    "label": "IP Koruması",
    "value": "IP65 / IP66"
   },
   {
    "label": "Boyut / Ağırlık",
    "value": "196,96×145,99×112 mm / 2100 g"
   }
  ],
  "tables": [
   {
    "columns": [
     "Özellik",
     "Değer"
    ],
    "rows": [
     [
      "Kullanım Sahası",
      "Zone 1-2-M2"
     ],
     [
      "Markalama",
      "II 2G Ex db IIC T6 Gb\nII 2G Ex mb db IIC T6 Gb\nI M2 Ex db I Mb"
     ],
     [
      "Standartlar",
      "IEC EN 60079-0\nIEC EN 60079-1\nIEC EN 60079-18\nIEC EN 60079-29-1"
     ]
    ]
   }
  ]
 },
 "exproof-topraklama-cihazi-ve-pensesi": {
  "name": "Exproof Topraklama Cihazı ve Pensesi",
  "zone": "1",
  "image": "/products/exproof/exproof-topraklama-cihazi-ve-pensesi.png",
  "summary": "Exproof topraklama cihazı ve pensesi, patlayıcı gaz ve toz ortamlarında tanker, varil, mikser, silo, dolum hatları ve proses ekipmanlarının statik elektrikten arındırılması için kullanılan güvenlik ekipmanıdır.",
  "description": "Exproof topraklama cihazı ve pensesi, patlayıcı gaz ve toz ortamlarında tanker, varil, mikser, silo, dolum hatları ve proses ekipmanlarının statik elektrikten arındırılması için kullanılan güvenlik ekipmanıdır. Statik elektrik birikimi, patlayıcı atmosferlerde kıvılcım oluşturarak ciddi risk yaratabileceği için Zone 1 ve Zone 2 sınıfı alanlarda bu cihazlar zorunlu hale gelir.\n\nTopraklama cihazı; bağlantı sürekliliğini anlık olarak ölçer, güvenli bağlantı sağlandığında kullanıcıya görsel/sesli bildirim verir. Exproof pensesi, yüksek iletkenliğe sahip paslanmaz veya özel kaplamalı çelikten üretilmiş olup güçlü yay mekanizması sayesinde yüzeye tam temas sağlar. Kapanma noktalarında kıvılcım oluşumu riskini ortadan kaldırmak için özel çentikli ve bakır uçlu tasarım kullanılır.\n\nKimya tesisleri, boya üretim hatları, solvent tank sahaları, LPG dolum alanları, rafineriler ve gıda/ilaç prosesleri gibi yüksek riskli endüstriyel ortamlarda güvenli topraklama için ideal bir çözümdür.\n\nÜrün aşağıdaki ATEX işaretlemesine sahiptir:\n\nII 2G Ex d (Ia) IIB T6 Gb\nII 2D Ex t (Ia) IIIC Tmax 85°C Db IP65\n\nBu işaretleme:\n\nZone 1 ve Zone 2 gaz ortamlarında güvenli kullanım\n\nZone 21 ve Zone 22 toz ortamlarında kullanım\n\nIIB gaz grubu → geniş kimyasal uyumluluk\n\nT6 sıcaklık sınıfı → yüzey sıcaklığı ≤ 85°C\n\nEx d → alevsızdırmaz muhafaza\n\nEx t → toz korumalı yüzey sıcaklık sınırlaması\n\nIP65 → toza ve suya karşı tam koruma\n\nSertifikalar:\n\nTSE 14.31.35-EX / 173\n\nIEP 14 ATEX 0187\n\nStandartlar:\n\nEN 60079-0\n\nEN 60079-1\n\nEN 60079-31\n\nBu standartlar ürünün hem alevsızdırmaz muhafaza yapısını hem de toz ortamlarına uygunluğunu doğrular.",
  "applications": [
   "Kimya tesisleri",
   "Boya üretim hatları",
   "Solvent tank sahaları",
   "LPG dolum alanları",
   "Rafineriler",
   "Gıda/ilaç prosesleri"
  ],
  "specs": [
   {
    "label": "ATEX İşareti",
    "value": "II 2G Ex d (Ia) IIB T6 Gb / II 2D Ex t (Ia) IIIC Tmax 85ºC Db IP65"
   },
   {
    "label": "Patlayıcı Sınıfı",
    "value": "Zone 1 veya Zone 2"
   },
   {
    "label": "Sertifika",
    "value": "TSE 14.31.35-EX / 173 / IEP 14 ATEX 0187"
   },
   {
    "label": "Standartlar",
    "value": "EN 60079-0\nEN 60079-1\nEN 60079-31"
   }
  ],
  "tables": []
 },
 "exproof-topraklama-cihazi-ve-pensesi-yeni-nesil": {
  "name": "Exproof Topraklama Cihazı ve Pensesi (Yeni Nesil)",
  "zone": "1",
  "image": "/products/exproof/exproof-topraklama-cihazi-ve-pensesi-yeni-nesil.png",
  "summary": "Yeni nesil exproof topraklama cihazı ve pensesi, patlayıcı gaz ve toz atmosferlerinin bulunduğu tehlikeli bölgelerde güvenli elektrostatik boşalma sağlamak amacıyla tasarlanmış yüksek güvenlik seviyeli bir ATEX sistemidir.",
  "description": "Yeni nesil exproof topraklama cihazı ve pensesi, patlayıcı gaz ve toz atmosferlerinin bulunduğu tehlikeli bölgelerde güvenli elektrostatik boşalma sağlamak amacıyla tasarlanmış yüksek güvenlik seviyeli bir ATEX sistemidir. Tanker dolum tesisleri, solvent depolama alanları, kimyasal prosesler ve yanıcı ürün transfer hatlarında statik elektriğin neden olabileceği kıvılcım riskini ortadan kaldırır.\n\nCihaz, intrinsically safe (IS) izleme devresi sayesinde topraklama sürekliliğini anlık olarak kontrol eder. Tanker veya ekipman doğru şekilde topraklanmadığında otomatik kesme özelliği devreye girerek operasyonun güvenli olmayan koşullarda devam etmesini engeller.\n\nTungsten karbür kontaklı pense yapısı yüksek kavrama sağlar, paslanmaz çelik gövdesi ise zorlu çevresel şartlarda uzun ömürlü kullanım sunar. IP66 koruma sınıfı, cihazı yağmur, toz ve ağır endüstriyel ortamlarda güvenle kullanılabilir hale getirir.\n\nMarkalama: Ex d[ia] IIC T6 Gb(Ga) ve Ex tb IIIC T80°C IP66 Db koruma sınıflarıyla Zone 1 ve Zone 21 bölgelerinde güvenli kullanım sağlar. Geniş çalışma sıcaklık aralığı -40°C ile +70°C arasında güvenilir performans sunar.\n\nGüç Kaynağı: 230/240V 50Hz sistem ile çalışacak şekilde tasarlanmıştır.\n\nCihaz, intrinsically safe izleme devresiyle donatılmış olup elektrostatik güvenlik gerektiren proseslerde sürekli ve hassas topraklama kontrolü sağlar. Minimum 1000 pF tanker kapasistansı ve 10 Ohm çalışma serisi toprak direncine göre optimize edilmiştir.\n\nÇıkış Rölesi:\n– 250Vac, 5A, 500VA maksimum direnç\n– 30Vdc, 2A, 60W maksimum direnç\nolacak şekilde iki bağımsız değişim anahtarı kontağına sahiptir.\n\nKablo Girişleri: 7 × M20 bağlantı girişi bulunur.\nTerminal Kapasitesi: 2 × 2.5 mm² iletken bağlantı kapasitesi sunar.\n\nPense Yapısı:\n– 2 kutuplu tungsten karbür kontak\n– Paslanmaz çelik gövde\n– Statik dağınım ve kimyasal dayanım sağlayan Mavi Cen-Stat Hytrel kablo kaplaması\n– 2 × 1.00 mm² bakır iletken\n\nKablo Uzunluğu: Standart 10 metre.\n\nIP Koruma Sınıfı: IP66 seviyesinde su ve toz dayanımı sunar.\nAğırlık: 4.5 kg (net).\n\nBu yeni nesil yapı sayesinde cihaz tanker dolum ve boşaltım süreçlerinde maksimum güvenlik ve operasyonel kontrol sağlar.",
  "applications": [
   "Tanker dolum tesisleri",
   "Solvent depolama alanları",
   "Kimyasal prosesler",
   "Yanıcı ürün transfer hatları"
  ],
  "specs": [
   {
    "label": "Markalama",
    "value": "Ex d[ia] IIC T6 Gb(Ga) / Ex tb IIIC T80°C IP66 Db\n\nTa = -40°C to +70°C"
   },
   {
    "label": "Güç Kaynağı",
    "value": "230/240V 50Hz sistem"
   },
   {
    "label": "Güç Tüketimi",
    "value": "10 Watt"
   },
   {
    "label": "Çalışma Sıcaklığı",
    "value": "-40°C ile +70°C arası"
   },
   {
    "label": "IP Koruma Sınıfı",
    "value": "IP66"
   },
   {
    "label": "Ağırlık",
    "value": "4.5 kg (Net)"
   },
   {
    "label": "Gövde Malzemesi",
    "value": "Bakır içermeyen döküm alaşım"
   },
   {
    "label": "İzleme Devresi",
    "value": "Intrinsically safe"
   },
   {
    "label": "Minimum Tanker Kapasitansı",
    "value": "1000 pF – Çalışma serisi toprak direnci 10 Ohm"
   },
   {
    "label": "Çıkış Rölesi Değeri",
    "value": "250Vac 5A 500VA / 30Vdc 2A 60W"
   },
   {
    "label": "PCB Terminal Torku",
    "value": "0.5 Nm"
   },
   {
    "label": "Kablo Girişleri",
    "value": "7 × M20"
   },
   {
    "label": "Terminal Kapasitesi",
    "value": "2 × 2.5 mm²"
   },
   {
    "label": "Pense Tasarımı",
    "value": "2 kutuplu tungsten karbür kontaklı"
   },
   {
    "label": "Pense Gövdesi",
    "value": "Paslanmaz çelik"
   },
   {
    "label": "Kablo Kaplaması",
    "value": "Mavi Cen-Stat Hytrel (statik dağınım, kimyasal ve aşınma dayanımı)"
   },
   {
    "label": "Kablo İletkenleri",
    "value": "2 × 1.00 mm² bakır"
   },
   {
    "label": "Kablo Uzunluğu",
    "value": "10 metre"
   }
  ],
  "tables": []
 },
 "exproof-kablo-koruma-spiralleri": {
  "name": "Exproof Kablo Koruma Spiralleri",
  "zone": "1",
  "image": "/products/exproof/exproof-kablo-koruma-spiralleri.png",
  "summary": "Exproof Kablo Koruma Spiralleri, patlayıcı gaz ve toz ortamlarının bulunduğu tehlikeli bölgelerde elektrik kablolarının güvenli şekilde korunması için tasarlanmış yüksek dayanımlı, esnek ve koruyucu spiral sistemlerdir.",
  "description": "Exproof Kablo Koruma Spiralleri, patlayıcı gaz ve toz ortamlarının bulunduğu tehlikeli bölgelerde elektrik kablolarının güvenli şekilde korunması için tasarlanmış yüksek dayanımlı, esnek ve koruyucu spiral sistemlerdir. Yapıları itibarıyla kablo güzergâhlarında oluşabilecek kıvılcım, ark, mekanik darbe, sürtünme ve kimyasal etkilere karşı üstün koruma sağlar.\n\nPaslanmaz çelik örgü ve metal nipel seçenekleri sayesinde agresif ortamlarda bile uzun süreli performans sunar. Ex sertifikalı yapısı, Zone 1–2 gaz ve Zone 21–22 toz bölgelerinde güvenle kullanılmasını mümkün kılar. OF serisi spiraller, bağlantı setleriyle birlikte kullanıldığında tam yalıtım, mekanik dayanım ve ex koruma gerekliliklerini karşılar.\n\nKablo girişleri, proses hatları, gaz dolum tesisleri, kimya, petrokimya, LPG sistemleri, ahşap işleme tesisleri ve kıvılcım riskinin bulunduğu tüm endüstriyel alanlarda kabloya gelebilecek dış etkileri en aza indirir. Bağlantı çeşitlerinin esnekliği (R+R, N+R, M+F, M+M vb.) sayesinde her kurulum sistemine rahatlıkla entegre edilebilir.\n\nExproof Kablo Koruma Spiralleri, ATEX uyumluluğuna sahip, yüksek sızdırmazlık ve dayanım gerektiren kablo koruma uygulamaları için tasarlanmış profesyonel bir ex-protection çözümüdür.\n\nÜrün, Group I ve Group II sınıflamalarına, Zone 1 – Zone 2 gaz ortamlarına ve Zone 21 – Zone 22 toz ortamlarına uygundur. Bu sayede hem yeraltı madenciliği hem de endüstriyel tesislerde kullanım imkânı sunar.\n\nIEP 25 ATEX 1613U sertifikasına sahip olması; ürünün alev, kıvılcım ve ark kaynaklı risklere karşı test edildiğini ve uluslararası güvenlik gerekliliklerini karşıladığını gösterir. Kullanılan Paslanmaz Çelik 303, 304, 316L ve 321 malzeme seçenekleri, korozyon dayanımını artırır ve zorlu çevre şartlarında uzun ömür sağlar.\n\nNipel gövdeleri paslanmaz çelik, pirinç veya alüminyumdan üretilebilir, böylece farklı uygulama gereksinimlerine uygun çözümler sunar. O-ring ve rondela malzemeleri ise NBR, EPDM, Silikon veya Teflon seçenekleriyle yüksek sıcaklık ve kimyasal etkilere karşı gelişmiş sızdırmazlık sağlar.\n\nÜrünün çalışma sıcaklığı geniş aralıktadır: -30°C / +80°C, Yüksek sıcaklıklı uygulamalarda ise -60°C / +150°C aralığında güvenle kullanılabilir.\n\nBağlantı sistemleri olarak metrik, PG, NPT, GAS ve UNEF diş standartları desteklenir. Spiral koruma sistemleri, kabloyu dış etkilerden korurken, bağlantı elemanları ile birlikte çalışarak elektrik arkı veya kıvılcım oluşma riskini minimuma indirir.",
  "applications": [
   "Kablo girişleri",
   "Proses hatları",
   "Gaz dolum tesisleri",
   "Kimya",
   "Petrokimya",
   "LPG sistemleri",
   "Ahşap işleme tesisleri",
   "Kıvılcım riskinin bulunduğu tüm endüstriyel alanlar"
  ],
  "specs": [
   {
    "label": "Group sınıflaması",
    "value": "Group I ve Group II"
   },
   {
    "label": "Gaz ortamları",
    "value": "Zone 1 – Zone 2"
   },
   {
    "label": "Toz ortamları",
    "value": "Zone 21 – Zone 22"
   },
   {
    "label": "Sertifika",
    "value": "IEP 25 ATEX 1613U"
   },
   {
    "label": "Paslanmaz çelik malzeme seçenekleri",
    "value": "303, 304, 316L ve 321"
   },
   {
    "label": "Nipel gövdesi",
    "value": "Paslanmaz çelik, pirinç veya alüminyum"
   },
   {
    "label": "O-ring ve rondela malzemeleri",
    "value": "NBR, EPDM, Silikon veya Teflon"
   },
   {
    "label": "Çalışma sıcaklığı",
    "value": "-30°C / +80°C"
   },
   {
    "label": "Yüksek sıcaklıklı uygulamalarda",
    "value": "-60°C / +150°C"
   },
   {
    "label": "Bağlantı sistemleri (diş standartları)",
    "value": "Metrik, PG, NPT, GAS ve UNEF"
   }
  ],
  "tables": [
   {
    "columns": [
     "300 mm",
     "500 mm",
     "700 mm",
     "1000 mm",
     "İç Çap",
     "Dış Çap",
     "A",
     "B",
     "Bağlantı Çeşidi"
    ],
    "rows": [
     [
      "ADA.EFXX-30",
      "ADA.EFXX-50",
      "ADA.EFXX-70",
      "ADA.EFXX-100",
      "16",
      "24",
      "1/2″",
      "1/2″",
      "F+F / M+F / M+M / R+R / N+R / N+N"
     ],
     [
      "ADA.EFXX-30",
      "ADA.EFXX-50",
      "ADA.EFXX-70",
      "ADA.EFXX-100",
      "20",
      "29",
      "3/4″",
      "3/4″",
      ""
     ],
     [
      "ADA.EFXX-30",
      "ADA.EFXX-50",
      "ADA.EFXX-70",
      "ADA.EFXX-100",
      "25",
      "35",
      "1″",
      "1″",
      ""
     ],
     [
      "ADA.EFXX-30",
      "ADA.EFXX-50",
      "ADA.EFXX-70",
      "ADA.EFXX-100",
      "32",
      "44",
      "1 1/4″",
      "1 1/4″",
      ""
     ],
     [
      "ADA.EFXX-30",
      "ADA.EFXX-50",
      "ADA.EFXX-70",
      "ADA.EFXX-100",
      "40",
      "54",
      "1 1/2″",
      "1 1/2″",
      ""
     ],
     [
      "ADA.EFXX-30",
      "ADA.EFXX-50",
      "ADA.EFXX-70",
      "ADA.EFXX-100",
      "50",
      "66",
      "2″",
      "2″",
      ""
     ],
     [
      "ADA.EFXX-30",
      "ADA.EFXX-50",
      "ADA.EFXX-70",
      "ADA.EFXX-100",
      "65",
      "82",
      "2 1/2″",
      "2 1/2″",
      ""
     ],
     [
      "ADA.EFXX-30",
      "ADA.EFXX-50",
      "ADA.EFXX-70",
      "ADA.EFXX-100",
      "80",
      "100",
      "3″",
      "3″",
      ""
     ],
     [
      "ADA.EFXX-30",
      "ADA.EFXX-50",
      "ADA.EFXX-70",
      "ADA.EFXX-100",
      "100",
      "122",
      "4″",
      "4″",
      ""
     ]
    ]
   }
  ]
 },
 "exproof-flex-boru": {
  "name": "Exproof Flex Boru",
  "zone": "1",
  "image": "/products/exproof/exproof-flex-boru.png",
  "summary": "Exproof Flex Boru, özellikle patlayıcı gaz, buhar ve yanıcı kimyasalların bulunduğu tehlikeli ortamlar için tasarlanmış yüksek koruma seviyesine sahip esnek bir bağlantı elemanıdır.",
  "description": "Exproof Flex Boru, özellikle patlayıcı gaz, buhar ve yanıcı kimyasalların bulunduğu tehlikeli ortamlar için tasarlanmış yüksek koruma seviyesine sahip esnek bir bağlantı elemanıdır. 316L paslanmaz çelikten üretilen bu flex borular, ağır endüstriyel koşullarda bile üstün dayanım sağlayarak uzun ömürlü kullanım sunar. Esnek yapısı sayesinde kablo, sensör, enstrümantasyon hatları ve ekipmanlar arasında titreşimi absorbe eder, montaj kolaylığı sağlar ve kurulum sırasında hizalama sorunlarını ortadan kaldırır. Dar alanlarda, hareketli bağlantılarda ve yüksek ısıya maruz kalan hatlarda güvenilir bir çözüm sunar.\n\nAlev almayan ve yüksek sıcaklıklara karşı koruma sağlayan yapısı sayesinde özellikle Exproof uygulamalarda kritik rol oynar. Sıcaklık dayanımı -196°C ile +750°C arasında değiştiği için kriyojenik tesislerden yüksek sıcaklık proseslerine kadar çok geniş bir kullanım alanına sahiptir. EN 60079-0:2013 ve EN 60079-7:2015 standartlarına uygunluğu, ürünün Ex eb II Gb sınıfında olduğunu belgeler ve tehlikeli bölgelerde güvenli kullanımı garanti eder. Bu sayede petrol ve gaz tesisleri, rafineriler, kimya fabrikaları, enerji santralleri, proses makinaları ve ATEX Zone 1–Zone 2 alanlarında tercih edilen bir güvenlik bileşeni haline gelir.\n\nPaslanmaz çelik gövdesi, mekanik darbelere, kimyasal etkilere, korozyona ve aşındırıcı ortamlara karşı yüksek direnç gösterir. Bükülebilir metal körüklü yapısı, hat üzerindeki hareketleri absorbe ederek sistem elemanlarını korur. Esnekliği sayesinde sabit bağlantılardan farklı olarak borulama hatlarında adaptasyon, revizyon ve bakım işlemlerini kolaylaştırır. Exproof Flex Boru; güvenlik, dayanım ve esneklik gerektiren tüm endüstriyel tesislerde güvenilir bir çözüm olarak öne çıkar.",
  "applications": [
   "Petrol ve doğalgaz tesisleri",
   "Kimyasal proses hatları",
   "Rafineriler",
   "Enerji santralleri",
   "ATEX sertifikalı ekipman bağlantıları",
   "Sensör, kontrol kablosu ve enstrümantasyon hatları"
  ],
  "specs": [
   {
    "label": "Hammadde",
    "value": "316L Paslanmaz Çelik"
   },
   {
    "label": "Hammadde özelliği",
    "value": "Yüksek korozyon dayanımı"
   },
   {
    "label": "Hammadde özelliği",
    "value": "Aşındırıcı ortamlara dirençli yapı"
   },
   {
    "label": "Isı Dayanımı (Çalışma aralığı)",
    "value": "-196°C ile +750°C"
   },
   {
    "label": "Isı Dayanımı",
    "value": "Kriyojenik ve yüksek sıcaklık proseslerine uygun"
   },
   {
    "label": "Exproof Sertifikasyon",
    "value": "EN 60079-0:2013"
   },
   {
    "label": "Exproof Sertifikasyon",
    "value": "EN 60079-7:2015"
   },
   {
    "label": "Sınıflandırma",
    "value": "II 2G Ex eb II Gb"
   },
   {
    "label": "Sınıflandırma",
    "value": "Zone 1 ve Zone 2 ortamlarına uygun"
   },
   {
    "label": "Genel Yapısal Özellikler",
    "value": "Esnek metal körüklü tasarım"
   },
   {
    "label": "Genel Yapısal Özellikler",
    "value": "Titreşim absorbe edici yapı"
   },
   {
    "label": "Genel Yapısal Özellikler",
    "value": "Yüksek mekanik dayanım"
   },
   {
    "label": "Genel Yapısal Özellikler",
    "value": "Alev yaymaz ve patlamaya karşı güvenli yapı"
   },
   {
    "label": "Anma Ölçüleri",
    "value": "Kod numarası ve montaj çapı bilgileri güncellenecektir."
   }
  ],
  "tables": []
 },
 "exproof-elektrik-motoru": {
  "name": "Exproof Elektrik Motoru",
  "zone": "1",
  "image": "/products/exproof/exproof-elektrik-motoru.png",
  "summary": "Exproof elektrik motorları, patlayıcı gaz ve toz içeren tehlikeli alanlarda güvenli şekilde çalışmak üzere tasarlanmış yüksek koruma sınıflı motorlardır.",
  "description": "Exproof elektrik motorları, patlayıcı gaz ve toz içeren tehlikeli alanlarda güvenli şekilde çalışmak üzere tasarlanmış yüksek koruma sınıflı motorlardır. Zone 1–2 ve Zone 21–22 kullanım alanlarına uygun olan bu motorlar, endüstriyel proseslerde sürekli ve güvenilir güç sağlar.\n\nMotor gövdesi alevsızdırmaz yapıdadır ve iç devrede oluşabilecek kıvılcım veya sıcaklık kaynaklarının dış atmosfere ulaşmasını engeller. Kimya tesisleri, petrol & gaz alanları, rafineriler, boya ve solvent üretim hatları, un ve tozlu ortamlar gibi yüksek riskli işletmelerde güvenli kullanım sunar.\n\nDarbeye dayanıklı gövde yapısı, verimli soğutma sistemi, IP koruma sınıfı ve yüksek enerji verimliliği sayesinde uzun ömürlü, sessiz ve kararlı performans sağlar.\n\nExproof elektrik motorları, ATEX direktiflerine uygun olarak tehlikeli bölgelerde güvenli çalışmayı garanti eder.\n\nZone 1 ve Zone 2 gaz ortamları ile Zone 21 ve Zone 22 toz ortamlarında kullanılabilir.\n\nMotor, farklı güç ve hız seçenekleri ile üretilebilir (0.75 kW–315 kW arası tipik aralıklar). Yıldız-üçgen bağlantı, yüksek verimlilik sınıfı (IE2–IE3–IE4), alüminyum veya döküm gövde seçenekleri, termistör korumalar ve özel yataklama yapıları ile zorlu proseslere uyum sağlar.\n\nYüksek sıcaklık sınırlamasına uygun sargı izolasyonu, güç terminali yapısı ve özel fan tasarımı, motorun hem güvenlik hem de performans açısından endüstri standartlarını karşılamasını sağlar.",
  "applications": [
   "Kimya tesisleri",
   "Petrol & gaz alanları",
   "Rafineriler",
   "Boya ve solvent üretim hatları",
   "Un ve tozlu ortamlar"
  ],
  "specs": [
   {
    "label": "Kullanım alanları",
    "value": "Zone 1–2 ve Zone 21–22"
   },
   {
    "label": "Direktif",
    "value": "ATEX direktiflerine uygun"
   },
   {
    "label": "Gaz ortamları",
    "value": "Zone 1 ve Zone 2"
   },
   {
    "label": "Toz ortamları",
    "value": "Zone 21 ve Zone 22"
   },
   {
    "label": "Güç aralığı",
    "value": "0.75 kW–315 kW arası tipik aralıklar"
   },
   {
    "label": "Bağlantı",
    "value": "Yıldız-üçgen bağlantı"
   },
   {
    "label": "Verimlilik sınıfı",
    "value": "IE2–IE3–IE4"
   },
   {
    "label": "Gövde seçenekleri",
    "value": "Alüminyum veya döküm gövde"
   },
   {
    "label": "Koruma",
    "value": "Termistör korumalar ve özel yataklama yapıları"
   },
   {
    "label": "Gövde yapısı",
    "value": "Alevsızdırmaz"
   }
  ],
  "tables": [
   {
    "columns": [
     "Özellik",
     "Değer"
    ],
    "rows": [
     [
      "Kullanım Sahası",
      "Zone 1-2-21-22"
     ]
    ]
   }
  ]
 }
};

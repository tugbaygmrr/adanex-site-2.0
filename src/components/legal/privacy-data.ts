import { site } from "@/lib/site";
import type { Locale } from "@/i18n/config";
import type { LegalCopy } from "./legal-page";

const privacyCopy = {
  tr: {
    eyebrow: "Yasal Bilgilendirme",
    heroTitle: "Gizlilik Politikası",
    heroDesc:
      "Kişisel verilerinizi nasıl topladığımızı, kullandığımızı ve koruduğumuzu şeffaf bir şekilde açıklıyoruz.",
    updatedLabel: "Son güncelleme:",
    updated: "12 Haziran 2026",
    contactEyebrow: "İletişim",
    contactTitle: "Sorularınız mı var?",
    contactDesc:
      "Gizlilik politikamız veya kişisel verilerinizin işlenmesi hakkında her türlü talep ve sorunuz için bizimle iletişime geçebilirsiniz.",
    emailLabel: "E-posta",
    phoneLabel: "Telefon",
    addressLabel: "Adres",
    sections: [
      {
        id: "giris",
        title: "Giriş",
        blocks: [
          { type: "p", text: `${site.name} olarak gizliliğinize saygı duyuyor ve kişisel verilerinizin korunmasına önem veriyoruz. Bu Gizlilik Politikası; web sitemizi ziyaret ettiğinizde, teklif veya sipariş talebinde bulunduğunuzda ya da bizimle iletişime geçtiğinizde hangi bilgileri topladığımızı, bu bilgileri nasıl kullandığımızı ve haklarınızın neler olduğunu açıklar.` },
          { type: "p", text: "Hizmetlerimizi kullanarak bu politikada açıklanan uygulamaları kabul etmiş olursunuz." },
        ],
      },
      {
        id: "topladigimiz-bilgiler",
        title: "Topladığımız Bilgiler",
        blocks: [
          { type: "p", text: "Sizinle olan etkileşimimizin niteliğine bağlı olarak farklı türde bilgiler toplarız." },
          { type: "h", text: "Bize Sağladığınız Bilgiler" },
          { type: "ul", items: [
            "İletişim bilgileri: ad-soyad, firma adı, e-posta adresi ve telefon numarası.",
            "Talep bilgileri: teklif, sipariş ve ürün talepleriniz ile ihtiyaç listeleriniz.",
            "Yazışmalar: iletişim formu, e-posta veya telefon yoluyla bizimle paylaştığınız mesajlar.",
          ] },
          { type: "h", text: "Otomatik Olarak Toplanan Bilgiler" },
          { type: "ul", items: [
            "Cihaz ve bağlantı bilgileri: IP adresi, tarayıcı türü, işletim sistemi ve cihaz tanımlayıcıları.",
            "Kullanım verileri: ziyaret edilen sayfalar, tıklamalar ve sitede geçirilen süre.",
            "Çerezler ve benzer teknolojiler aracılığıyla elde edilen tercih ve oturum bilgileri.",
          ] },
        ],
      },
      {
        id: "kullanim",
        title: "Bilgilerinizi Nasıl Kullanırız",
        blocks: [
          { type: "p", text: "Topladığımız bilgileri, hizmetlerimizi sunmak ve geliştirmek amacıyla aşağıdaki şekillerde kullanırız:" },
          { type: "ul", items: [
            "Teklif ve sipariş taleplerinizi karşılamak, tedarik sürecini yürütmek.",
            "Sorularınıza yanıt vermek ve teknik destek sağlamak.",
            "Ürün, hizmet ve süreçlerimizi iyileştirmek.",
            "Yasal yükümlülüklerimizi yerine getirmek.",
            "Açık rızanız bulunması hâlinde bilgilendirme ve kampanya iletileri göndermek.",
          ] },
        ],
      },
      {
        id: "paylasim",
        title: "Bilgi Paylaşımı ve Açıklama",
        blocks: [
          { type: "p", text: "Kişisel verilerinizi satmayız. Bilgilerinizi yalnızca aşağıdaki sınırlı durumlarda ve gerekli olduğu ölçüde paylaşırız:" },
          { type: "ul", items: [
            "Hizmet sağlayıcılar: kargo, lojistik ve bilişim altyapısı gibi süreçlerimizi yürüten iş ortaklarımızla.",
            "Yasal zorunluluk: mevzuatın gerektirdiği hâllerde yetkili kurum ve kuruluşlarla.",
            "Açık rıza: izin vermeniz hâlinde belirttiğiniz amaçlarla.",
          ] },
        ],
      },
      {
        id: "cerezler",
        title: "Çerezler ve Takip Teknolojileri",
        blocks: [
          { type: "p", text: "Web sitemizde deneyiminizi iyileştirmek, tercihlerinizi hatırlamak ve kullanım istatistiklerini analiz etmek amacıyla çerezler ve benzer teknolojiler kullanırız. Tarayıcı ayarlarınız üzerinden çerez tercihlerinizi dilediğiniz zaman yönetebilir veya silebilirsiniz." },
        ],
      },
      {
        id: "guvenlik",
        title: "Veri Güvenliği",
        blocks: [
          { type: "p", text: "Kişisel verilerinizi yetkisiz erişime, kayba ve kötüye kullanıma karşı korumak için uygun teknik ve idari güvenlik tedbirlerini alırız. Hiçbir aktarım veya saklama yönteminin %100 güvenli olmadığını hatırlatır; verilerinizin korunması için makul düzeyde özen göstereceğimizi taahhüt ederiz." },
        ],
      },
      {
        id: "saklama",
        title: "Veri Saklama Süresi",
        blocks: [
          { type: "p", text: "Kişisel verilerinizi, işlenme amacının gerektirdiği süre boyunca ve ilgili mevzuatta öngörülen yasal saklama süreleri kapsamında muhafaza ederiz. Bu sürelerin sona ermesi hâlinde verileriniz silinir, yok edilir veya anonim hâle getirilir." },
        ],
      },
      {
        id: "haklariniz",
        title: "Haklarınız (KVKK)",
        blocks: [
          { type: "p", text: "6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 11. maddesi kapsamında aşağıdaki haklara sahipsiniz:" },
          { type: "ul", items: [
            "Kişisel verilerinizin işlenip işlenmediğini öğrenme ve buna ilişkin bilgi talep etme.",
            "İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme.",
            "Eksik veya yanlış işlenmiş verilerin düzeltilmesini isteme.",
            "Verilerin silinmesini veya yok edilmesini talep etme.",
            "İşlenen verilerin münhasıran otomatik sistemlerle analizi sonucu aleyhinize bir sonuç doğmasına itiraz etme.",
          ] },
        ],
      },
      {
        id: "ucuncu-taraf",
        title: "Üçüncü Taraf Bağlantıları",
        blocks: [
          { type: "p", text: "Web sitemiz, kontrolümüz dışındaki üçüncü taraf sitelere bağlantılar içerebilir. Bu sitelerin gizlilik uygulamalarından sorumlu değiliz; ziyaret etmeden önce ilgili sitenin gizlilik politikasını incelemenizi öneririz." },
        ],
      },
      {
        id: "degisiklikler",
        title: "Politika Değişiklikleri",
        blocks: [
          { type: "p", text: "Bu Gizlilik Politikası zaman zaman güncellenebilir. Değişiklikler bu sayfada yayımlandığı andan itibaren geçerli olur; güncel sürümün yürürlük tarihini sayfanın başında bulabilirsiniz." },
        ],
      },
    ],
  },
  en: {
    eyebrow: "Legal Notice",
    heroTitle: "Privacy Policy",
    heroDesc:
      "We transparently explain how we collect, use and protect your personal data.",
    updatedLabel: "Last updated:",
    updated: "12 June 2026",
    contactEyebrow: "Contact",
    contactTitle: "Have questions?",
    contactDesc:
      "You can get in touch with us for any requests or questions regarding our privacy policy or the processing of your personal data.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    addressLabel: "Address",
    sections: [
      {
        id: "giris",
        title: "Introduction",
        blocks: [
          { type: "p", text: `At ${site.name}, we respect your privacy and value the protection of your personal data. This Privacy Policy explains what information we collect when you visit our website, request a quote or order, or contact us, how we use this information and what your rights are.` },
          { type: "p", text: "By using our services, you accept the practices described in this policy." },
        ],
      },
      {
        id: "topladigimiz-bilgiler",
        title: "Information We Collect",
        blocks: [
          { type: "p", text: "Depending on the nature of our interaction with you, we collect different types of information." },
          { type: "h", text: "Information You Provide to Us" },
          { type: "ul", items: [
            "Contact details: full name, company name, email address and phone number.",
            "Request details: your quote, order and product requests along with your requirement lists.",
            "Correspondence: messages you share with us via the contact form, email or telephone.",
          ] },
          { type: "h", text: "Information Collected Automatically" },
          { type: "ul", items: [
            "Device and connection details: IP address, browser type, operating system and device identifiers.",
            "Usage data: pages visited, clicks and time spent on the site.",
            "Preference and session information obtained through cookies and similar technologies.",
          ] },
        ],
      },
      {
        id: "kullanim",
        title: "How We Use Your Information",
        blocks: [
          { type: "p", text: "We use the information we collect to provide and improve our services in the following ways:" },
          { type: "ul", items: [
            "To fulfil your quote and order requests and carry out the supply process.",
            "To respond to your questions and provide technical support.",
            "To improve our products, services and processes.",
            "To fulfil our legal obligations.",
            "To send information and campaign messages where you have given your explicit consent.",
          ] },
        ],
      },
      {
        id: "paylasim",
        title: "Information Sharing and Disclosure",
        blocks: [
          { type: "p", text: "We do not sell your personal data. We share your information only in the following limited circumstances and to the extent necessary:" },
          { type: "ul", items: [
            "Service providers: with our business partners that carry out our processes such as shipping, logistics and IT infrastructure.",
            "Legal obligation: with authorised institutions and organisations where required by legislation.",
            "Explicit consent: for the purposes you specify where you grant permission.",
          ] },
        ],
      },
      {
        id: "cerezler",
        title: "Cookies and Tracking Technologies",
        blocks: [
          { type: "p", text: "We use cookies and similar technologies on our website to improve your experience, remember your preferences and analyse usage statistics. You can manage or delete your cookie preferences at any time through your browser settings." },
        ],
      },
      {
        id: "guvenlik",
        title: "Data Security",
        blocks: [
          { type: "p", text: "We take appropriate technical and administrative security measures to protect your personal data against unauthorised access, loss and misuse. We remind you that no method of transmission or storage is 100% secure; we undertake to exercise a reasonable level of care to protect your data." },
        ],
      },
      {
        id: "saklama",
        title: "Data Retention Period",
        blocks: [
          { type: "p", text: "We retain your personal data for as long as the processing purpose requires and within the legal retention periods stipulated by the relevant legislation. Once these periods expire, your data is deleted, destroyed or anonymised." },
        ],
      },
      {
        id: "haklariniz",
        title: "Your Rights (Personal Data Protection)",
        blocks: [
          { type: "p", text: "Under Article 11 of Law No. 6698 on the Protection of Personal Data, you have the following rights:" },
          { type: "ul", items: [
            "To learn whether your personal data is being processed and to request information about it.",
            "To learn the purpose of processing and whether the data is used in accordance with that purpose.",
            "To request the correction of incomplete or incorrectly processed data.",
            "To request the deletion or destruction of the data.",
            "To object to an outcome against you arising from the analysis of the processed data exclusively by automated systems.",
          ] },
        ],
      },
      {
        id: "ucuncu-taraf",
        title: "Third-Party Links",
        blocks: [
          { type: "p", text: "Our website may contain links to third-party sites beyond our control. We are not responsible for the privacy practices of these sites; we recommend that you review the privacy policy of the relevant site before visiting it." },
        ],
      },
      {
        id: "degisiklikler",
        title: "Policy Changes",
        blocks: [
          { type: "p", text: "This Privacy Policy may be updated from time to time. Changes take effect from the moment they are published on this page; you can find the effective date of the current version at the top of the page." },
        ],
      },
    ],
  },
} as const;

export function getPrivacyCopy(locale: Locale): LegalCopy {
  return privacyCopy[locale] as unknown as LegalCopy;
}

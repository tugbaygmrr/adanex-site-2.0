import { site } from "@/lib/site";
import type { Locale } from "@/i18n/config";
import type { LegalCopy } from "./legal-page";

const kvkkCopy = {
  tr: {
    eyebrow: "Yasal Bilgilendirme",
    heroTitle: "Kişisel Verilerin Korunması",
    heroDesc:
      "6698 sayılı KVKK kapsamında kişisel verilerinizi hangi amaçlarla işlediğimizi ve haklarınızı şeffaf bir şekilde açıklıyoruz.",
    updatedLabel: "Son güncelleme:",
    updated: "12 Haziran 2026",
    contactEyebrow: "İletişim",
    contactTitle: "Başvuru ve sorularınız için",
    contactDesc:
      "KVKK kapsamındaki haklarınıza ilişkin talepleriniz ve kişisel verilerinizin işlenmesi hakkında her türlü sorunuz için bizimle iletişime geçebilirsiniz.",
    emailLabel: "E-posta",
    phoneLabel: "Telefon",
    addressLabel: "Adres",
    sections: [
      {
        id: "veri-sorumlusu",
        title: "Veri Sorumlusu",
        blocks: [
          { type: "p", text: `Bu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) m.10 kapsamında veri sorumlusu sıfatıyla ${site.name} tarafından, kişisel verilerinizin işlenmesine ilişkin olarak sizi bilgilendirmek amacıyla hazırlanmıştır.` },
          { type: "p", text: `Veri sorumlusu: ${site.name} — ${site.address}. İletişim: ${site.email} · ${site.phone}.` },
        ],
      },
      {
        id: "islenen-veriler",
        title: "İşlenen Kişisel Veriler",
        blocks: [
          { type: "p", text: "Sizinle olan ilişkimizin niteliğine bağlı olarak aşağıdaki kişisel veri kategorilerini işleyebiliriz:" },
          { type: "ul", items: [
            "Kimlik bilgileri: ad-soyad ve temsil ettiğiniz firma bilgileri.",
            "İletişim bilgileri: e-posta adresi, telefon numarası ve adres.",
            "Müşteri işlem bilgileri: teklif, sipariş, ürün talepleri ve ihtiyaç listeleri.",
            "İşlem güvenliği bilgileri: IP adresi, tarayıcı ve cihaz bilgileri, log kayıtları.",
            "Pazarlama bilgileri: çerez tercihleri ve açık rızanıza bağlı bildirim tercihleri.",
          ] },
        ],
      },
      {
        id: "amaclar",
        title: "Kişisel Verilerin İşlenme Amaçları",
        blocks: [
          { type: "p", text: "Kişisel verileriniz, KVKK m.4’te yer alan genel ilkelere uygun olarak aşağıdaki amaçlarla işlenir:" },
          { type: "ul", items: [
            "Teklif ve sipariş taleplerinizin karşılanması ve tedarik sürecinin yürütülmesi.",
            "Ürün ve teknik destek hizmetlerinin sunulması, sorularınızın yanıtlanması.",
            "Sözleşmesel ve yasal yükümlülüklerimizin yerine getirilmesi.",
            "Ürün, hizmet ve iş süreçlerimizin iyileştirilmesi.",
            "Açık rızanız bulunması hâlinde bilgilendirme ve kampanya iletilerinin gönderilmesi.",
          ] },
        ],
      },
      {
        id: "hukuki-sebepler",
        title: "İşlemenin Hukuki Sebepleri",
        blocks: [
          { type: "p", text: "Kişisel verileriniz, KVKK m.5 ve m.6’da düzenlenen aşağıdaki hukuki sebeplere dayanılarak işlenir:" },
          { type: "ul", items: [
            "Bir sözleşmenin kurulması veya ifası için verilerin işlenmesinin gerekli olması.",
            "Veri sorumlusunun hukuki yükümlülüğünü yerine getirmesi için zorunlu olması.",
            "Bir hakkın tesisi, kullanılması veya korunması için veri işlemenin zorunlu olması.",
            "Temel hak ve özgürlüklerinize zarar vermemek kaydıyla meşru menfaatlerimiz için zorunlu olması.",
            "Yukarıdaki şartların bulunmadığı hâllerde açık rızanızın alınması.",
          ] },
        ],
      },
      {
        id: "aktarim",
        title: "Kişisel Verilerin Aktarılması",
        blocks: [
          { type: "p", text: "Kişisel verilerinizi satmayız. Verileriniz yalnızca işleme amaçlarıyla sınırlı ve KVKK m.8 ve m.9’a uygun olarak aşağıdaki taraflarla paylaşılabilir:" },
          { type: "ul", items: [
            "Hizmet sağlayıcılar: kargo, lojistik ve bilişim altyapısı gibi süreçlerimizi yürüten iş ortaklarımızla.",
            "Yetkili kurum ve kuruluşlar: mevzuatın gerektirdiği hâllerde ve talep edilmesi durumunda.",
            "Açık rızanıza dayalı olarak belirttiğiniz amaçlarla ilgili taraflarla.",
          ] },
        ],
      },
      {
        id: "toplama-yontemi",
        title: "Toplama Yöntemi",
        blocks: [
          { type: "p", text: "Kişisel verileriniz; web sitemizdeki iletişim ve talep formları, e-posta, telefon görüşmeleri ve çerezler ile benzer teknolojiler aracılığıyla; otomatik veya kısmen otomatik yöntemlerle toplanır." },
        ],
      },
      {
        id: "saklama",
        title: "Saklama Süresi",
        blocks: [
          { type: "p", text: "Kişisel verileriniz, işlenme amacının gerektirdiği süre boyunca ve ilgili mevzuatta öngörülen yasal saklama süreleri kapsamında muhafaza edilir. Bu sürelerin sona ermesi hâlinde verileriniz silinir, yok edilir veya anonim hâle getirilir." },
        ],
      },
      {
        id: "haklariniz",
        title: "İlgili Kişinin Hakları (KVKK m.11)",
        blocks: [
          { type: "p", text: "KVKK’nın 11. maddesi kapsamında veri sorumlusuna başvurarak aşağıdaki haklarınızı kullanabilirsiniz:" },
          { type: "ul", items: [
            "Kişisel verilerinizin işlenip işlenmediğini öğrenme ve buna ilişkin bilgi talep etme.",
            "İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme.",
            "Yurt içinde veya yurt dışında verilerin aktarıldığı üçüncü kişileri bilme.",
            "Eksik veya yanlış işlenmiş verilerin düzeltilmesini isteme.",
            "Verilerin silinmesini veya yok edilmesini talep etme ve bu işlemlerin aktarıldığı taraflara bildirilmesini isteme.",
            "İşlenen verilerin münhasıran otomatik sistemlerle analizi sonucu aleyhinize bir sonuç doğmasına itiraz etme.",
            "Verilerinizin kanuna aykırı işlenmesi sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme.",
          ] },
        ],
      },
      {
        id: "basvuru",
        title: "Başvuru Yöntemi",
        blocks: [
          { type: "p", text: `Yukarıdaki haklarınıza ilişkin taleplerinizi, kimliğinizi tevsik edici bilgilerle birlikte ${site.email} adresine e-posta göndererek veya ${site.address} adresine yazılı olarak iletebilirsiniz. Başvurularınız, KVKK m.13 uyarınca en geç otuz gün içinde sonuçlandırılır.` },
        ],
      },
      {
        id: "degisiklikler",
        title: "Metin Değişiklikleri",
        blocks: [
          { type: "p", text: "Bu aydınlatma metni zaman zaman güncellenebilir. Değişiklikler bu sayfada yayımlandığı andan itibaren geçerli olur; güncel sürümün yürürlük tarihini sayfanın başında bulabilirsiniz." },
        ],
      },
    ],
  },
  en: {
    eyebrow: "Legal Notice",
    heroTitle: "Protection of Personal Data",
    heroDesc:
      "Under Law No. 6698 on the Protection of Personal Data, we transparently explain the purposes for which we process your personal data and your rights.",
    updatedLabel: "Last updated:",
    updated: "12 June 2026",
    contactEyebrow: "Contact",
    contactTitle: "For applications and questions",
    contactDesc:
      "You can get in touch with us for your requests regarding your rights under the Personal Data Protection law and for any questions about the processing of your personal data.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    addressLabel: "Address",
    sections: [
      {
        id: "veri-sorumlusu",
        title: "Data Controller",
        blocks: [
          { type: "p", text: `This information notice has been prepared by ${site.name} as the data controller, within the scope of Article 10 of Law No. 6698 on the Protection of Personal Data (“the Law”), in order to inform you about the processing of your personal data.` },
          { type: "p", text: `Data controller: ${site.name} — ${site.address}. Contact: ${site.email} · ${site.phone}.` },
        ],
      },
      {
        id: "islenen-veriler",
        title: "Personal Data Processed",
        blocks: [
          { type: "p", text: "Depending on the nature of our relationship with you, we may process the following categories of personal data:" },
          { type: "ul", items: [
            "Identity details: full name and details of the company you represent.",
            "Contact details: email address, phone number and address.",
            "Customer transaction details: quotes, orders, product requests and requirement lists.",
            "Transaction security details: IP address, browser and device information, log records.",
            "Marketing details: cookie preferences and notification preferences based on your explicit consent.",
          ] },
        ],
      },
      {
        id: "amaclar",
        title: "Purposes of Processing Personal Data",
        blocks: [
          { type: "p", text: "Your personal data is processed for the following purposes in accordance with the general principles set out in Article 4 of the Law:" },
          { type: "ul", items: [
            "Fulfilling your quote and order requests and carrying out the supply process.",
            "Providing product and technical support services and responding to your questions.",
            "Fulfilling our contractual and legal obligations.",
            "Improving our products, services and business processes.",
            "Sending information and campaign messages where you have given your explicit consent.",
          ] },
        ],
      },
      {
        id: "hukuki-sebepler",
        title: "Legal Grounds for Processing",
        blocks: [
          { type: "p", text: "Your personal data is processed on the basis of the following legal grounds set out in Articles 5 and 6 of the Law:" },
          { type: "ul", items: [
            "Processing of data being necessary for the establishment or performance of a contract.",
            "Being mandatory for the data controller to fulfil a legal obligation.",
            "Data processing being mandatory for the establishment, exercise or protection of a right.",
            "Being mandatory for our legitimate interests, provided that it does not harm your fundamental rights and freedoms.",
            "Obtaining your explicit consent where the above conditions do not apply.",
          ] },
        ],
      },
      {
        id: "aktarim",
        title: "Transfer of Personal Data",
        blocks: [
          { type: "p", text: "We do not sell your personal data. Your data may be shared with the following parties only to the extent limited by the processing purposes and in accordance with Articles 8 and 9 of the Law:" },
          { type: "ul", items: [
            "Service providers: with our business partners that carry out our processes such as shipping, logistics and IT infrastructure.",
            "Authorised institutions and organisations: where required by legislation and upon request.",
            "Relevant parties for the purposes you specify, based on your explicit consent.",
          ] },
        ],
      },
      {
        id: "toplama-yontemi",
        title: "Collection Method",
        blocks: [
          { type: "p", text: "Your personal data is collected through automated or partly automated methods via the contact and request forms on our website, email, telephone calls, and cookies and similar technologies." },
        ],
      },
      {
        id: "saklama",
        title: "Retention Period",
        blocks: [
          { type: "p", text: "Your personal data is retained for as long as the processing purpose requires and within the legal retention periods stipulated by the relevant legislation. Once these periods expire, your data is deleted, destroyed or anonymised." },
        ],
      },
      {
        id: "haklariniz",
        title: "Rights of the Data Subject (Article 11 of the Law)",
        blocks: [
          { type: "p", text: "Under Article 11 of the Law, you can exercise the following rights by applying to the data controller:" },
          { type: "ul", items: [
            "To learn whether your personal data is being processed and to request information about it.",
            "To learn the purpose of processing and whether the data is used in accordance with that purpose.",
            "To know the third parties to whom the data is transferred domestically or abroad.",
            "To request the correction of incomplete or incorrectly processed data.",
            "To request the deletion or destruction of the data and to request that these actions be notified to the parties to whom the data was transferred.",
            "To object to an outcome against you arising from the analysis of the processed data exclusively by automated systems.",
            "To request the compensation of damages in the event that you suffer loss due to the unlawful processing of your data.",
          ] },
        ],
      },
      {
        id: "basvuru",
        title: "Application Method",
        blocks: [
          { type: "p", text: `You can submit your requests regarding the above rights, together with information verifying your identity, by sending an email to ${site.email} or in writing to ${site.address}. Your applications are concluded within thirty days at the latest, in accordance with Article 13 of the Law.` },
        ],
      },
      {
        id: "degisiklikler",
        title: "Changes to This Notice",
        blocks: [
          { type: "p", text: "This information notice may be updated from time to time. Changes take effect from the moment they are published on this page; you can find the effective date of the current version at the top of the page." },
        ],
      },
    ],
  },
} as const;

export function getKvkkCopy(locale: Locale): LegalCopy {
  return kvkkCopy[locale] as unknown as LegalCopy;
}

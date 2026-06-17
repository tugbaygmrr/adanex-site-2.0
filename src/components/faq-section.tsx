"use client";

import Image from "next/image";
import { useState } from "react";
import { localizeHref, type Locale } from "@/i18n/config";

const YELLOW = "#FFC600";

type IconProps = { className?: string };

function PlusIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className={className} aria-hidden>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
function MinusIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className={className} aria-hidden>
      <path d="M5 12h14" />
    </svg>
  );
}
function HeadsetIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <path d="M4 13.5h2.2v5H5a1 1 0 0 1-1-1zM20 13.5h-2.2v5H19a1 1 0 0 0 1-1z" />
      <path d="M20 18.5v.5a3 3 0 0 1-3 3h-3" />
    </svg>
  );
}
function ArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const faqText = {
  tr: {
    eyebrow: "SSS",
    title: "Sık Sorulan Sorular",
    intro:
      "Ürünlerimiz, sertifikalarımız ve hizmetlerimiz hakkında merak edilen tüm soruların cevaplarını burada bulabilirsiniz.",
    moreTitle: "Başka sorunuz mu var?",
    moreDesc: "Uzman ekibimiz size yardımcı olmaktan memnuniyet duyar.",
    contactBtn: "Bize Ulaşın",
    imageAlt: "Kasklı saha mühendisi rafineri önünde tablet ile inceleme yapıyor",
    faqs: [
      {
        q: "Exproof ürünleriniz hangi standartlara uygundur?",
        a: "Exproof ürünlerimiz ATEX (2014/34/EU) ve ilgili IEC/EN 60079 standartları çerçevesinde, tehlikeli alan kullanımına uygun olarak sunulur. Projenize uygun koruma tipi ve sertifikasyon bilgisini teknik ekibimizle netleştirebilirsiniz.",
      },
      {
        q: "ATEX sertifikası nedir?",
        a: "ATEX, patlayıcı ortamlarda kullanılacak ekipmanların güvenliğini düzenleyen Avrupa Birliği direktifidir (2014/34/EU). ATEX belgeli ürünler, gaz veya toz patlama riski bulunan bölgelerde güvenle kullanılabileceğini gösterir.",
      },
      {
        q: "Ürünleriniz hangi ortamlarda kullanılabilir?",
        a: "Petrokimya, rafineri, gemi ve denizcilik, gıda, ilaç ve genel endüstriyel tesisler dahil; gaz veya toz kaynaklı patlama riski bulunan tehlikeli alanlar (Zone 1/2, 21/22) ile ağır saha koşullarında güvenle kullanılabilir.",
      },
      {
        q: "EMT boru sistemleri nedir ve ne avantaj sağlar?",
        a: "EMT (Electrical Metallic Tubing), elektrik kablolarını mekanik darbe ve dış etkenlere karşı koruyan çelik boru sistemidir. Dayanıklı yapısı, kolay montajı ve uzun ömrüyle güvenli bir kablo koruma çözümü sunar.",
      },
      {
        q: "Kablo rakoru seçerken nelere dikkat etmeliyim?",
        a: "Kablo çapı, koruma sınıfı (IP), malzeme (pirinç, paslanmaz, poliamid), kullanım ortamı (exproof / marine) ve sızdırmazlık ihtiyacı belirleyici faktörlerdir. Uygulamanıza en uygun rakoru teknik ekibimizle birlikte seçebilirsiniz.",
      },
      {
        q: "Siparişim ne kadar sürede teslim edilir?",
        a: "Stokta bulunan ürünlerde siparişleriniz 1-2 iş günü içinde kargoya teslim edilir. Proje bazlı özel üretimlerde teslim süresi proje kapsamına göre değişiklik göstermektedir.",
      },
    ],
  },
  en: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions",
    intro:
      "Here you can find answers to the most common questions about our products, certifications and services.",
    moreTitle: "Have another question?",
    moreDesc: "Our expert team is happy to help you.",
    contactBtn: "Contact Us",
    imageAlt: "Field engineer in a hard hat reviewing on a tablet in front of a refinery",
    faqs: [
      {
        q: "Which standards do your ex-proof products comply with?",
        a: "Our ex-proof products are offered for hazardous-area use within the framework of ATEX (2014/34/EU) and the related IEC/EN 60079 standards. You can clarify the protection type and certification details suitable for your project with our technical team.",
      },
      {
        q: "What is an ATEX certificate?",
        a: "ATEX is the European Union directive (2014/34/EU) governing the safety of equipment used in explosive atmospheres. ATEX-certified products demonstrate that they can be safely used in areas with a gas or dust explosion risk.",
      },
      {
        q: "In which environments can your products be used?",
        a: "They can be safely used in hazardous areas with a gas or dust explosion risk (Zone 1/2, 21/22) and in harsh field conditions, including petrochemical, refinery, ship and marine, food, pharmaceutical and general industrial facilities.",
      },
      {
        q: "What are EMT conduit systems and what advantages do they offer?",
        a: "EMT (Electrical Metallic Tubing) is a steel conduit system that protects electrical cables against mechanical impact and external factors. With its durable structure, easy installation and long service life, it offers a safe cable protection solution.",
      },
      {
        q: "What should I consider when selecting a cable gland?",
        a: "Cable diameter, protection class (IP), material (brass, stainless steel, polyamide), operating environment (ex-proof / marine) and sealing requirements are the determining factors. You can select the most suitable gland for your application together with our technical team.",
      },
      {
        q: "How long does delivery of my order take?",
        a: "For in-stock products, your orders are dispatched within 1-2 business days. For project-based custom production, the lead time varies according to the scope of the project.",
      },
    ],
  },
} as const;

export function FaqSection({ locale = "tr" }: { locale?: Locale }) {
  const t = faqText[locale];
  const faqs = t.faqs;
  const contactHref = localizeHref("/iletisim", locale);
  const [open, setOpen] = useState(0);

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28" aria-labelledby="faq-heading">
      {/* hafif teknik grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#0F172A 1px, transparent 1px), linear-gradient(90deg, #0F172A 1px, transparent 1px)",
          backgroundSize: "46px 46px",
        }}
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-5 lg:gap-14 lg:px-8">
        {/* ---- SOL (40%) — görsel + overlay (sağ kolonla aynı yükseklik) ---- */}
        <div className="lg:col-span-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] shadow-[0_40px_90px_-45px_rgba(15,23,42,0.5)] lg:aspect-auto lg:h-full">
            <Image
              src="/faq-engineer.png"
              alt={t.imageAlt}
              fill
              sizes="(min-width:1024px) 700px, 100vw"
              unoptimized
              className="object-cover object-[60%_center]"
            />
            {/* sadece altta hafif gradyan — metin okunur, görsel aydınlık kalır */}
            <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#0f172a]/85 via-[#0f172a]/15 to-transparent" />

            {/* blueprint dekor */}
            <svg className="pointer-events-none absolute right-4 top-4 h-24 w-24 text-white/15" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
              <circle cx="50" cy="50" r="46" />
              <circle cx="50" cy="50" r="30" strokeDasharray="2 5" />
              <path d="M50 2v96M2 50h96" />
            </svg>

            {/* içerik overlay */}
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="h-px w-8" style={{ backgroundColor: YELLOW }} />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-[#FFD24A]">
                  {t.eyebrow}
                </span>
              </div>
              <h2
                id="faq-heading"
                className="mt-3 font-[family-name:var(--font-montserrat)] text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold leading-tight tracking-[-0.02em]"
              >
                <span className="text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.6)]">
                  {t.title}
                </span>
              </h2>
              <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-white/90 [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">
                {t.intro}
              </p>
            </div>
          </div>
        </div>

        {/* ---- SAĞ (60%) — accordion + CTA ---- */}
        <div className="lg:col-span-3">
          <div className="flex flex-col gap-3">
            {faqs.map((f, i) => {
              const isOpen = i === open;
              return (
                <div
                  key={f.q}
                  className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                    isOpen
                      ? "border-[#FFC600]/45 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.3)]"
                      : "border-[#E5E7EB] hover:border-slate-300"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="font-[family-name:var(--font-montserrat)] text-[15px] font-bold leading-snug text-[#0F172A] sm:text-[16px]">
                      {f.q}
                    </span>
                    <span
                      className={`ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        isOpen ? "bg-[#FFC600] text-[#0F172A]" : "bg-slate-100 text-[#475569]"
                      }`}
                    >
                      {isOpen ? <MinusIcon className="h-4 w-4" /> : <PlusIcon className="h-4 w-4" />}
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="px-5 pb-5 text-[14px] leading-relaxed text-[#475569] sm:px-6">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ---- alt destek CTA kartı ---- */}
          <div className="mt-6 flex flex-col items-start gap-4 rounded-2xl border border-[#E5E7EB] bg-slate-50 p-6 sm:flex-row sm:items-center">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#FFC600]">
              <HeadsetIcon className="h-6 w-6" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-[family-name:var(--font-montserrat)] text-[16px] font-bold text-[#0F172A]">
                {t.moreTitle}
              </p>
              <p className="mt-0.5 text-[14px] text-[#475569]">
                {t.moreDesc}
              </p>
            </div>
            <a
              href={contactHref}
              className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#FFC600] px-7 text-[14px] font-semibold text-[#0F172A] shadow-[0_12px_30px_-12px_rgba(255,198,0,0.6)] ring-1 ring-black/5 transition hover:brightness-[1.06] active:scale-[0.98]"
            >
              {t.contactBtn}
              <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { getCategories } from "@/lib/products";
import type { Locale } from "@/i18n/config";

const contactFormText = {
  tr: {
    budgets: [
      "Henüz netleşmedi",
      "₺50.000 altı",
      "₺50.000 – 250.000",
      "₺250.000 – 1.000.000",
      "₺1.000.000 +",
    ],
    subjectPrefix: "Teklif Talebi",
    mailLabels: {
      name: "Ad Soyad ",
      email: "E-posta  ",
      phone: "Telefon  ",
      company: "Şirket   ",
      product: "Ürün Grubu",
      budget: "Bütçe    ",
      message: "Mesaj:",
    },
    nameLabel: "Adınız Soyadınız",
    namePlaceholder: "Adınız Soyadınız",
    emailLabel: "E-posta",
    emailPlaceholder: "ornek@firma.com",
    phoneLabel: "Telefon",
    phonePlaceholder: "+90 5xx xxx xx xx",
    companyLabel: "Şirket",
    companyPlaceholder: "Şirket adı",
    budgetLabel: "Bütçe Aralığı",
    budgetSelect: "Seçiniz",
    productLabel: "İlgilendiğiniz Ürün Grubu",
    productSelect: "Ürün grubu seçiniz",
    messageLabel: "Mesajınız",
    messagePlaceholder:
      "Projeniz ve teknik ihtiyaçlarınız hakkında kısaca bilgi verin…",
    submit: "Teklif Gönder",
    sentNote: "E-posta uygulamanız açıldı — göndererek tamamlayın.",
    idleNote: "Yanıt süremiz genellikle 1 iş günüdür.",
  },
  en: {
    budgets: [
      "Not yet defined",
      "Under ₺50,000",
      "₺50,000 – 250,000",
      "₺250,000 – 1,000,000",
      "₺1,000,000 +",
    ],
    subjectPrefix: "Quote Request",
    mailLabels: {
      name: "Full Name  ",
      email: "Email      ",
      phone: "Phone      ",
      company: "Company    ",
      product: "Product Group",
      budget: "Budget     ",
      message: "Message:",
    },
    nameLabel: "Full Name",
    namePlaceholder: "Full Name",
    emailLabel: "Email",
    emailPlaceholder: "example@company.com",
    phoneLabel: "Phone",
    phonePlaceholder: "+90 5xx xxx xx xx",
    companyLabel: "Company",
    companyPlaceholder: "Company name",
    budgetLabel: "Budget Range",
    budgetSelect: "Select",
    productLabel: "Product Group of Interest",
    productSelect: "Select a product group",
    messageLabel: "Your Message",
    messagePlaceholder:
      "Briefly describe your project and technical requirements…",
    submit: "Send Request",
    sentNote: "Your email app has opened — send it to complete your request.",
    idleNote: "Our typical response time is 1 business day.",
  },
} as const;

const fieldBase =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[15px] text-white placeholder:text-white/35 outline-none transition focus:border-[#F5C518]/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-[#F5C518]/15";

const labelBase =
  "mb-1.5 block font-[family-name:var(--font-montserrat)] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#C7D2FE]/70";

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ContactForm({ locale = "tr" }: { locale?: Locale }) {
  const t = contactFormText[locale];
  const categories = getCategories(locale);
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const subject = `${t.subjectPrefix} — ${get("name")}${get("company") ? ` / ${get("company")}` : ""}`;
    const m = t.mailLabels;
    const body = [
      `${m.name}: ${get("name")}`,
      `${m.email}: ${get("email")}`,
      `${m.phone}: ${get("phone")}`,
      `${m.company}: ${get("company")}`,
      `${m.product}: ${get("product")}`,
      `${m.budget}: ${get("budget")}`,
      "",
      m.message,
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="cf-name" className={labelBase}>{t.nameLabel}</label>
        <input id="cf-name" name="name" required autoComplete="name" placeholder={t.namePlaceholder} className={fieldBase} />
      </div>

      <div>
        <label htmlFor="cf-email" className={labelBase}>{t.emailLabel}</label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder={t.emailPlaceholder} className={fieldBase} />
      </div>
      <div>
        <label htmlFor="cf-phone" className={labelBase}>{t.phoneLabel}</label>
        <input id="cf-phone" name="phone" type="tel" autoComplete="tel" placeholder={t.phonePlaceholder} className={fieldBase} />
      </div>

      <div>
        <label htmlFor="cf-company" className={labelBase}>{t.companyLabel}</label>
        <input id="cf-company" name="company" autoComplete="organization" placeholder={t.companyPlaceholder} className={fieldBase} />
      </div>
      <div>
        <label htmlFor="cf-budget" className={labelBase}>{t.budgetLabel}</label>
        <select id="cf-budget" name="budget" defaultValue="" className={`${fieldBase} appearance-none bg-[length:1.1rem] bg-[right_0.9rem_center] bg-no-repeat`} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='%23F5C518' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' viewBox='0 0 24 24'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}>
          <option value="" disabled className="bg-[#071D49]">{t.budgetSelect}</option>
          {t.budgets.map((b) => (
            <option key={b} value={b} className="bg-[#071D49]">{b}</option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="cf-product" className={labelBase}>{t.productLabel}</label>
        <select id="cf-product" name="product" defaultValue="" className={`${fieldBase} appearance-none bg-[length:1.1rem] bg-[right_0.9rem_center] bg-no-repeat`} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='%23F5C518' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' viewBox='0 0 24 24'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}>
          <option value="" disabled className="bg-[#071D49]">{t.productSelect}</option>
          {categories.map((c) => (
            <option key={c.title} value={c.title} className="bg-[#071D49]">{c.title}</option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className={labelBase}>{t.messageLabel}</label>
        <textarea id="cf-message" name="message" rows={4} required placeholder={t.messagePlaceholder} className={`${fieldBase} resize-none`} />
      </div>

      <div className="sm:col-span-2 mt-1 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex h-[54px] items-center justify-center gap-2 rounded-full bg-[#F5C518] px-9 text-[15px] font-bold text-[#071D49] shadow-[0_20px_44px_-14px_rgba(245,197,24,0.6)] transition hover:brightness-105 active:scale-[0.98]"
        >
          {t.submit}
          <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </button>
        <p className="text-[12.5px] leading-snug text-[#C7D2FE]/55" aria-live="polite">
          {sent ? t.sentNote : t.idleNote}
        </p>
      </div>
    </form>
  );
}

export function NewsletterForm() {
  const [done, setDone] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] p-1.5 pl-5 focus-within:border-[#F5C518]/50"
    >
      <input
        type="email"
        required
        aria-label="E-posta adresiniz"
        placeholder={done ? "Teşekkürler! Kaydınız alındı." : "E-posta adresiniz"}
        disabled={done}
        className="min-w-0 flex-1 bg-transparent text-[14px] text-white placeholder:text-white/40 focus:outline-none"
      />
      <button
        type="submit"
        className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-[#F5C518] px-5 text-[13px] font-bold text-[#071D49] transition hover:brightness-105 active:scale-95"
      >
        Abone Ol
      </button>
    </form>
  );
}

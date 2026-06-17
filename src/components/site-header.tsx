"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LanguageDropdown } from "@/components/language-dropdown";
import { getNav, site, type NavItem } from "@/lib/site";
import { localeFromPathname, localizeHref } from "@/i18n/config";

function isDropdown(
  item: NavItem,
): item is { label: string; children: { label: string; href: string }[] } {
  return "children" in item;
}

function isSimpleLink(item: NavItem): item is { label: string; href: string } {
  return "href" in item;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

const dropdownPanelClass =
  "relative min-w-[260px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white/98 py-2 shadow-[0_24px_56px_-16px_rgba(15,23,42,0.18)] backdrop-blur-xl";

const dropdownItemClass =
  "flex items-center gap-3 px-3.5 py-2.5 text-[13px] text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0f172a]";

const whatsappHref = `https://wa.me/${site.phoneTel.replace(/\D/g, "")}`;

const headerText = {
  tr: {
    mainMenu: "Ana menü",
    home: "Anasayfa",
    whatsappAria: "WhatsApp ile yazın",
    closeMenu: "Menüyü kapat",
    openMenu: "Menüyü aç",
    close: "Kapat",
    menu: "Menü",
  },
  en: {
    mainMenu: "Main menu",
    home: "Home",
    whatsappAria: "Message us on WhatsApp",
    closeMenu: "Close menu",
    openMenu: "Open menu",
    close: "Close",
    menu: "Menu",
  },
} as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const locale = localeFromPathname(pathname);
  const t = headerText[locale];
  const lx = (href: string) => localizeHref(href, locale);
  const nav = getNav(locale);
  const centerNavItems = nav.filter(
    (item) => !(isSimpleLink(item) && item.href === "/"),
  );

  // `/en` önekini kaldır — koyu hero tespiti dilden bağımsız olmalı.
  const bare = locale === "en" ? pathname.replace(/^\/en/, "") || "/" : pathname;
  const isHome = bare === "/";
  /** Üstte koyu (lacivert) hero bulunan sayfalar — header açık metin kullanmalı */
  const darkHeroPrefixes = ["/gizlilik-politikasi", "/kisisel-verilerin-korunmasi", "/blog", "/iletisim"];
  // ürün detay sayfası (/urunler/<kategori>/<slug>) lacivert hero kullanır → açık metin
  const isProductDetail = /^\/urunler\/[^/]+\/[^/]+/.test(bare);
  const hasDarkHero =
    isHome ||
    darkHeroPrefixes.some((p) => bare === p || bare.startsWith(`${p}/`)) ||
    isProductDetail;
  // not: kategori liste sayfası (/urunler/<kategori>) beyaz hero → koyu metin
  /** Koyu hero üstünde açık metin; beyaz hero'lu sayfalarda koyu metin */
  const overlay = hasDarkHero && !scrolled;
  const frosted = scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const navText = overlay
    ? "text-[13px] font-medium text-white/88 transition-colors hover:text-white"
    : "text-[13px] font-medium text-slate-700 transition-colors hover:text-[#0f172a]";

  const dotClass = overlay ? "text-white/35" : "text-slate-300";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        frosted
          ? "bg-white/72 shadow-[0_1px_0_rgba(15,23,42,0.04)] backdrop-blur-xl backdrop-saturate-150"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[3.75rem] max-w-7xl items-center justify-between gap-4 px-5 sm:h-[4.25rem] sm:px-8 lg:px-10">
        <Link
          href={lx("/")}
          className="group flex shrink-0 items-center rounded-lg p-0.5 outline-offset-4 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFC600]"
        >
          <Image
            src="/adanex-logo.png"
            alt={site.name}
            width={360}
            height={126}
            className={`h-8 w-auto origin-left transition duration-300 group-hover:opacity-90 sm:h-9 ${
              overlay
                ? "[filter:brightness(0)_invert(1)_drop-shadow(0_1px_6px_rgba(0,0,0,0.55))]"
                : ""
            }`}
            priority
          />
        </Link>

        <nav
          className="hidden min-w-0 flex-1 items-center justify-center lg:flex"
          aria-label={t.mainMenu}
        >
          <ul className="flex flex-wrap items-center justify-center">
            {centerNavItems.map((item, idx) => (
              <li key={item.label} className="flex items-center">
                {idx > 0 ? (
                  <span className={`mx-3.5 select-none text-sm leading-none ${dotClass}`} aria-hidden>
                    ·
                  </span>
                ) : null}
                {isDropdown(item) ? (
                  <div className="group relative">
                    <button
                      type="button"
                      className={`inline-flex items-center gap-1 ${navText}`}
                      aria-expanded={false}
                      aria-haspopup="true"
                    >
                      {item.label}
                      <ChevronDown className="opacity-60 transition-transform duration-200 group-hover:rotate-180" />
                    </button>
                    <div className="invisible absolute left-1/2 top-full z-50 w-max max-w-[min(100vw-2rem,340px)] -translate-x-1/2 pt-4 opacity-0 transition-[opacity,visibility] duration-200 ease-out group-hover:visible group-hover:opacity-100">
                      <div className={dropdownPanelClass}>
                        <div
                          className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#FFC600] via-[#01ACD3] to-[#FFC600]"
                          aria-hidden
                        />
                        <div className="pt-1">
                          {item.children.map((child, childIdx) => (
                            <a
                              key={child.href}
                              href={lx(child.href)}
                              className={dropdownItemClass}
                            >
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-50 text-[10px] font-bold text-[#01ACD3] ring-1 ring-slate-200/80">
                                {String(childIdx + 1).padStart(2, "0")}
                              </span>
                              <span className="leading-snug">{child.label}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : isSimpleLink(item) ? (
                  <a href={lx(item.href)} className={navText}>
                    {item.label}
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <div className="hidden lg:block">
            <LanguageDropdown tone={overlay ? "light" : "dark"} />
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.whatsappAria}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition sm:px-4 sm:py-2 ${
              overlay
                ? "border-white/45 text-white hover:border-white/70 hover:bg-white/10"
                : "border-slate-300/90 text-slate-700 hover:border-slate-400 hover:bg-slate-50 hover:text-[#0f172a]"
            }`}
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            className={`flex h-10 w-10 items-center justify-center rounded-full transition lg:hidden ${
              overlay
                ? "text-white/90 hover:bg-white/10"
                : "text-slate-800 hover:bg-slate-100/80"
            }`}
            aria-expanded={open}
            aria-label={open ? t.closeMenu : t.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? t.close : t.menu}</span>
            <span className="relative block h-2.5 w-[18px]">
              <span
                className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-all duration-200 ${
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 rounded-full bg-current transition-all duration-200 ${
                  open ? "scale-0 opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-all duration-200 ${
                  open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px] lg:hidden"
            aria-label={t.closeMenu}
            onClick={() => setOpen(false)}
          />
          <div className="fixed inset-x-4 top-[calc(env(safe-area-inset-top)+3.75rem+0.5rem)] z-50 max-h-[min(74vh,calc(100dvh-5rem))] overflow-y-auto rounded-2xl border border-slate-200/80 bg-white/96 p-4 shadow-[0_28px_72px_-20px_rgba(15,23,42,0.28)] backdrop-blur-xl sm:top-[calc(env(safe-area-inset-top)+4.25rem+0.5rem)] lg:hidden">
            <div className="mb-4">
              <LanguageDropdown
                menuInline
                tone="dark"
                onNavigate={() => {
                  setOpen(false);
                  setMobileOpen(null);
                }}
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <Link
                href={lx("/")}
                className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-slate-900 hover:bg-slate-50"
                onClick={() => setOpen(false)}
              >
                {t.home}
              </Link>
              {centerNavItems.map((item) =>
                isDropdown(item) ? (
                  <div
                    key={item.label}
                    className="overflow-hidden rounded-lg border border-slate-200/70"
                  >
                    <button
                      type="button"
                      className="flex w-full items-center justify-between px-3 py-2.5 text-left text-[15px] font-medium text-slate-900"
                      onClick={() =>
                        setMobileOpen((k) => (k === item.label ? null : item.label))
                      }
                    >
                      {item.label}
                      <ChevronDown
                        className={`text-slate-500 transition-transform duration-200 ${
                          mobileOpen === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                        mobileOpen === item.label ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="border-t border-slate-100 bg-slate-50/50 px-1 pb-1 pt-1">
                          {item.children.map((child) => (
                            <a
                              key={child.href}
                              href={lx(child.href)}
                              className="block rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-white hover:text-slate-900"
                              onClick={() => {
                                setOpen(false);
                                setMobileOpen(null);
                              }}
                            >
                              {child.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : isSimpleLink(item) ? (
                  <a
                    key={item.label}
                    href={lx(item.href)}
                    className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-slate-900 hover:bg-slate-50"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : null,
              )}
            </div>
            <div className="mt-4 border-t border-slate-100 pt-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-slate-300 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                onClick={() => setOpen(false)}
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </>
      ) : null}
    </header>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { localeChoices } from "@/lib/site";
import { switchLocalePath } from "@/i18n/config";

/**
 * flagcdn yalnızca belirli genişlikleri destekler; w24 gibi değerler 404 verir.
 * w20 / w40 doğrulandı (200 OK).
 */
function Flag({
  code,
  label,
  size,
  eager,
}: {
  code: string;
  label: string;
  size: "trigger" | "panel";
  eager?: boolean;
}) {
  const cdnW = size === "trigger" ? 20 : 40;
  const cssW = size === "trigger" ? "w-5" : "w-7";
  const cssH = size === "trigger" ? "h-3.5" : "h-5";

  return (
    <span
      className={`relative inline-flex shrink-0 overflow-hidden rounded-[2px] bg-slate-100 ring-1 ring-black/10 ${cssH} ${cssW}`}
    >
      <Image
        src={`https://flagcdn.com/w${cdnW}/${code}.png`}
        alt={label}
        width={cdnW}
        height={Math.round(cdnW * 0.67)}
        className="h-full w-full object-cover"
        sizes={size === "trigger" ? "20px" : "40px"}
        loading={eager ? "eager" : "lazy"}
      />
    </span>
  );
}

function Chevron({ open, tone }: { open: boolean; tone?: "light" | "dark" }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 transition-transform duration-200 ${
        tone === "light" ? "text-white/60" : "text-slate-400"
      } ${open ? "rotate-180" : ""}`}
      aria-hidden
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

type LanguageDropdownProps = {
  menuInline?: boolean;
  onNavigate?: () => void;
  /** Header hero üstünde açık, kaydırınca koyu metin */
  tone?: "light" | "dark";
};

export function LanguageDropdown({
  menuInline,
  onNavigate,
  tone = "dark",
}: LanguageDropdownProps) {
  const pathname = usePathname();
  const [panelOpen, setPanelOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const isEn = pathname === "/en" || pathname.startsWith("/en/");
  const current =
    localeChoices.find(
      (l) => (l.id === "en" && isEn) || (l.id === "tr" && !isEn),
    ) ?? localeChoices[0]!;

  const close = useCallback(() => setPanelOpen(false), []);

  useEffect(() => {
    let alive = true;
    const id = requestAnimationFrame(() => {
      if (alive) setPanelOpen(false);
    });
    return () => {
      alive = false;
      cancelAnimationFrame(id);
    };
  }, [pathname]);

  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [panelOpen, close]);

  useEffect(() => {
    if (!panelOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [panelOpen, close]);

  const panelClass = menuInline
    ? "mt-1 w-full rounded-md border border-slate-200/80 bg-white py-1 shadow-sm"
    : "absolute right-0 top-full z-[70] mt-1 min-w-[11.75rem] rounded-md border border-slate-200/80 bg-white py-1 shadow-md";

  const panel = (
    <div id={listId} role="listbox" aria-label={isEn ? "Language" : "Dil"} className={panelClass}>
      {localeChoices.map((opt) => {
        const active = opt.id === "en" ? isEn : !isEn;
        const target = switchLocalePath(pathname, opt.id);
        return (
          <Link
            key={opt.id}
            href={target}
            role="option"
            aria-selected={active}
            className={`flex w-full items-center gap-2.5 px-2 py-2 text-left text-[11px] transition ${
              active
                ? "bg-slate-100 font-medium text-slate-900"
                : "text-slate-600 hover:bg-slate-50"
            }`}
            onClick={() => {
              onNavigate?.();
              close();
            }}
          >
            <Flag
              code={opt.flagCode}
              label={opt.country}
              size="panel"
              eager={panelOpen}
            />
            <span className="min-w-0 flex-1 leading-snug">{opt.country}</span>
            <span className="shrink-0 text-[10px] leading-none text-slate-400">
              {opt.languageLabel}
            </span>
          </Link>
        );
      })}
    </div>
  );

  const triggerClass =
    tone === "light"
      ? "inline-flex items-center gap-1.5 rounded-md border-0 bg-transparent py-1 text-[13px] font-medium text-white/88 transition hover:text-white"
      : menuInline
        ? "flex w-full items-center justify-between gap-1.5 rounded-md border border-slate-200/80 bg-white/95 py-1 pl-1 pr-1.5 text-left text-[11px] font-medium text-slate-800 transition hover:border-slate-300"
        : "inline-flex items-center gap-1.5 rounded-md border-0 bg-transparent py-1 text-[13px] font-medium text-slate-700 transition hover:text-[#0f172a]";

  return (
    <div ref={rootRef} className={menuInline ? "w-full" : "relative shrink-0"}>
      <button
        type="button"
        className={triggerClass}
        aria-expanded={panelOpen}
        aria-controls={listId}
        aria-haspopup="listbox"
        onClick={() => setPanelOpen((v) => !v)}
      >
        <span className="flex min-w-0 flex-1 items-center gap-1.5">
          <Flag code={current.flagCode} label={current.country} size="trigger" />
          <span
            className={`truncate ${tone === "light" ? "text-inherit" : menuInline ? "text-slate-700" : "text-inherit"}`}
          >
            {current.languageLabel}
          </span>
        </span>
        <Chevron open={panelOpen} tone={tone} />
      </button>
      {panelOpen ? panel : null}
    </div>
  );
}

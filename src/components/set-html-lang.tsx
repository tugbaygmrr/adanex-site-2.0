"use client";

import { useEffect } from "react";

/** Geçici olarak `document.documentElement.lang` ayarlar (ör. /en). */
export function SetHtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = previous;
    };
  }, [lang]);
  return null;
}

"use client";

import { useEffect, useState, type ReactNode } from "react";

import type { Locale } from "@/data/types";
import { LanguageContext } from "@/lib/i18n";

const STORAGE_KEY = "historysite-locale";

const getDirection = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;

    if (saved) {
      setLocale(saved);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = getDirection(locale);
  }, [locale]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}


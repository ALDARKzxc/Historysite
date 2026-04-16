"use client";

import Link from "next/link";

import { languageNames, locales, resolveText, uiDictionary, useLanguage } from "@/lib/i18n";

export function SiteHeader() {
  const { locale, setLocale } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-white/50 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-primary text-sm font-bold text-white shadow-soft">
            HR
          </div>
          <div>
            <div className="font-semibold text-ink">{resolveText(uiDictionary.brand, locale)}</div>
            <div className="text-sm text-slate-500">ed-tech museum experience</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
          <Link href="/">{resolveText(uiDictionary.navHome, locale)}</Link>
          <Link href="/#timeline">{resolveText(uiDictionary.navTimeline, locale)}</Link>
          <Link href="/#curriculum">{resolveText(uiDictionary.navCurriculum, locale)}</Link>
          <Link href="/about">{resolveText(uiDictionary.navAbout, locale)}</Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden gap-2 rounded-full border border-white/60 bg-white/70 p-1 shadow-soft md:flex">
            {locales.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setLocale(item)}
                className={`rounded-full px-3 py-2 text-xs font-semibold transition ${
                  item === locale ? "bg-primary text-white" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {languageNames[item]}
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-white/60 bg-white/70 px-3 py-2 text-xs font-semibold text-slate-600 shadow-soft lg:flex">
            <span>+10 XP</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span>7 day streak</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span>Level 3</span>
          </div>
        </div>
      </div>
    </header>
  );
}


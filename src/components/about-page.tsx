"use client";

import Link from "next/link";

import { aboutTeam } from "@/data/site";
import { resolveText, uiDictionary, useLanguage } from "@/lib/i18n";

export function AboutPage() {
  const { locale } = useLanguage();
  const copy = {
    title: {
      en: "Human-centered project with academic ambitions",
      ru: "Проект с человеческим лицом и академическими амбициями",
      ar: "مشروع إنساني بطموحات أكاديمية",
      zh: "以人为本并具有学术追求的项目"
    },
    intro: {
      en: "This platform is conceived as a bridge between Russian history, language immersion, and modern educational interaction design.",
      ru: "Платформа задумана как мост между историей России, языковым погружением и современным образовательным интерактивом.",
      ar: "تم تصور هذه المنصة كجسر بين تاريخ روسيا والانغماس اللغوي وتصميم التفاعل التعليمي الحديث.",
      zh: "该平台旨在连接俄罗斯历史、语言沉浸式学习与现代教育交互设计。"
    },
    stageTwo: {
      en: "The current build includes the full curriculum map and sample longform lessons. The next editorial pass should expand every topic into a source-verified article with line-by-line translations.",
      ru: "Текущая сборка включает полную карту курса и образцы длинных уроков. Следующий редакционный этап должен превратить каждую тему в статью с проверкой источников и построчными переводами.",
      ar: "يتضمن الإصدار الحالي خريطة المنهج الكاملة ونماذج من الدروس المطولة. يجب أن توسع المرحلة التحريرية التالية كل موضوع إلى مقالة موثقة مع ترجمات سطرية.",
      zh: "当前版本包含完整课程地图和长文课例。下一轮编辑应将每个主题扩展为经来源核验并带逐行翻译的文章。"
    }
  };

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 lg:px-10">
      <section className="rounded-[2rem] bg-atlas p-8 shadow-soft lg:p-10">
        <div className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          {resolveText(uiDictionary.sectionAbout, locale)}
        </div>
        <h1 className="mt-2 text-4xl font-semibold text-ink lg:text-5xl">{resolveText(copy.title, locale)}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
          {resolveText(copy.intro, locale)}
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {aboutTeam.map((person) => (
          <article key={person.name} className="rounded-[1.8rem] border border-white/70 bg-white/80 p-6 shadow-soft">
            <div className="text-xl font-semibold text-ink">{person.name}</div>
            <p className="mt-3 text-sm leading-6 text-slate-500">{resolveText(person.role, locale)}</p>
          </article>
        ))}
      </section>

      <section className="rounded-[2rem] border border-white/70 bg-white/80 p-7 shadow-soft">
        <div className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          {resolveText(uiDictionary.sectionMethodology, locale)}
        </div>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
          {resolveText(uiDictionary.methodologyNote, locale)}
        </p>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">{resolveText(copy.stageTwo, locale)}</p>
      </section>

      <Link href="/" className="inline-flex w-fit rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-soft">
        {resolveText(uiDictionary.navHome, locale)}
      </Link>
    </main>
  );
}

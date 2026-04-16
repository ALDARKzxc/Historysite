"use client";

import Link from "next/link";

import { sourceMap } from "@/data/sources";
import type { Topic } from "@/data/types";
import { resolveText, uiDictionary, useLanguage } from "@/lib/i18n";

export function TopicPage({
  topic,
  relatedTopics
}: {
  topic: Topic;
  relatedTopics: Topic[];
}) {
  const { locale } = useLanguage();
  const article = topic.article;
  const relatedLabel = {
    en: "Related topics",
    ru: "Связанные темы",
    ar: "موضوعات مرتبطة",
    zh: "相关主题"
  };
  const relatedTitle = {
    en: "Continue through the same section",
    ru: "Продолжите внутри этого же раздела",
    ar: "واصل التعلم داخل هذا القسم",
    zh: "继续学习同一分区"
  };
  const backLabel = {
    en: "Back to atlas",
    ru: "Назад к атласу",
    ar: "العودة إلى الأطلس",
    zh: "返回总览"
  };
  const plannedExpansion = {
    en: "This topic is already wired into the curriculum tree, timeline, and database model. The next step is a source-by-source editorial expansion.",
    ru: "Эта тема уже встроена в дерево курса, таймлайн и модель базы данных. Следующий шаг — редакционное расширение с поэтапной сверкой источников.",
    ar: "هذا الموضوع مدمج بالفعل في شجرة المنهج والخط الزمني ونموذج قاعدة البيانات. الخطوة التالية هي التوسع التحريري مع مراجعة المصادر.",
    zh: "该主题已接入课程树、时间轴和数据库模型。下一步是按来源逐步扩展编辑内容。"
  };

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 lg:px-10">
      <section className="rounded-[2rem] bg-atlas p-8 shadow-soft lg:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            {topic.years}
          </span>
          <span className="rounded-full bg-white/80 px-4 py-2 text-xs font-semibold text-primary">
            {resolveText(
              topic.status === "detailed" ? uiDictionary.detailedArticle : uiDictionary.plannedArticle,
              locale
            )}
          </span>
        </div>
        <h1 className="mt-4 text-4xl font-semibold text-ink lg:text-5xl">{resolveText(topic.title, locale)}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">{resolveText(topic.summary, locale)}</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.42fr]">
        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-7 shadow-soft">
          {article ? (
            <div className="space-y-8">
              <p className="max-w-3xl text-base leading-7 text-slate-600">{resolveText(article.overview, locale)}</p>
              <p className="text-sm leading-6 text-slate-500">{resolveText(uiDictionary.subtitlesNote, locale)}</p>

              {article.sections.map((section) => (
                <section key={section.heading.en} className="space-y-4">
                  <h2 className="text-2xl font-semibold text-ink">{resolveText(section.heading, locale)}</h2>
                  {section.paragraphs.map((paragraph) => {
                    const primary =
                      locale === "ru"
                        ? paragraph.ru
                        : locale === "ar"
                          ? paragraph.ar ?? paragraph.en
                          : locale === "zh"
                            ? paragraph.zh ?? paragraph.en
                            : paragraph.en;

                    return (
                      <div key={`${section.heading.en}-${paragraph.en}`} className="space-y-2">
                        <p className="text-base leading-8 text-slate-700">{primary}</p>
                        {locale !== "ru" ? (
                          <p className="text-sm leading-7 text-slate-400">{paragraph.ru}</p>
                        ) : null}
                      </div>
                    );
                  })}
                </section>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-base leading-7 text-slate-600">{resolveText(uiDictionary.articleQueueNote, locale)}</p>
              <p className="text-sm leading-6 text-slate-500">{resolveText(plannedExpansion, locale)}</p>
            </div>
          )}
        </div>

        <aside className="space-y-6">
          <section className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-soft">
            <h2 className="text-lg font-semibold text-ink">{resolveText(uiDictionary.keyDates, locale)}</h2>
            <div className="mt-4 space-y-3">
              {(article?.keyDates ?? []).map((date) => (
                <div key={`${date.year}-${date.label.en}`} className="rounded-[1.2rem] bg-background p-4">
                  <div className="text-sm font-semibold text-accent">{date.year}</div>
                  <div className="mt-1 text-sm text-slate-600">{resolveText(date.label, locale)}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-soft">
            <h2 className="text-lg font-semibold text-ink">{resolveText(uiDictionary.sources, locale)}</h2>
            <div className="mt-4 space-y-3">
              {(article?.sources ?? []).map((id) => {
                const source = sourceMap.get(id);

                if (!source) {
                  return null;
                }

                return (
                  <div key={id} className="rounded-[1.2rem] bg-background p-4">
                    <div className="text-sm font-semibold text-ink">{source.title}</div>
                    <div className="mt-1 text-sm text-slate-500">{source.author}</div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-soft">
            <h2 className="text-lg font-semibold text-ink">{resolveText(uiDictionary.quizPreview, locale)}</h2>
            <div className="mt-4 space-y-3">
              {(article?.quizPreview ?? []).map((item) => (
                <div key={`${item.type}-${item.prompt.en}`} className="rounded-[1.2rem] bg-background p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{item.type}</div>
                  <div className="mt-2 text-sm text-slate-600">{resolveText(item.prompt, locale)}</div>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </section>

      <section className="rounded-[2rem] border border-white/70 bg-white/80 p-7 shadow-soft">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">{resolveText(relatedLabel, locale)}</div>
            <h2 className="mt-2 text-2xl font-semibold text-ink">{resolveText(relatedTitle, locale)}</h2>
          </div>
          <Link href="/" className="text-sm font-semibold text-primary">{resolveText(backLabel, locale)}</Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {relatedTopics.map((item) => (
            <Link key={item.slug} href={`/topics/${item.slug}`} className="rounded-[1.5rem] bg-background p-5 shadow-soft transition hover:-translate-y-1">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{item.years}</div>
              <h3 className="mt-2 text-lg font-semibold text-ink">{resolveText(item.title, locale)}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">{resolveText(item.summary, locale)}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

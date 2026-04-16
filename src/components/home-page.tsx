"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Clock3, Flame, Sparkles, Trophy } from "lucide-react";

import { achievementPreview, stats } from "@/data/site";
import type { HistoricalPeriod, Topic } from "@/data/types";
import { resolveText, uiDictionary, useLanguage } from "@/lib/i18n";

export function HomePage({
  periods,
  featuredTopics
}: {
  periods: HistoricalPeriod[];
  featuredTopics: Topic[];
}) {
  const { locale } = useLanguage();
  const copy = {
    timelineTitle: {
      en: "12 eras, one navigable historical atlas",
      ru: "12 эпох в одном навигационном историческом атласе",
      ar: "12 حقبة في أطلس تاريخي واحد قابل للتصفح",
      zh: "12个时代组成的可导航历史图谱"
    },
    scrollHint: {
      en: "scroll horizontally",
      ru: "горизонтальная прокрутка",
      ar: "مرر أفقيًا",
      zh: "横向滚动"
    },
    curriculumTitle: {
      en: "Epoch -> Section -> Topic -> Article -> Quiz",
      ru: "Эпоха -> Раздел -> Тема -> Статья -> Тест",
      ar: "العصر -> القسم -> الموضوع -> المقالة -> الاختبار",
      zh: "时代 -> 分区 -> 主题 -> 文章 -> 测验"
    },
    gamificationTitle: {
      en: "Duolingo-style momentum for historical study",
      ru: "Игровой ритм обучения в духе Duolingo",
      ar: "إيقاع تعلّم مستوحى من Duolingo",
      zh: "Duolingo 风格的历史学习节奏"
    },
    featuredTitle: {
      en: "Detailed samples for the editorial standard",
      ru: "Образцы полных статей для редакционного стандарта",
      ar: "نماذج تفصيلية لمعيار التحرير",
      zh: "用于编辑标准的长文示例"
    },
    methodologyTitle: {
      en: "Built for academic verification, not random summaries",
      ru: "Сделано для академической проверки, а не для случайных пересказов",
      ar: "مصمم للتحقق الأكاديمي لا للملخصات العشوائية",
      zh: "面向学术核验，而非随意摘要"
    },
    achievementsTitle: {
      en: "Progress milestones and course identity",
      ru: "Вехи прогресса и идентичность курса",
      ar: "محطات التقدم وهوية الدورة",
      zh: "进度里程碑与课程身份"
    }
  };

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-10 lg:px-10 lg:py-14">
      <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="rounded-[2rem] bg-atlas p-8 shadow-soft lg:p-12"
        >
          <div className="mb-5 inline-flex rounded-full border border-white/70 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            {resolveText(uiDictionary.heroEyebrow, locale)}
          </div>
          <h1 className="max-w-3xl text-5xl font-semibold leading-tight text-ink lg:text-6xl">
            {resolveText(uiDictionary.heroTitle, locale)}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            {resolveText(uiDictionary.heroSubtitle, locale)}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="#curriculum" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5">
              {resolveText(uiDictionary.startLearning, locale)}
            </Link>
            <Link href="#timeline" className="rounded-full border border-primary/20 bg-white/80 px-6 py-3 text-sm font-semibold text-primary shadow-soft transition hover:-translate-y-0.5">
              {resolveText(uiDictionary.exploreTimeline, locale)}
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="grid gap-4"
        >
          {stats.map((item) => (
            <div key={item.value} className="rounded-[1.8rem] border border-white/70 bg-white/80 p-6 shadow-soft">
              <div className="text-4xl font-semibold text-ink">{item.value}</div>
              <div className="mt-2 text-sm text-slate-500">{resolveText(item.label, locale)}</div>
            </div>
          ))}
        </motion.div>
      </section>

      <section id="timeline" className="rounded-[2rem] border border-white/70 bg-white/80 p-7 shadow-soft lg:p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              {resolveText(uiDictionary.sectionTimeline, locale)}
            </div>
            <h2 className="mt-2 text-3xl font-semibold text-ink">{resolveText(copy.timelineTitle, locale)}</h2>
          </div>
          <div className="hidden rounded-full bg-background px-4 py-2 text-sm text-slate-500 md:block">
            {resolveText(copy.scrollHint, locale)}
          </div>
        </div>

        <div className="timeline-scroll flex gap-4 overflow-x-auto pb-2">
          {periods.map((period, index) => (
            <motion.article
              key={period.id}
              initial={{ opacity: 0, x: 22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              className="min-w-[280px] rounded-[1.7rem] bg-background p-5 shadow-soft"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{period.years}</div>
              <h3 className="mt-3 text-xl font-semibold text-ink">{resolveText(period.title, locale)}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{resolveText(period.description, locale)}</p>
              <div className="mt-4 text-sm text-slate-500">
                {period.sections.reduce((sum, section) => sum + section.topics.length, 0)} topics
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="curriculum" className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-7 shadow-soft">
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            {resolveText(uiDictionary.sectionCurriculum, locale)}
          </div>
          <h2 className="mt-2 text-3xl font-semibold text-ink">{resolveText(copy.curriculumTitle, locale)}</h2>
          <div className="mt-6 grid gap-4">
            {periods.map((period) => (
              <div key={period.id} className="rounded-[1.5rem] bg-background p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-ink">{resolveText(period.title, locale)}</h3>
                    <p className="mt-1 text-sm text-slate-500">{period.years}</p>
                  </div>
                  <div className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary">
                    {period.sections.reduce((sum, section) => sum + section.topics.length, 0)}
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {period.sections.map((section) => (
                    <span key={section.id} className="rounded-full border border-white/70 bg-white px-3 py-2 text-xs font-medium text-slate-600">
                      {resolveText(section.title, locale)}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-7 shadow-soft">
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            {resolveText(uiDictionary.sectionGamification, locale)}
          </div>
          <h2 className="mt-2 text-3xl font-semibold text-ink">{resolveText(copy.gamificationTitle, locale)}</h2>
          <div className="mt-6 grid gap-4">
            {[
              { icon: Sparkles, title: "+10 XP", text: "Read a verified article" },
              { icon: BookOpen, title: "+25 XP", text: "Complete a mini-quiz" },
              { icon: Trophy, title: "+100 XP", text: "Finish a full era" },
              { icon: Flame, title: "Daily streak", text: "Keep a continuous learning habit" },
              { icon: Clock3, title: "5-12 min", text: "Short lessons for daily consistency" }
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 rounded-[1.5rem] bg-background p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-primary shadow-soft">
                  <item.icon size={20} />
                </div>
                <div>
                  <div className="font-semibold text-ink">{item.title}</div>
                  <div className="mt-1 text-sm text-slate-500">{item.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/70 bg-white/80 p-7 shadow-soft">
        <div className="flex items-end justify-between gap-4">
          <div>
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            {resolveText(uiDictionary.sectionFeatured, locale)}
          </div>
            <h2 className="mt-2 text-3xl font-semibold text-ink">{resolveText(copy.featuredTitle, locale)}</h2>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featuredTopics.map((topic) => (
            <Link
              key={topic.slug}
              href={`/topics/${topic.slug}`}
              className="group rounded-[1.8rem] bg-background p-5 shadow-soft transition hover:-translate-y-1"
            >
              <div className="card-collage h-40 rounded-[1.4rem]" />
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{topic.years}</div>
                  <h3 className="mt-2 text-xl font-semibold text-ink">{resolveText(topic.title, locale)}</h3>
                </div>
                <ArrowRight className="mt-1 text-primary transition group-hover:translate-x-1" size={18} />
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-500">{resolveText(topic.summary, locale)}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-7 shadow-soft">
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            {resolveText(uiDictionary.sectionMethodology, locale)}
          </div>
          <h2 className="mt-2 text-3xl font-semibold text-ink">{resolveText(copy.methodologyTitle, locale)}</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            {resolveText(uiDictionary.methodologyNote, locale)}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {["Soloviev", "Klyuchevsky", "Sakharov", "Russian historiography"].map((item) => (
              <span key={item} className="rounded-full border border-white/70 bg-background px-4 py-2 text-sm text-slate-600">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-7 shadow-soft">
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            {resolveText(uiDictionary.sectionAbout, locale)}
          </div>
          <h2 className="mt-2 text-3xl font-semibold text-ink">{resolveText(copy.achievementsTitle, locale)}</h2>
          <div className="mt-6 grid gap-4">
            {achievementPreview.map((item) => (
              <div key={item.title.en} className="rounded-[1.4rem] bg-background p-5">
                <div className="font-semibold text-ink">{resolveText(item.title, locale)}</div>
                <p className="mt-2 text-sm leading-6 text-slate-500">{resolveText(item.description, locale)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

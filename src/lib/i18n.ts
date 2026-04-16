import { createContext, useContext } from "react";

import type { Locale, LocalizedText } from "@/data/types";

export const locales: Locale[] = ["en", "ru", "ar", "zh"];

export const languageNames: Record<Locale, string> = {
  en: "English",
  ru: "Русский",
  ar: "العربية",
  zh: "中文"
};

export const uiDictionary = {
  brand: {
    en: "History of Russia",
    ru: "История России",
    ar: "تاريخ روسيا",
    zh: "俄罗斯历史"
  },
  navHome: { en: "Home", ru: "Главная", ar: "الرئيسية", zh: "首页" },
  navAbout: { en: "About", ru: "О нас", ar: "من نحن", zh: "关于我们" },
  navTimeline: { en: "Timeline", ru: "Таймлайн", ar: "الخط الزمني", zh: "时间轴" },
  navCurriculum: { en: "Curriculum", ru: "Программа", ar: "المنهج", zh: "课程结构" },
  navMethodology: { en: "Methodology", ru: "Методология", ar: "المنهجية", zh: "方法论" },
  heroEyebrow: {
    en: "Interactive history + language learning",
    ru: "Интерактивная история + изучение языка",
    ar: "تعلم تفاعلي للتاريخ واللغة",
    zh: "互动式历史与语言学习"
  },
  heroTitle: {
    en: "Learn the History of Russia",
    ru: "Изучайте историю России",
    ar: "تعلّم تاريخ روسيا",
    zh: "学习俄罗斯历史"
  },
  heroSubtitle: {
    en: "Interactive platform for studying Russian history and language.",
    ru: "Интерактивная платформа для изучения истории России и русского языка.",
    ar: "منصة تفاعلية لدراسة تاريخ روسيا واللغة الروسية.",
    zh: "用于学习俄罗斯历史和俄语的互动平台。"
  },
  startLearning: {
    en: "Start Learning",
    ru: "Начать обучение",
    ar: "ابدأ التعلّم",
    zh: "开始学习"
  },
  exploreTimeline: {
    en: "Explore Timeline",
    ru: "Изучить таймлайн",
    ar: "استكشف الخط الزمني",
    zh: "查看时间轴"
  },
  sectionTimeline: {
    en: "Interactive timeline",
    ru: "Интерактивный таймлайн",
    ar: "خط زمني تفاعلي",
    zh: "互动时间轴"
  },
  sectionCurriculum: {
    en: "Course map",
    ru: "Карта курса",
    ar: "خريطة الدورة",
    zh: "课程地图"
  },
  sectionFeatured: {
    en: "Featured articles",
    ru: "Избранные статьи",
    ar: "مقالات مختارة",
    zh: "精选文章"
  },
  sectionGamification: {
    en: "Learning loop",
    ru: "Игровой цикл обучения",
    ar: "حلقة التعلّم",
    zh: "学习循环"
  },
  sectionMethodology: {
    en: "Academic foundation",
    ru: "Академическая основа",
    ar: "الأساس الأكاديمي",
    zh: "学术基础"
  },
  sectionAbout: {
    en: "Project team",
    ru: "Команда проекта",
    ar: "فريق المشروع",
    zh: "项目团队"
  },
  xpLabel: { en: "XP", ru: "XP", ar: "نقاط XP", zh: "经验值" },
  streakLabel: { en: "Streak", ru: "Серия", ar: "السلسلة", zh: "连续学习" },
  levelLabel: { en: "Level", ru: "Уровень", ar: "المستوى", zh: "等级" },
  detailedArticle: { en: "Detailed article", ru: "Полная статья", ar: "مقالة كاملة", zh: "完整文章" },
  plannedArticle: { en: "In editorial queue", ru: "В редакционной очереди", ar: "في قائمة التحرير", zh: "编辑队列中" },
  keyDates: { en: "Key dates", ru: "Ключевые даты", ar: "تواريخ مهمة", zh: "关键日期" },
  sources: { en: "Sources", ru: "Источники", ar: "المصادر", zh: "资料来源" },
  quizPreview: { en: "Quiz preview", ru: "Превью теста", ar: "معاينة الاختبار", zh: "测试预览" },
  readArticle: { en: "Open article", ru: "Открыть статью", ar: "افتح المقالة", zh: "打开文章" },
  articleQueueNote: {
    en: "This topic already exists in the curriculum map. A verified longform article will be added after source curation.",
    ru: "Тема уже включена в карту курса. Проверенная полная статья будет добавлена после этапа сверки источников.",
    ar: "هذا الموضوع уже موجود في خريطة الدورة. ستُضاف مقالة موثقة بعد مراجعة المصادر.",
    zh: "该主题已纳入课程地图。经核验的长文文章将在史料校对阶段补充。"
  },
  subtitlesNote: {
    en: "Foreign-language mode shows the selected language with Russian support lines when available.",
    ru: "В иностранном режиме основной текст сопровождается русскими строками-подсказками, когда перевод уже подготовлен.",
    ar: "يعرض وضع اللغة الأجنبية النص المختار مع سطور روسية مساعدة عندما تكون الترجمة جاهزة.",
    zh: "外语模式会在可用时显示目标语言正文及俄语辅助行。"
  },
  methodologyNote: {
    en: "Content model is based on classic Russian academic historiography and is designed for article-by-article verification.",
    ru: "Контентная модель опирается на классическую российскую академическую историографию и рассчитана на поэтапную верификацию статей.",
    ar: "يعتمد نموذج المحتوى على التأريخ الأكاديمي الروسي الكلاسيكي ومصمم للتحقق المرحلي من المقالات.",
    zh: "内容模型基于俄罗斯经典学院派史学，并支持逐篇核验。"
  }
} satisfies Record<string, LocalizedText>;

export const LanguageContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
} | null>(null);

export const resolveText = (value: LocalizedText, locale: Locale) =>
  value[locale] ?? value.en ?? value.ru;

export const useLanguage = () => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
};

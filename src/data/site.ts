import type { LocalizedText } from "@/data/types";

const t = (en: string, ru: string, ar?: string, zh?: string): LocalizedText => ({
  en,
  ru,
  ar,
  zh
});

export const siteMeta = {
  title: "Learn the History of Russia",
  description:
    "Interactive platform for studying Russian history and language through timelines, articles, quizzes, and progress mechanics."
};

export const stats = [
  { value: "228", label: t("Topics planned", "Тем в карте курса", "موضوعًا مخططًا", "规划主题") },
  { value: "12", label: t("Historical periods", "Исторических эпох", "فترة تاريخية", "历史时期") },
  { value: "4", label: t("Interface languages", "Языка интерфейса", "لغات الواجهة", "界面语言") },
  { value: "220+", label: t("Longform articles target", "Цель по статьям", "مستهدف المقالات", "长文目标") }
];

export const achievementPreview = [
  {
    title: t("First Step", "Первый шаг", "الخطوة الأولى", "第一步"),
    description: t("Read your first article", "Прочитать первую статью", "اقرأ مقالتك الأولى", "阅读第一篇文章")
  },
  {
    title: t("Expert of Rus", "Знаток Руси", "خبир روس", "罗斯专家"),
    description: t("Finish the Ancient Rus module", "Завершить модуль Древней Руси", "أكمل وحدة روس القديمة", "完成古罗斯模块")
  },
  {
    title: t("History Master", "Мастер истории", "سيد التاريخ", "历史大师"),
    description: t("Complete the full course map", "Пройти всю карту курса", "أكمل الخريطة التعليمية كاملة", "完成完整课程地图")
  }
];

export const aboutTeam = [
  {
    name: "Газаев Алихан Абдуллахович",
    role: t("Student of MADI, group 1бИВТн2", "Студент МАДИ, группа 1бИВТн2", "طالب في جامعة MADI، المجموعة 1бИВТн2", "莫斯科汽车公路学院学生，1бИВТн2组")
  },
  {
    name: "Мурзин Матвей Владимирович",
    role: t("Student of MADI, group 1бИВТн2", "Студент МАДИ, группа 1бИВТн2", "طالب في جامعة MADI، المجموعة 1бИВТн2", "莫斯科汽车公路学院学生，1бИВТн2组")
  },
  {
    name: "Якименко Алексей Сергеевич",
    role: t("Student of MADI, group 1бИВТн2", "Студент МАДИ, группа 1бИВТн2", "طالب في جامعة MADI، المجموعة 1бИВТн2", "莫斯科汽车公路学院学生，1бИВТн2组")
  }
];


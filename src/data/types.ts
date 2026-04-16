export type Locale = "en" | "ru" | "ar" | "zh";

export type LocalizedText = {
  en: string;
  ru: string;
  ar?: string;
  zh?: string;
};

export type SourceEntry = {
  id: string;
  title: string;
  author: string;
  note: string;
  url?: string;
};

export type ArticleParagraph = LocalizedText;

export type ArticleSection = {
  heading: LocalizedText;
  paragraphs: ArticleParagraph[];
};

export type ArticleDetail = {
  readingMinutes: number;
  overview: LocalizedText;
  keyDates: Array<{
    year: string;
    label: LocalizedText;
  }>;
  sections: ArticleSection[];
  figures: Array<{
    name: LocalizedText;
    role: LocalizedText;
  }>;
  sources: string[];
  quizPreview: Array<{
    type: "multiple-choice" | "chronology" | "matching" | "map";
    prompt: LocalizedText;
  }>;
  availableLanguages: Locale[];
};

export type Topic = {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  years: string;
  imageHint: string[];
  status: "detailed" | "planned";
  article?: ArticleDetail;
};

export type TopicSection = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  imageHint: string[];
  topics: Topic[];
};

export type HistoricalPeriod = {
  id: string;
  title: LocalizedText;
  years: string;
  description: LocalizedText;
  sections: TopicSection[];
};


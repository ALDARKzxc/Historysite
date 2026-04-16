import { allTopics, featuredTopicSlugs, historicalPeriods } from "@/data/curriculum";

export const getTopicBySlug = (slug: string) =>
  allTopics.find((topic) => topic.slug === slug);

export const getFeaturedTopics = () =>
  featuredTopicSlugs
    .map((slug) => getTopicBySlug(slug))
    .filter((topic): topic is NonNullable<typeof topic> => Boolean(topic));

export const getRelatedTopics = (slug: string, limit = 4) => {
  for (const period of historicalPeriods) {
    for (const section of period.sections) {
      const hasTopic = section.topics.some((topic) => topic.slug === slug);

      if (hasTopic) {
        return section.topics.filter((topic) => topic.slug !== slug).slice(0, limit);
      }
    }
  }

  return [];
};

export const getCurriculumStats = () => ({
  periods: historicalPeriods.length,
  topics: allTopics.length
});


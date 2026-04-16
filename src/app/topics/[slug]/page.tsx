import { notFound } from "next/navigation";

import { TopicPage } from "@/components/topic-page";
import { allTopics } from "@/data/curriculum";
import { getRelatedTopics, getTopicBySlug } from "@/lib/content";

export function generateStaticParams() {
  return allTopics.map((topic) => ({ slug: topic.slug }));
}

export default async function TopicRoute({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);

  if (!topic) {
    notFound();
  }

  return <TopicPage topic={topic} relatedTopics={getRelatedTopics(slug)} />;
}


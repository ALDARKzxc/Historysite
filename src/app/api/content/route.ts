import { NextResponse } from "next/server";

import { historicalPeriods } from "@/data/curriculum";
import { getCurriculumStats, getFeaturedTopics } from "@/lib/content";

export async function GET() {
  return NextResponse.json({
    stats: getCurriculumStats(),
    periods: historicalPeriods.map((period) => ({
      id: period.id,
      years: period.years,
      title: period.title,
      sections: period.sections.map((section) => ({
        id: section.id,
        title: section.title,
        topics: section.topics.length
      }))
    })),
    featuredTopics: getFeaturedTopics().map((topic) => ({
      slug: topic.slug,
      title: topic.title,
      years: topic.years,
      status: topic.status
    }))
  });
}


import { HomePage } from "@/components/home-page";
import { historicalPeriods } from "@/data/curriculum";
import { getFeaturedTopics } from "@/lib/content";

export default function Page() {
  return <HomePage periods={historicalPeriods} featuredTopics={getFeaturedTopics()} />;
}


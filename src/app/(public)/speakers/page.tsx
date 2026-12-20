import { speakers } from "@/features/speakers/data/speakers";
import { AllSpeakersPage } from "@/features/speakers/components/AllSpeakersPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("Speakers", "Explore the complete E-Summit speaker lineup at IIIT Nagpur.", "/speakers");

export default function Page() {
  return <AllSpeakersPage speakers={speakers} />;
}

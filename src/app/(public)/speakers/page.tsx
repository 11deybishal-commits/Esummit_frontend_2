import { currentSpeakers, speakers } from "@/features/speakers/data/speakers";
import { AllSpeakersPage } from "@/features/speakers/components/AllSpeakersPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata(
  "Speakers",
  "Meet our E-Summit 2027 keynote speakers and explore the past speakers who graced IIIT Nagpur.",
  "/speakers",
);

export default function Page() {
  return <AllSpeakersPage currentSpeakers={currentSpeakers} pastSpeakers={speakers} />;
}

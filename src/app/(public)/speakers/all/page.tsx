import { AllSpeakersPage } from "@/features/speakers/components/AllSpeakersPage";
import { speakers } from "@/features/speakers/data/speakers";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata(
  "All Speakers",
  "Complete speaker lineup for E-Summit at IIIT Nagpur.",
  "/speakers/all",
);

export default function Page() {
  return <AllSpeakersPage speakers={speakers} />;
}

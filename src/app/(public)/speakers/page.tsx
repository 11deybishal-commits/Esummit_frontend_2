import { speakers } from "@/features/speakers/data/speakers";
import { AllSpeakersPage } from "@/features/speakers/components/AllSpeakersPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("Speakers", "Meet the entrepreneurs, educators and industry leaders speaking at E-Summit 2027, IIIT Nagpur.", "/speakers");

export default function Page() {
  return <AllSpeakersPage speakers={speakers} />;
}

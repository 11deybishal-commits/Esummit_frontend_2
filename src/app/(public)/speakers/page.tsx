import { speakers } from "@/features/speakers/data/speakers";
import { AllSpeakersPage } from "@/features/speakers/components/AllSpeakersPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("Our Past Speakers", "Meet the entrepreneurs, educators and industry leaders who have spoken at E-Summit, IIIT Nagpur.", "/speakers");

export default function Page() {
  return <AllSpeakersPage speakers={speakers} />;
}

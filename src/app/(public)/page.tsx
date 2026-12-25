import { getAllEvents } from "@/features/events/api/events";
import HomePage from "@/features/home/components/HomePage";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/shared/JsonLd";
import { site, absoluteUrl } from "@/config/site";

export const metadata = pageMetadata("E-Summit 2027", "Discover E-Summit 2027 at IIIT Nagpur: entrepreneurship events, startup competitions, hands-on workshops and inspiring speakers for students and founders.", "/");

export default async function Page() {
  const events = await getAllEvents();
  return <><HomePage eventCount={events.length} /><JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: absoluteUrl("/"), logo: absoluteUrl("/images/events/e-summit-logo.png"), description: site.description, address: { "@type": "PostalAddress", addressLocality: "Nagpur", addressRegion: "Maharashtra", addressCountry: "IN" }, parentOrganization: { "@type": "CollegeOrUniversity", name: "Indian Institute of Information Technology, Nagpur", url: "https://iiitn.ac.in" } }} /></>;
}

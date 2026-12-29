import type { MetadataRoute } from "next";
import { publicNavigation } from "@/config/navigation";
import { absoluteUrl } from "@/config/site";
import { getAllEvents } from "@/features/events/api/events";
import { workshops, workshopPath } from "@/features/events/data/workshops";
import { eventPath } from "@/features/events/utils/event-path";
import { allSpeakers } from "@/features/speakers/data/speakers";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const events = await getAllEvents();
  return [
    ...publicNavigation.filter(({ href }) => !href.includes("#")).map(({ href }) => href),
    ...events.map(({ slug }) => eventPath(slug)),
    ...workshops.map(({ slug }) => workshopPath(slug)),
    ...allSpeakers.map(({ slug }) => `/speakers/${slug}`),
  ].map((path) => ({ url: absoluteUrl(path) }));
}

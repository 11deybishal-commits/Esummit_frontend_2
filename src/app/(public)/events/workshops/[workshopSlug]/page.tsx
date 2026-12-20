import { notFound } from "next/navigation";
import { getEventBySlug } from "@/features/events/api/events";
import { EventDetails } from "@/features/events/components/EventDetails";
import { getWorkshopBySlug, workshops, workshopPath } from "@/features/events/data/workshops";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

type Props = PageProps<"/events/workshops/[workshopSlug]">;

async function resolveWorkshop({ params }: Props) {
  return getWorkshopBySlug((await params).workshopSlug) ?? notFound();
}

export function generateStaticParams() {
  return workshops.map(({ slug }) => ({ workshopSlug: slug }));
}

export async function generateMetadata(props: Props) {
  const workshop = await resolveWorkshop(props);
  return pageMetadata(workshop.title, workshop.summary, workshopPath(workshop.slug));
}

export default async function Page(props: Props) {
  const workshop = await resolveWorkshop(props);
  const event = await getEventBySlug("workshops");
  if (!event) notFound();
  return <EventDetails event={event} workshop={workshop} />;
}

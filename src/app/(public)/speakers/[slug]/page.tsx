import { notFound } from "next/navigation";
import { SpeakerDetails } from "@/features/speakers/components/SpeakerDetails";
import { speakers } from "@/features/speakers/data/speakers";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

type Props = PageProps<"/speakers/[slug]">;

async function resolveSpeaker({ params }: Props) {
  const { slug } = await params;
  const index = speakers.findIndex((speaker) => speaker.slug === slug);
  if (index < 0) notFound();
  return { speaker: speakers[index], index };
}

export function generateStaticParams() {
  return speakers.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: Props) {
  const { speaker } = await resolveSpeaker(props);
  return pageMetadata(
    speaker.name,
    speaker.shortBio,
    `/speakers/${speaker.slug}`,
  );
}

export default async function Page(props: Props) {
  const { speaker, index } = await resolveSpeaker(props);
  return <SpeakerDetails speaker={speaker} index={index} total={speakers.length} />;
}

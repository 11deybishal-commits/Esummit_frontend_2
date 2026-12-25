import { getAllEvents } from "@/features/events/api/events";
import EventsPage from "@/features/events/components/EventsPage";
import { pageMetadata } from "@/lib/seo/metadata";
import { Cuprum, Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-events",
  display: "swap",
});
const cuprum = Cuprum({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-events-caption",
  display: "swap",
});

export const metadata = pageMetadata("Events & Competitions", "Explore E-Summit 2027 events at IIIT Nagpur, including startup challenges, business competitions, workshops and the full summit programme.", "/events");

export default async function Page() {
  return (
    <EventsPage
      events={await getAllEvents()}
      className={`${spaceGrotesk.variable} ${cuprum.variable}`}
    />
  );
}

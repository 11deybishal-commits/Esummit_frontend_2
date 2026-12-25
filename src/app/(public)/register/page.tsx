import RegisterComingSoonPage from "@/features/register/components/RegisterComingSoonPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata(
  "Registrations Coming Soon",
  "E-Summit 2027 registrations at IIIT Nagpur are opening soon. Check back shortly for summit passes, competitions, and workshops.",
  "/register",
);

export default function Page() {
  return <RegisterComingSoonPage />;
}

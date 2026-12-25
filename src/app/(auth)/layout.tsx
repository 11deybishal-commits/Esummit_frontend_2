import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: { template: "%s | E-Summit 2027", default: "Account | E-Summit 2027" },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Navbar />
      <main id="main" className="min-h-dvh w-full">
        {children}
      </main>
    </>
  );
}

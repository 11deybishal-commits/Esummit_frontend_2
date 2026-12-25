import type { Metadata } from "next";
import { absoluteUrl, site } from "@/config/site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = path === "/" ? site.name : `${title} | ${site.name}`;
  const url = absoluteUrl(path);
  const images = [{ url: absoluteUrl(site.shareImage), width: 1090, height: 838, alt: site.name }];

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: site.name, title: fullTitle, description, url, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

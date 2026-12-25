const origin = new URL(
  process.env.SITE_URL ??
    (process.env.NODE_ENV === "production" ? "https://esummit.iiitn.in" : "http://localhost:3000")
);
if (!["https:", "http:"].includes(origin.protocol) || origin.href !== origin.origin + "/") {
  throw new Error("SITE_URL must be an absolute HTTP(S) origin.");
}

export const site = {
  name: "E-Summit 2027 | IIIT Nagpur",
  description: "Join E-Summit 2027 at IIIT Nagpur, a student-led entrepreneurship summit featuring startup competitions, workshops, speakers and business events.",
  origin: origin.origin,
  shareImage: "/og-image-2027.png",
};

export function absoluteUrl(path: string) {
  return new URL(path, site.origin).href;
}

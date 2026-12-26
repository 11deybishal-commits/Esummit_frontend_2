export interface SponsorSlot {
  id: string;
  bayNumber: string;
  name: string | null;
  /** Public asset path or an image URL permitted by next.config. */
  logoUrl: string | null;
  websiteUrl: string | null;
  partnerType: string;
}

export const SPONSOR_SLOTS: readonly SponsorSlot[] = [
  {
    id: "sponsor-1",
    bayNumber: "01",
    name: "VIVO",
    logoUrl: "/images/sponsors/vivo.svg",
    websiteUrl: "https://www.vivo.com/in",
    partnerType: "OFFICIAL PARTNER",
  },
  {
    id: "sponsor-2",
    bayNumber: "02",
    name: "Lenskart",
    logoUrl: "/images/sponsors/lenskart.svg",
    websiteUrl: "https://www.lenskart.com",
    partnerType: "OFFICIAL PARTNER",
  },
  {
    id: "sponsor-3",
    bayNumber: "03",
    name: "GeeksforGeeks",
    logoUrl: "/images/sponsors/geeksforgeeks.svg",
    websiteUrl: "https://www.geeksforgeeks.org",
    partnerType: "OFFICIAL PARTNER",
  },
  {
    id: "sponsor-4",
    bayNumber: "04",
    name: "Coding Ninjas",
    logoUrl: "/images/sponsors/coding-ninjas.svg",
    websiteUrl: "https://www.codingninjas.com",
    partnerType: "OFFICIAL PARTNER",
  },
  {
    id: "sponsor-5",
    bayNumber: "05",
    name: "Portronics",
    logoUrl: "/images/sponsors/portronics.svg",
    websiteUrl: "https://www.portronics.com",
    partnerType: "OFFICIAL PARTNER",
  },
  {
    id: "sponsor-6",
    bayNumber: "06",
    name: "Zebronics",
    logoUrl: "/images/sponsors/zebronics-hd.webp",
    websiteUrl: "https://zebronics.com",
    partnerType: "OFFICIAL PARTNER",
  },
  {
    id: "sponsor-7",
    bayNumber: "07",
    name: "Lakmé",
    logoUrl: "/images/sponsors/lakme-hd.webp",
    websiteUrl: "https://www.lakmeindia.com",
    partnerType: "OFFICIAL PARTNER",
  },
  {
    id: "sponsor-8",
    bayNumber: "08",
    name: "Saregama",
    logoUrl: "/images/sponsors/saregama-hd.webp",
    websiteUrl: "https://www.saregama.com",
    partnerType: "OFFICIAL PARTNER",
  },
  {
    id: "sponsor-9",
    bayNumber: "09",
    name: "State Bank Of India",
    logoUrl: "/images/sponsors/sbi.svg",
    websiteUrl: "https://sbi.co.in",
    partnerType: "OFFICIAL PARTNER",
  },
  {
    id: "sponsor-10",
    bayNumber: "10",
    name: "TCS",
    logoUrl: "/images/sponsors/tcs.svg",
    websiteUrl: "https://www.tcs.com",
    partnerType: "OFFICIAL PARTNER",
  },
  {
    id: "sponsor-11",
    bayNumber: "11",
    name: "AppXBuild",
    logoUrl: "/images/sponsors/appxbuild.webp",
    websiteUrl: "https://appxbuildtech.com",
    partnerType: "OFFICIAL PARTNER",
  },
  {
    id: "sponsor-12",
    bayNumber: "12",
    name: "Vedic Valley",
    logoUrl: "/images/sponsors/vedic-valley.webp",
    websiteUrl: "https://vedicvalley.com",
    partnerType: "OFFICIAL PARTNER",
  },
  {
    id: "sponsor-13",
    bayNumber: "13",
    name: "AbhiBus",
    logoUrl: "/images/sponsors/abhibus.webp",
    websiteUrl: "https://www.abhibus.com",
    partnerType: "OFFICIAL PARTNER",
  },
  {
    id: "sponsor-14",
    bayNumber: "14",
    name: "Synoriq",
    logoUrl: "/images/sponsors/synoriq.svg",
    websiteUrl: "https://synoriq.com",
    partnerType: "OFFICIAL PARTNER",
  },
  {
    id: "sponsor-15",
    bayNumber: "15",
    name: "Wolfram Alpha",
    logoUrl: "/images/sponsors/wolfram-alpha.svg",
    websiteUrl: "https://www.wolframalpha.com",
    partnerType: "OFFICIAL PARTNER",
  },
  {
    id: "sponsor-16",
    bayNumber: "16",
    name: "HCL Tech",
    logoUrl: "/images/sponsors/hcl-tech.svg",
    websiteUrl: "https://www.hcltech.com",
    partnerType: "OFFICIAL PARTNER",
  },
];

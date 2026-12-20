export interface SponsorSlot {
  id: string;
  bayNumber: string;
  name: string | null;
  /** Public asset path or an image URL permitted by next.config. */
  logoUrl: string | null;
  partnerType: string;
}

export const SPONSOR_SLOTS: readonly SponsorSlot[] = Array.from({ length: 16 }, (_, index) => ({
  id: `sponsor-${index + 1}`,
  bayNumber: String(index + 1).padStart(2, "0"),
  name: null,
  logoUrl: null,
  partnerType: "OFFICIAL PARTNER",
}));

import type { EventOrganizer, EventPrizePool, SummitEvent } from "@/features/events/types/event";

export interface EventCanvasLayout {
  label: string;
  rotation: number;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  labelWidth: number;
  labelRotation: number;
  fontSize: number;
}

const defaultTimeline = [
  { title: "Registration", description: "Dates and eligibility to be announced." },
  { title: "Event Day", description: "Schedule and venue to be announced." },
  { title: "Results", description: "Winner announcement details coming soon." },
];

const defaultRules = [
  "Open to registered E-Summit ’27 participants; team size and eligibility will be confirmed soon.",
  "Participants must carry a valid college ID and report before the round briefing.",
  "All submissions and pitches must be original; judges’ decisions will be final.",
];

const defaultPrizePool: EventPrizePool = {
  total: "TBA",
  first: "1st • TBA",
  second: "2nd • TBA",
  third: "3rd • TBA",
};

const defaultOrganizers: EventOrganizer[] = [
  { name: "E-Cell IIIT Nagpur", role: "Events Team", contact: "Details to be announced" },
  { name: "Student Coordinator", role: "Event Lead", contact: "Contact details coming soon" },
];

/**
 * Mock events ordered bottom-to-top to match the Events canvas stacking order.
 * Admins can replace the loader in `src/features/events/api/events.ts` with a backend API later.
 */
export const mockEvents: SummitEvent[] = [
  {
    slug: "hackathon",
    title: "Hackathon",
    subtitle: "E-Cell, IIIT Nagpur • Build Sprint",
    description:
      "Discover Hackathon at E-Summit ’27. The programme, format, eligibility, and registration details will be announced soon.",
    timeline: defaultTimeline,
    rules: defaultRules,
    prizePool: defaultPrizePool,
    organizers: defaultOrganizers,
    registrationUrl: null,
    asset: "/images/events/container-hackathon.png",
    color: "dark green",
    status: "published",
  },
  {
    slug: "ipl-auction",
    title: "IPL Auction",
    subtitle: "E-Cell, IIIT Nagpur • Strategy & Bidding",
    description:
      "Discover IPL Auction at E-Summit ’27. The programme, format, eligibility, and registration details will be announced soon.",
    timeline: defaultTimeline,
    rules: defaultRules,
    prizePool: defaultPrizePool,
    organizers: defaultOrganizers,
    registrationUrl: null,
    asset: "/images/events/container-ipl-auction.png",
    color: "red",
    status: "published",
  },
  {
    slug: "pitchers",
    title: "Pitchers",
    subtitle: "E-Cell, IIIT Nagpur • Startup Pitching",
    description:
      "Discover Pitchers at E-Summit ’27. The programme, format, eligibility, and registration details will be announced soon.",
    timeline: defaultTimeline,
    rules: defaultRules,
    prizePool: defaultPrizePool,
    organizers: defaultOrganizers,
    registrationUrl: null,
    asset: "/images/events/container-pitchers.png",
    color: "royal blue",
    status: "published",
  },
  {
    slug: "merger",
    title: "Merger",
    subtitle: "E-Cell, IIIT Nagpur • Corporate Strategy",
    description:
      "Discover Merger at E-Summit ’27. The programme, format, eligibility, and registration details will be announced soon.",
    timeline: defaultTimeline,
    rules: defaultRules,
    prizePool: defaultPrizePool,
    organizers: defaultOrganizers,
    registrationUrl: null,
    asset: "/images/events/container-merger-crash.png",
    color: "blue",
    status: "published",
  },
  {
    slug: "rebranding-wars",
    title: "Rebranding Wars",
    subtitle: "E-Cell, IIIT Nagpur • Brand & Marketing",
    description:
      "Discover Rebranding Wars at E-Summit ’27. The programme, format, eligibility, and registration details will be announced soon.",
    timeline: defaultTimeline,
    rules: defaultRules,
    prizePool: defaultPrizePool,
    organizers: defaultOrganizers,
    registrationUrl: null,
    asset: "/images/events/container-rebranding-wars.png",
    color: "pink",
    status: "published",
  },
  {
    slug: "startup-street",
    title: "Startup Street",
    subtitle: "E-Cell, IIIT Nagpur • Campus Venture",
    description:
      "Most entrepreneurship competitions ask you to make a 10-slide pitch deck about a business you might build someday. Startup Street flips that completely—you actually run one, right here on campus, for a full day.",
    timeline: defaultTimeline,
    rules: defaultRules,
    prizePool: defaultPrizePool,
    organizers: defaultOrganizers,
    registrationUrl: null,
    asset: "/images/events/container-startup-street.png",
    color: "orange",
    status: "published",
  },
  {
    slug: "crash",
    title: "Crash",
    subtitle: "E-Cell, IIIT Nagpur • Crisis & Turnaround",
    description:
      "Discover Crash at E-Summit ’27. The programme, format, eligibility, and registration details will be announced soon.",
    timeline: defaultTimeline,
    rules: defaultRules,
    prizePool: defaultPrizePool,
    organizers: defaultOrganizers,
    registrationUrl: null,
    asset: "/images/events/container-merger-crash.png",
    color: "blue",
    status: "published",
  },
  {
    slug: "workshops",
    title: "Workshops",
    subtitle: "Four hands-on workshops • 29–30 January 2027",
    description:
      "Explore four hands-on workshops at E-Summit 2027, IIIT Nagpur: build an AI agent, learn investing through a stock market simulator, join an industry-led tech workshop, and discover a fourth workshop coming soon.",
    timeline: defaultTimeline,
    rules: defaultRules,
    prizePool: defaultPrizePool,
    organizers: defaultOrganizers,
    registrationUrl: null,
    asset: "/images/events/container-workshops.png",
    color: "purple",
    status: "published",
  },
  {
    slug: "nagpur-startup",
    title: "Nagpur Startup",
    subtitle: "E-Cell, IIIT Nagpur • Ecosystem Showcase",
    description:
      "Discover Nagpur Startup at E-Summit ’27. The programme, format, eligibility, and registration details will be announced soon.",
    timeline: defaultTimeline,
    rules: defaultRules,
    prizePool: defaultPrizePool,
    organizers: defaultOrganizers,
    registrationUrl: null,
    asset: "/images/events/container-nagpur-startup.png",
    color: "yellow",
    status: "published",
  },
  {
    slug: "monopoly",
    title: "Monopoly",
    subtitle: "E-Cell, IIIT Nagpur • Business Strategy",
    description:
      "Discover Monopoly at E-Summit ’27. The programme, format, eligibility, and registration details will be announced soon.",
    timeline: defaultTimeline,
    rules: defaultRules,
    prizePool: defaultPrizePool,
    organizers: defaultOrganizers,
    registrationUrl: null,
    asset: "/images/events/container-nagpur-startup.png",
    color: "yellow",
    status: "published",
  },
  {
    slug: "case-study",
    title: "Case Study",
    subtitle: "E-Cell, IIIT Nagpur • Problem Solving",
    description:
      "Discover Case Study at E-Summit ’27. The programme, format, eligibility, and registration details will be announced soon.",
    timeline: defaultTimeline,
    rules: defaultRules,
    prizePool: defaultPrizePool,
    organizers: defaultOrganizers,
    registrationUrl: null,
    asset: "/images/events/container-merger-crash.png",
    color: "blue",
    status: "published",
  },
];

// Frame 2007:479 exact container placements and label coordinates (with nagpur-startup seated cleanly without overlap).
export const eventLayouts: Record<string, EventCanvasLayout> = {
  monopoly: {
    label: "MONOPOLY",
    rotation: 5,
    x: 150,
    y: 218,
    labelX: 109,
    labelY: 145,
    labelWidth: 420,
    labelRotation: 0,
    fontSize: 52,
  },
  "case-study": {
    label: "CASE STUDY",
    rotation: 4,
    x: 379,
    y: 20,
    labelX: 93,
    labelY: 145,
    labelWidth: 450,
    labelRotation: 0,
    fontSize: 50,
  },
  workshops: {
    label: "WORKSHOPS",
    rotation: -4.132696615384939,
    x: 866,
    y: 65,
    labelX: 82,
    labelY: 144,
    labelWidth: 466,
    labelRotation: 0.33694163196194804,
    fontSize: 52,
  },
  "nagpur-startup": {
    label: "NAGPUR\nSTARTUP",
    rotation: 0,
    x: -92,
    y: 466,
    labelX: 157,
    labelY: 120,
    labelWidth: 317,
    labelRotation: 0,
    fontSize: 54,
  },
  "startup-street": {
    label: "STARTUP\nSTREET",
    rotation: 0,
    x: 613,
    y: 266,
    labelX: 158,
    labelY: 118,
    labelWidth: 317,
    labelRotation: 0,
    fontSize: 56,
  },
  crash: {
    label: "CRASH",
    rotation: 47.73241131794387,
    x: 1410,
    y: 170,
    labelX: 144.00220303893002,
    labelY: 146,
    labelWidth: 317,
    labelRotation: -0.2097415350191838,
    fontSize: 60,
  },
  merger: {
    label: "MERGER",
    rotation: 0,
    x: 351,
    y: 468,
    labelX: 157,
    labelY: 146,
    labelWidth: 317,
    labelRotation: 0,
    fontSize: 58,
  },
  "rebranding-wars": {
    label: "REBRANDING\nWARS",
    rotation: 0,
    x: 849,
    y: 470,
    labelX: 96,
    labelY: 128,
    labelWidth: 440,
    labelRotation: 0,
    fontSize: 48,
  },
  pitchers: {
    label: "PITCHERS",
    rotation: 0,
    x: 105,
    y: 672,
    labelX: 123,
    labelY: 150,
    labelWidth: 386,
    labelRotation: 0,
    fontSize: 56,
  },
  hackathon: {
    label: "HACKATHON",
    rotation: 0,
    x: 611,
    y: 678,
    labelX: 98,
    labelY: 148,
    labelWidth: 435,
    labelRotation: 0,
    fontSize: 50,
  },
  "ipl-auction": {
    label: "IPL\nAUCTION",
    rotation: 0,
    x: 1101,
    y: 676,
    labelX: 123,
    labelY: 124,
    labelWidth: 386,
    labelRotation: 0,
    fontSize: 56,
  },
};

export function getEventLayout(event: SummitEvent, index: number): EventCanvasLayout {
  return (
    eventLayouts[event.slug] ?? {
      label: event.title.toUpperCase(),
      rotation: 0,
      x: 92 + (index % 3) * 480,
      y: 260 + Math.floor(index / 3) * 210,
      labelX: 119,
      labelY: 127,
      labelWidth: 386,
      labelRotation: 0,
      fontSize: 56,
    }
  );
}

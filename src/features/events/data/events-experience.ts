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
      "E-Summit’s flagship 24-hour inter-college startup hackathon. 20 shortlisted teams build and demo working MVPs that solve real-world problems.",
    timeline: [
      { title: "Online Shortlisting", description: "Top 20 teams selected before the event. Date TBD." },
      { title: "Hour 0", description: "Check-in, briefing and problem statement release." },
      { title: "Hours 0–24", description: "Lock the problem by Hour 3; code freeze at Hour 24." },
      { title: "Pitch & Results", description: "5-minute pitch and demo; top 3 teams announced." },
    ],
    rules: [
      "Open to undergraduate students from any college; teams must be pre-formed, with 3–4 members.",
      "Problem statements are company-provided; if none are submitted, teams work within one of 8 E-Summit themes.",
      "AI coding tools are allowed, but you must be able to explain and defend your work.",
      "No pre-built or recycled projects; open-source libraries and public APIs are allowed.",
      "Start a fresh GitHub repository at Hour 0 and keep a transparent commit history.",
      "Submit the GitHub link, a working demo (.zip) and the pitch deck by Hour 24.",
      "Up to 2 extra pitch minutes are allowed with a score penalty.",
      "Judged on problem relevance, innovation, technical implementation, MVP functionality, feasibility, business potential and presentation.",
      "Tie-break order: MVP functionality, business potential, technical implementation, presentation.",
    ],
    prizePool: defaultPrizePool,
    organizers: [
      { name: "Krushna Sandeep Mali", role: "Event Lead", contact: "+91 85302 96969 • bt25csd037@iiitn.ac.in" },
      { name: "Agam Jain", role: "Event Lead", contact: "+91 94290 37894 • bt25csh031@iiitn.ac.in" },
    ],
    registrationUrl: null,
    teamSize: "3–4 members",
    venue: "IIIT Nagpur (exact venue TBD)",
    asset: "/images/events/container-hackathon.png",
    color: "dark green",
    status: "published",
  },
  {
    slug: "ipl-auction",
    title: "IPL Auction",
    subtitle: "E-Cell, IIIT Nagpur • Strategy & Bidding",
    description:
      "Act as IPL franchise owners and bid with a virtual budget to build the strongest cricket squad.",
    timeline: [
      { title: "Registration", description: "Register on Unstop. Dates TBA." },
      { title: "Online Quiz", description: "Top 10 teams qualify." },
      { title: "Offline Auction", description: "Live IPL-style auction at IIIT Nagpur." },
      { title: "Results", description: "Highest Playing XI rating score wins." },
    ],
    rules: [
      "Open to undergraduate and postgraduate students; teams of 3–4.",
      "Each team gets a virtual budget of ₹70 Crore.",
      "Squad of 12–15 players: at least 4 batters, 3 bowlers, 1 all-rounder and 1 wicketkeeper.",
      "Maximum 5 overseas players.",
      "The squad must have five bowling options able to complete 20 overs.",
      "Exceeding the budget or breaking squad requirements can lead to disqualification.",
    ],
    prizePool: defaultPrizePool,
    organizers: [
      { name: "Madhur Rajore", role: "Event Lead", contact: "+91 95842 31751 • madhurrajore3@gmail.com" },
      { name: "Devansh Gupta", role: "Event Lead", contact: "+91 95842 31751" },
    ],
    registrationUrl: null,
    teamSize: "3–4 members",
    venue: "IIIT Nagpur",
    asset: "/images/events/container-ipl-auction.png",
    color: "red",
    status: "published",
  },
  {
    slug: "pitchers",
    title: "Pitchers",
    subtitle: "E-Cell, IIIT Nagpur • Startup Pitching",
    description:
      "IIIT Nagpur’s flagship startup pitching competition: present an early-stage idea, get expert feedback and connect with the startup ecosystem.",
    timeline: [
      { title: "Registration", description: "Team registration. Dates TBA." },
      { title: "Round 1 • Online", description: "Submit an idea presentation for shortlisting." },
      { title: "Round 2 • Finale", description: "8-minute pitch and 7-minute Q&A at IIIT Nagpur." },
      { title: "Results", description: "Final ranking and awards at E-Summit." },
    ],
    rules: [
      "Open to undergraduate and postgraduate students across India; teams of 2–4, cross-college allowed.",
      "One startup idea per team.",
      "Submit in PPT/PPTX or PDF; the first slide must name the startup, team and all members.",
      "Cite external data and third-party material.",
      "Only registered members may represent the team unless approved.",
      "Judged on problem–solution fit, market viability, originality, business model, scalability and pitch/Q&A.",
      "Plagiarism or fabricated data may lead to disqualification; judges’ decisions are final.",
    ],
    prizePool: defaultPrizePool,
    organizers: [
      { name: "Daksh", role: "Event Lead", contact: "+91 92116 61560 • bt25cse088@iiitn.ac.in" },
    ],
    registrationUrl: null,
    teamSize: "2–4 members",
    venue: "IIIT Nagpur",
    asset: "/images/events/container-pitchers.png",
    color: "royal blue",
    status: "published",
  },
  {
    slug: "merger",
    title: "Merger",
    subtitle: "E-Cell, IIIT Nagpur • Corporate Strategy",
    description:
      "MergeX, the corporate merger challenge: combine two unrelated companies into one viable business and pitch it.",
    timeline: [
      { title: "Round 1 • Online", description: "PPT-based merger and marketing screening." },
      { title: "Round 2 • Offline", description: "3 hours: company allocation, strategy, task cards and report." },
      { title: "Round 3", description: "Final pitch to judges." },
    ],
    rules: [
      "Every team starts with a business budget and 20 task-and-auction points, tracked separately.",
      "Level 1 tasks are worth 5 points and Level 2 tasks 10 points.",
      "Green cards are auctioned at a base of 4 points; removing a red card costs 5 points.",
      "Keep a progress report during Round 2; the Round 3 PPT must be based strictly on it.",
      "No internet or AI tools during Rounds 1 and 2.",
      "The PPT has no separate weightage; judges assess understanding, creativity, practicality and answers.",
      "Organisers’ decisions are final.",
    ],
    prizePool: defaultPrizePool,
    organizers: [
      { name: "Madhur Mitkari", role: "Event Lead", contact: "+91 89750 25879 • madhurmitkari456@gmail.com" },
      { name: "Krishna Lanjiwar", role: "Event Lead", contact: "+91 62641 43897 • krishnalanjiwar16@gmail.com" },
    ],
    registrationUrl: null,
    teamSize: "To be announced",
    asset: "/images/events/container-merger-crash.png",
    color: "blue",
    status: "published",
  },
  {
    slug: "rebranding-wars",
    title: "Rebranding Wars",
    subtitle: "E-Cell, IIIT Nagpur • Brand & Marketing",
    description:
      "The Creative Crisis Room: play brand revival strategist and reimagine a real company’s logo, website homepage or app homescreen.",
    timeline: [
      { title: "Round 1 • Online", description: "Submit a PPT/PDF redesign case study. Dates TBA." },
      { title: "Grand Finale", description: "Offline design sprint with a mid-event Crisis Twist at IIIT Nagpur." },
      { title: "Pitch", description: "3–5 minute pitch to judges." },
    ],
    rules: [
      "Open to college students across India; teams of 2–5, cross-college allowed, one team per person.",
      "Slide 1 must show team name, members, category and chosen brand.",
      "Explain what was wrong, what changed and why.",
      "All designs must be original; plagiarism and third-party assistance are prohibited.",
      "Bring your own laptop or design equipment to the finale.",
      "Finale deliverables: deck or redesign file, optional Figma link and a short pitch.",
      "Finale fees per team as listed in the rulebook: ₹400 (logistics and service) and ₹300 (participation, includes one meal); non-refundable.",
      "Judges’ and organisers’ decisions are final.",
    ],
    prizePool: defaultPrizePool,
    organizers: defaultOrganizers,
    registrationUrl: null,
    teamSize: "2–5 members",
    venue: "IIIT Nagpur",
    asset: "/images/events/container-rebranding-wars.png",
    color: "pink",
    status: "published",
  },
  {
    slug: "startup-street",
    title: "Startup Street",
    subtitle: "E-Cell, IIIT Nagpur • Campus Venture",
    description:
      "Startup Street 2.0: skip the pitch deck and run a real mini-business from your own campus stall for a day.",
    timeline: [
      { title: "Registration", description: "Register your team. Dates TBA." },
      { title: "Event Day", description: "One-day offline stall operations with surprise business challenges." },
      { title: "Results", description: "Highest final revenue on the live leaderboard wins." },
    ],
    rules: [
      "Open to students from all backgrounds; teams of 1–4.",
      "One allotted stall per team; operate within it.",
      "Activities must be safe and suitable for campus.",
      "All transactions use virtual currency through the official event app.",
      "Adapt to surprise challenges such as cost or rule changes.",
      "Unfair practices or rule violations may lead to disqualification.",
    ],
    prizePool: defaultPrizePool,
    organizers: [
      { name: "Vedant Dhane", role: "Event Lead", contact: "+91 87939 29320 • bt25csh038@iiitn.ac.in" },
    ],
    registrationUrl: null,
    teamSize: "1–4 members",
    venue: "IIIT Nagpur campus",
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
      "Arthniti: a business board game of strategy and luck. Buy companies and stocks, survive crises and finish with the most wealth.",
    timeline: [
      { title: "Registration", description: "₹400 per team. Dates TBA." },
      { title: "Event Day", description: "Expected duration 8 hours; up to 2 hours per round." },
      { title: "Results", description: "Highest cash plus company value wins." },
    ],
    rules: [
      "Teams of 2–3; at most 6 teams play at a time. Registration fee: ₹400 per team.",
      "Each team starts with ₹10,00,000.",
      "Play in fixed order, roll both dice and buy the company you land on.",
      "Each company has 4 stocks of 10% each; rent is split by ownership. Buying stocks is optional.",
      "Collect ₹50,000 on passing Start; pay ₹1,00,000 to leave Jail.",
      "Risk and Crisis boxes use dice-based cards.",
      "A company is seized and auctioned if its team cannot pay a debt.",
      "The banker or referee’s decision is final.",
    ],
    prizePool: { total: "₹10,000" },
    organizers: [
      { name: "Saksham Patelia", role: "Event Lead", contact: "+91 86020 98247 • bt25csd033@iiitn.ac.in" },
      { name: "Yogita Singh", role: "Event Lead", contact: "+91 95556 14154 • bt25csh039@iiitn.ac.in" },
    ],
    registrationUrl: null,
    teamSize: "2–3 members",
    asset: "/images/events/container-nagpur-startup.png",
    color: "yellow",
    status: "published",
  },
  {
    slug: "case-study",
    title: "Case Study",
    subtitle: "E-Cell, IIIT Nagpur • Problem Solving",
    description:
      "Case Zero: analyse a real business situation from a participating company and present practical strategies to judges.",
    timeline: [
      { title: "Registration", description: "Dates TBA through official channels." },
      { title: "Round 1 • Online", description: "The Case File: PDF submission (40 marks)." },
      { title: "Round 2 • Offline", description: "The Boardroom: 8-minute presentation and 4-minute Q&A (60 marks)." },
    ],
    rules: [
      "Teams of 2–4 with one leader; one team per participant.",
      "Team changes after registration need organiser approval.",
      "Submit one PDF named CaseZero_TeamName.pdf; suggested limit 8 content slides.",
      "Cite all sources and state assumptions.",
      "AI tools are allowed, but you must be able to explain your work.",
      "Plagiarism or fabricated evidence may lead to disqualification; judges’ decisions are final.",
    ],
    prizePool: defaultPrizePool,
    organizers: defaultOrganizers,
    registrationUrl: null,
    teamSize: "2–4 members",
    venue: "IIIT Nagpur (final round)",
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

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

const defaultRules: string[] = [];

const defaultPrizePool: EventPrizePool = {
  total: "TBA",
};

const defaultOrganizers: EventOrganizer[] = [];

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
      "E-Summit’s flagship inter-college hackathon challenges pre-formed undergraduate teams to turn a real business problem into a working, commercially credible MVP in 24 hours. An online round selects 20 teams for the onsite sprint at IIIT Nagpur, where the emphasis is on a functioning product, a transparent build process and a convincing business case.",
    highlights: [
      { label: "Registration fee", value: "₹800 per team" },
      { label: "Format", value: "Online shortlisting + 24-hour onsite sprint" },
      { label: "Finalists", value: "20 shortlisted teams" },
      { label: "Eligibility", value: "Undergraduate students across India" },
    ],
    details: [
      { title: "Build and submit", points: [
        "Problem statements are revealed at Hour 0. Teams choose freely and lock their problem and solution scope by Hour 3.",
        "If partner problems are unavailable, teams choose a real commercial problem in one of eight E-Summit themes listed in the rulebook.",
        "By Hour 24, submit the fresh GitHub repository link, a runnable demo package (.zip) with instructions, and a pitch deck (PPT/PPTX/PDF).",
      ] },
      { title: "Problem choices and build integrity", points: [
        "Partner companies may provide a problem, affected users, current approach, permitted data or tools, technical constraints and adoption criteria. The statements are released at the opening briefing, with no advance disclosure.",
        "Fallback themes cover cross-border transactions; cybersecurity for small organisations; supply-chain visibility; small-scale energy and climate management; hiring and skills verification; privacy and personal data; creator economy operations; and financial infrastructure for micro-businesses.",
        "Initialize a new GitHub repository at Hour 0 and commit throughout the sprint. Existing or recycled projects are prohibited, while standard open-source libraries, frameworks and public APIs are permitted.",
        "AI coding assistants may be used, provided team members understand the architecture and can explain and defend the implementation during judging.",
      ] },
      { title: "Pitch and judging", points: [
        "Each team has 5 minutes for its pitch and live demo. Up to 2 extra minutes carry a score penalty; pitches stop at 7 minutes.",
        "Judges assess problem relevance, innovation, technical implementation, MVP functionality, feasibility, business potential, and presentation. Criterion weights will be shared before the event.",
        "The top three aggregate scores win. Ties are resolved by MVP functionality, business potential, technical implementation, then presentation.",
      ] },
      { title: "What the judges expect", points: [
        "Show that the MVP solves the selected problem, works reliably in a live demonstration and respects any technical or data constraints.",
        "Explain the intended customer, practical deployment, differentiation and a realistic adoption or revenue path alongside the technical implementation.",
        "The judging panel is planned to include partner company representatives and IIIT Nagpur faculty. Final criterion weights and any overtime penalty will be announced before kick-off.",
      ] },
    ],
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
    prizePool: { total: "₹45,000", first: "₹20,000", second: "₹15,000", third: "₹10,000" },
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
      "IPL Auction puts each team in charge of an IPL franchise. After an online cricket quiz selects the top 10 teams, finalists enter a live auction at IIIT Nagpur, bid from a fixed ₹70 crore virtual budget and assemble a balanced squad. The result depends on the performance rating of the Playing XI they choose after bidding, so buying famous players alone is not enough.",
    highlights: [
      { label: "Registration fee", value: "₹50 per player (Round 1)" },
      { label: "Format", value: "Online quiz + offline auction" },
      { label: "Finalists", value: "Top 10 quiz teams" },
      { label: "Budget", value: "₹70 crore virtual budget per team" },
    ],
    details: [
      { title: "Auction and scoring", points: [
        "Around 150–160 players are presented in sets. Teams bid as IPL franchises across batter, bowler, all-rounder and wicketkeeper categories.",
        "After the auction, each team selects its best Playing XI. The highest cumulative score using predefined player-performance ratings wins.",
      ] },
      { title: "From quiz to auction table", points: [
        "Registration takes place on Unstop. Undergraduate and postgraduate students from any academic background may form teams of 3–4 members.",
        "All registered teams take the online quiz; the 10 highest-performing teams advance to the offline auction.",
        "Auction players are grouped as batters, bowlers, all-rounders and wicketkeepers, and classified as Indian, overseas or uncapped Indian. Premium, Consistent and Emerging tiers may be used.",
        "Teams must weigh player ratings, role coverage and remaining budget as they bid against other franchises.",
      ] },
      { title: "Squad requirements", points: [
        "Build a squad of 12–15 players with at least 4 batters, 3 bowlers, 1 all-rounder and 1 wicketkeeper.",
        "Include no more than 5 overseas players and 5 bowling options capable of completing 20 overs.",
        "Every purchase must fit within the ₹70 crore allocation. Exceeding the budget or breaking a mandatory squad requirement can lead to disqualification.",
      ] },
    ],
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
    prizePool: { total: "₹10,000", first: "₹10,000" },
    organizers: [
      { name: "Devansh Gupta", role: "Event Lead", contact: "+91 97725 62418 • bt25csd064@iiitn.ac.in" },
      { name: "Madhur Rajore", role: "Event Lead", contact: "+91 95842 31751 • bt25csh006@iiitn.ac.in" },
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
      "Pitchers is IIIT Nagpur’s flagship startup pitching competition for student founders. Teams shape one early-stage idea into a clear case for the problem, customer, solution and business model. An online idea deck determines who reaches the IIIT Nagpur finale, where shortlisted teams pitch to a panel and defend their assumptions in a live Q&A.",
    highlights: [
      { label: "Registration fee", value: "₹500 per team" },
      { label: "Format", value: "Online idea deck + offline finale" },
      { label: "Finale", value: "8-minute pitch + 7-minute Q&A" },
      { label: "Eligibility", value: "Undergraduate and postgraduate students across India" },
    ],
    details: [
      { title: "Idea deck", points: [
        "Submit one startup idea in PPT/PPTX or PDF. The first slide names the startup or project, team and all members.",
        "Explain the problem, solution, target market, differentiation, business or revenue model, execution plan and growth potential. The suggested slide flow is optional.",
        "Attribute market figures, research and other external material. Submit through the official channel by the announced deadline.",
      ] },
      { title: "Prepare a credible startup case", points: [
        "Identify a specific problem and who experiences it, then show how the proposed product or service addresses that need.",
        "Describe target customers, evidence of demand where available, existing alternatives and what makes the idea meaningfully different.",
        "Explain how the venture may earn revenue, what resources or milestones are needed next, and whether the model can scale. The rulebook’s eight-slide flow is a recommendation, not a mandatory slide count.",
        "All registered members should know the idea and deck well enough to answer questions about its market, assumptions and business model.",
      ] },
      { title: "Finale and judging", points: [
        "Shortlisted teams pitch at IIIT Nagpur for 8 minutes, followed by 7 minutes of judges’ questions. Prototypes or demos may be used within the pitch time.",
        "Judges consider problem–solution fit, market viability, originality, business model, scalability, feasibility, and pitch/Q&A quality.",
      ] },
      { title: "At the finale", points: [
        "Report and complete check-in before the allotted slot. The organisers set the presentation order and may issue display or technical instructions.",
        "Use the submitted or approved version of the deck. Changes to the deck or demo setup must follow organiser instructions.",
        "Founders, mentors, industry professionals or investors may sit on the panel. Judges may direct questions to any team member, so answers should be honest and supported by evidence.",
        "The top three teams receive the published cash prizes. Any mentorship or networking opportunities will be announced by the organisers.",
      ] },
    ],
    timeline: [
      { title: "Registration", description: "Team registration. Dates TBA." },
      { title: "Round 1 • Online", description: "Submit an idea presentation for shortlisting." },
      { title: "Round 2 • Finale", description: "8-minute pitch and 7-minute Q&A at IIIT Nagpur." },
      { title: "Results", description: "Final ranking and awards at E-Summit." },
    ],
    rules: [
      "Open to undergraduate and postgraduate students across India; teams of 1–4, cross-college allowed.",
      "One startup idea per team.",
      "Submit in PPT/PPTX or PDF; the first slide must name the startup, team and all members.",
      "Cite external data and third-party material.",
      "Only registered members may represent the team unless approved.",
      "Judged on problem–solution fit, market viability, originality, business model, scalability and pitch/Q&A.",
      "Plagiarism or fabricated data may lead to disqualification; judges’ decisions are final.",
    ],
    prizePool: { total: "₹45,000", first: "₹20,000", second: "₹15,000", third: "₹10,000" },
    organizers: [
      { name: "Daksh", role: "Event Lead", contact: "+91 92116 61560 • bt25cse088@iiitn.ac.in" },
    ],
    registrationUrl: null,
    teamSize: "1–4 members",
    venue: "IIIT Nagpur",
    asset: "/images/events/container-pitchers.png",
    color: "royal blue",
    status: "published",
  },
  {
    slug: "merger",
    title: "Merger",
    subtitle: "MergeX • The Corporate Merger Challenge",
    description:
      "MergeX is a business simulation event where teams combine two completely different companies and transform them into one successful business. Across four rounds, teams spin wheels to get an unexpected company pairing, navigate task cards during a 3-hour strategy sprint, pitch their venture before judges, and allocate 100 investment points across opposing teams.",
    highlights: [
      { label: "Registration fee", value: "₹500 per team" },
      { label: "Format", value: "Online screening + 3-hr simulation + final pitch + investment round" },
      { label: "Investment points", value: "100 pts per team (max 30 pts in any one team)" },
      { label: "Task cards", value: "Level 1: 5 pts • Level 2: 10 pts (tracked separately)" },
    ],
    details: [
      { title: "Round 1 & Round 2: Company allocation and strategy", points: [
        "Round 1 (Online Screening): PPT-based assessment of merging two companies and planning marketing strategy and other merger necessities. Participants choose the companies themselves.",
        "Round 2 — Part 1 (Spin the Wheel, 3-hour offline simulation): Teams spin two separate wheels—Wheel 1 with similar industries (such as FMCG and daily essentials) and Wheel 2 with completely different industries (such as technology, automobiles, and speakers)—receiving one company from each wheel.",
        "Round 2 — Part 2 (Strategy Development): Teams have three hours to develop their merger concept and prepare a presentation covering original products/services and proposed modifications; new products, features, and marketing strategies; feasibility and proposed integration strategy; new company identity (name, vision, aspirations); and the overall business concept and execution plan.",
        "Task-card system: During Round 2, teams receive Level 1 task cards (5 points — relatively easier tasks with limited positive or negative impacts) and Level 2 task cards (10 points — more challenging tasks with significant advantages or disadvantages). Task points are tracked separately from investment points and count toward the final evaluation.",
      ] },
      { title: "Presentation submission and Round 3: The Final Pitch", points: [
        "Round 2 — Part 3 (Presentation Submission): At the end of Round 2, every team must submit its complete presentation, built on ideas developed during the round rather than entirely new concepts. It also serves as an additional evaluation reference for the organising team and judges.",
        "Round 3 (The Final Pitch): Teams present their merger concepts before a panel of judges, who focus on the team’s actual understanding, ideas, and ability to defend its decisions.",
        "Evaluation criteria: Clarity and confidence of the pitch; ability to communicate and justify the merger; creativity and practicality of the proposed business model; responses to judges’ questions and active participation; presenting the new company identity; explaining new products, features, and marketing strategies; and justifying merger feasibility and integration strategy.",
      ] },
      { title: "Round 4: The Investment Round & core objective", points: [
        "Round 4 takes place after the final pitches. Every team receives 100 investment points and must invest all 100 points in opposing teams.",
        "A team can invest a maximum of 30 points in any one team and cannot invest in itself.",
        "Investment points are separate from the task-point system; the two are independent, have no correlation, and are tracked separately.",
        "Core objective: Challenge participants to think beyond conventional business models, combine unrelated industries, overcome unexpected challenges, develop innovative yet realistic strategies, and convince others their merger can work — Think Different. Merge Boldly. Build What Works.",
      ] },
    ],
    timeline: [
      { title: "Round 1 • Online Screening", description: "PPT-based assessment of merging two self-chosen companies and planning marketing strategy." },
      { title: "Round 2 • The Merger Challenge", description: "3-hour offline simulation: spin two wheels for company allocation, complete Level 1 (5 pts) & Level 2 (10 pts) task cards, and submit the complete PPT." },
      { title: "Round 3 • The Final Pitch", description: "Present the merged venture before judges and defend feasibility, identity, and strategy." },
      { title: "Round 4 • The Investment Round", description: "After final pitches, invest all 100 investment points across opposing teams (max 30 points per team)." },
    ],
    rules: [
      "Team size is 2–3 members, as decided by the organising team (maximum team size is 3).",
      "After receiving their two companies and forming the merger, every team has to prepare and submit a complete PPT at the end of Round 2.",
      "The merger concept presented in Round 3 must be based on the work documented and submitted at the end of Round 2, not on entirely new concepts.",
      "Task cards come in two levels: Level 1 (5 points) and Level 2 (10 points); points earned by completing tasks count toward the final evaluation.",
      "Investment points (100 points per team) and task points must be tracked separately and are completely independent.",
      "In Round 4, all 100 investment points must be invested in opposing teams, with a maximum of 30 points in any one team and no self-investment.",
      "Participants must follow instructions from the organising team throughout the event; the organising team’s decisions regarding procedure and conduct are final.",
    ],
    prizePool: { total: "₹30,000", first: "₹15,000", second: "₹10,000", third: "₹5,000" },
    organizers: [
      { name: "Madhur Mitkari", role: "Event Lead", contact: "+91 89750 25879 • bt25cse156@iiitn.ac.in" },
      { name: "Krishna Lanjiwar", role: "Event Lead", contact: "+91 62641 43897 • bt25csd067@iiitn.ac.in" },
    ],
    registrationUrl: null,
    teamSize: "2–3 members",
    venue: "IIIT Nagpur",
    asset: "/images/events/container-merger-crash.png",
    color: "blue",
    status: "published",
  },
  {
    slug: "rebranding-wars",
    title: "Rebranding Wars",
    subtitle: "E-Cell, IIIT Nagpur • Brand & Marketing",
    description:
      "Rebranding Wars 2027: The Creative Crisis Room lets teams act as brand revival strategists. In the online round, they choose a real company and rethink its logo, website homepage or app homescreen, explaining the problem behind their design decisions. Shortlisted teams then enter an onsite design sprint at IIIT Nagpur, respond to a surprise Crisis Twist and pitch an adapted solution.",
    highlights: [
      { label: "Registration fee", value: "₹300 per team" },
      { label: "Format", value: "Online case study + offline design sprint" },
      { label: "Choices", value: "Logo, website homepage or app homescreen" },
      { label: "Eligibility", value: "College students across India" },
    ],
    details: [
      { title: "Round 1: case study", points: [
        "Choose an existing company or startup and redesign one element: its logo, website homepage or app homescreen.",
        "Submit one PPT or PDF. Slide 1 must give the team name, members, chosen category and selected brand. There is no prescribed slide count or structure after that.",
        "Clearly explain what was wrong, what changed and why. Optional Figma or design source files and visuals may support the submission.",
        "Judges focus on creativity, problem understanding, execution and brand coherence; presentation decoration does not determine the result.",
      ] },
      { title: "Make the redesign case", points: [
        "Choose a successful or failed brand and identify a genuine weakness in its visual identity or digital experience. Explain how the redesign better serves its audience or improves the brand image.",
        "The case study should show research, ideation and final design. The first slide has required team and category details, but the rest can follow any structure that communicates the work clearly.",
        "Fancy slide layouts, animations and transitions do not compensate for weak design thinking. The core evaluation considers creativity, research, execution and overall brand coherence; criteria differ slightly by design category.",
        "Optional supporting material may include an accessible Figma or design source file and extra JPEG, PNG or PDF visuals.",
      ] },
      { title: "Grand finale", points: [
        "Finalists receive a brand scenario, create a core redesign plus a supporting brand element, then adapt when the mid-event Crisis Twist is announced.",
        "Submit the redesign deck or file and deliver a 3–5 minute pitch. A view-only Figma or design link may also be included.",
        "Registration is ₹300 per team.",
      ] },
      { title: "Respond to the Crisis Twist", points: [
        "The scenario brief describes the company, audience and brand challenge. Alongside the core redesign, prepare a supporting element such as a campaign concept, tagline or social-media preview.",
        "Midway through the sprint, a change such as a market shift, audience change or PR setback forces teams to revise the concept. The final submission should show both the design process and the response to that twist.",
        "Finale judging considers originality, practicality, fit with the brief, adaptability and clarity of the pitch. Specific scoring parameters will be shared with registered finalists.",
        "Bring a laptop or design equipment. Submissions must be original, accessible to judges and completed by the announced deadline; the rulebook gives conflicting guidance about whether a Figma/design link is optional or required, so finalists should follow the latest organiser instructions.",
      ] },
    ],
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
      "Registration fee: ₹300 per team.",
      "Judges’ and organisers’ decisions are final.",
    ],
    prizePool: { total: "₹20,000", first: "₹10,000", second: "₹6,000", third: "₹4,000" },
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
      "Startup Street 2.0 is a two-day, hands-on entrepreneurship competition in which teams run a mini-business from their own campus stall. Visitors spend virtual currency through the official event app, giving each team a live view of its revenue and ranking. Teams must attract customers, make pricing and marketing decisions, and adapt when surprise business challenges change the conditions.",
    highlights: [
      { label: "Registration fee", value: "₹400 per team" },
      { label: "Format", value: "Two-day offline campus stall" },
      { label: "Currency", value: "Virtual currency in the event app" },
      { label: "Winner", value: "Highest final leaderboard revenue" },
    ],
    details: [
      { title: "Run your venture", points: [
        "Each registered team gets one allotted stall and creates a safe campus activity such as a game or interactive challenge.",
        "Teams manage their stall, pricing, marketing and customer engagement. Visitors spend virtual currency through the custom event app.",
        "Every transaction appears on the live revenue leaderboard. Surprise changes to costs, market conditions or rules may require teams to adapt their strategy.",
        "The champion is the team with the highest final app-recorded revenue, subject to the event evaluation rules.",
      ] },
      { title: "Plan the stall", points: [
        "Register a team of 1–4 students from any academic background and develop an engaging earning-based activity. Game stalls, interactive challenges and other campus-suitable ideas are allowed.",
        "Operate only within the stall space allocated to your team. Each team is responsible for its own pricing, visitor experience, customer engagement and day-to-day business decisions.",
        "Transactions must pass through the official app and follow its virtual-currency guidelines. The app records each successful sale and updates the live leaderboard.",
      ] },
      { title: "Adapt and win", points: [
        "Surprise crises may change operating costs, market conditions or competition rules. Teams may need to revise pricing, marketing or the business model during the two days.",
        "The competition tests creativity, financial management, customer interaction, teamwork and fast decision-making while the venture is actually running.",
        "The team with the highest final recorded revenue becomes Startup Street Champion, subject to the evaluation rules. The ₹30,000 prize pool is shared among the top 10 teams. Unfair practices or unsafe activities may lead to disqualification.",
      ] },
    ],
    timeline: [
      { title: "Registration", description: "Register your team. Dates TBA." },
      { title: "Event Days", description: "Two-day offline stall operations with surprise business challenges." },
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
    prizePool: { total: "₹30,000", note: "Shared among the top 10 teams; individual amounts to be announced." },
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
    subtitle: "Three hands-on workshops • 29–30 January 2027",
    description:
      "Explore three hands-on workshops at E-Summit 2027, IIIT Nagpur: build an AI agent with Microsoft Foundry, learn investing through a stock market simulator, and master AI content creation and monetisation.",
    timeline: defaultTimeline,
    rules: defaultRules,
    prizePool: defaultPrizePool,
    organizers: defaultOrganizers,
    registrationUrl: null,
    venue: "IIIT Nagpur",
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
    slug: "arthniti",
    title: "ArthNiti",
    subtitle: "E-Cell, IIIT Nagpur • Business Strategy",
    description:
      "ArthNiti is a business board game where teams build wealth by buying companies, trading shares and managing cash through risk and crisis events. Every team starts with the same ₹10,00,000 bank balance. Players move in turn around the board, choose investments and collect revenue, while the highest combined cash and company value at the end wins.",
    highlights: [
      { label: "Registration fee", value: "₹200 per team" },
      { label: "Starting cash", value: "₹10,00,000 per team" },
      { label: "Capacity", value: "Up to 6 teams per game" },
    ],
    details: [
      { title: "How to play", points: [
        "Teams play in a fixed order, roll two dice and may buy an unowned company they land on. Once owned, other teams can buy its stocks after paying rent.",
        "Each company has four 10% stocks. Rent is divided according to ownership, and stock buying is optional.",
        "Risk and Common Crisis spaces trigger cards based on a dice roll. Passing Start earns ₹50,000; leaving Jail costs ₹1,00,000.",
        "A round ends when all companies are bought or after a maximum of 2 hours. The expected event duration is 8 hours.",
        "Final score is cash left plus the value of companies owned. Highest score wins.",
      ] },
      { title: "Companies, shares and rent", points: [
        "Landing on an unowned company gives a team the option to buy it from the bank. Once another team owns a company, a visiting team pays the stated rent before it can buy a share.",
        "Each company has four shares worth 10% ownership each. Buying shares is optional; rent is distributed between the owner and shareholders according to ownership.",
        "Shareholders may receive cash when other teams later land on the company. Teams may buy multiple available shares but may buy shares only in companies owned by another team.",
        "If a team cannot pay a debt, its company is seized and auctioned. The banker or referee has the final say on play.",
      ] },
      { title: "Special spaces and finish", points: [
        "On a Risk space, roll a pair of dice and draw the card matching their sum; some cards can create a profit. Common Crisis cards affect all teams according to their instructions.",
        "Passing the Yearly Revenue/Start corner pays ₹50,000. Jail requires ₹1,00,000 to leave, while Direct to Risk corners move a token to the nearest Risk space.",
        "Shields are power cards displayed at the start of the game and may help during play.",
        "A game ends when all companies have been bought or the two-hour round limit is reached. Final wealth is cash left plus owned company value; the event is expected to run about eight hours.",
      ] },
    ],
    timeline: [
      { title: "Registration", description: "₹200 per team. Dates TBA." },
      { title: "Event Day", description: "Expected duration 8 hours; up to 2 hours per round." },
      { title: "Results", description: "Highest cash plus company value wins." },
    ],
    rules: [
      "Teams of 2–3; at most 6 teams play at a time. Registration fee: ₹200 per team.",
      "Each team starts with ₹10,00,000.",
      "Play in fixed order, roll both dice and buy the company you land on.",
      "Each company has 4 stocks of 10% each; rent is split by ownership. Buying stocks is optional.",
      "Collect ₹50,000 on passing Start; pay ₹1,00,000 to leave Jail.",
      "Risk and Crisis boxes use dice-based cards.",
      "A company is seized and auctioned if its team cannot pay a debt.",
      "The banker or referee’s decision is final.",
    ],
    prizePool: { total: "₹10,000", first: "₹5,000", second: "₹3,000", third: "₹2,000" },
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
      "Case Zero is a business case-solving competition built around a real company situation. Teams study a case supplied by the participating company, identify the underlying challenges and propose practical strategies backed by research and clear assumptions. An online PDF submission determines the finalists, who then present their recommendations and defend them before judges at IIIT Nagpur.",
    highlights: [
      { label: "Registration fee", value: "₹500 per team" },
      { label: "Format", value: "Online case file + offline boardroom" },
      { label: "Finale", value: "8-minute presentation + 4-minute Q&A" },
    ],
    details: [
      { title: "Round 1: the case file", points: [
        "Analyse the company case and identify its challenges, root causes, market context, strategic solutions, feasibility, implementation plan, impact, risks and assumptions.",
        "Submit one PDF named CaseZero_TeamName.pdf. The suggested limit is 8 content slides, excluding cover and references.",
        "The online round evaluates problem understanding, root-cause analysis, research and recommendations.",
      ] },
      { title: "What the case submission should cover", points: [
        "Explain the company’s current situation and distinguish symptoms from the core business problems. Use relevant market, industry or competitor research where it helps the analysis.",
        "Recommend strategies with a clear reason for each choice. Discuss feasibility, any financial or resource needs, an implementation plan, expected impact and possible risks.",
        "State assumptions when the case leaves information open. Cite external data and reports, and submit one final PDF through the official channel by the announced deadline.",
        "The 8-content-slide limit is suggested rather than mandatory; the cover and references are excluded from that recommendation.",
      ] },
      { title: "Round 2: the boardroom", points: [
        "Shortlisted teams present at IIIT Nagpur for 8 minutes and answer judges’ questions for 4 minutes.",
        "The finale evaluates depth of analysis, feasibility, presentation and responses to judges.",
        "Use credible public sources and cite external material. AI assistance is allowed if the team can explain its work.",
      ] },
      { title: "Prepare for the boardroom", points: [
        "Be ready to justify the research, strategic choices, financial estimates, assumptions and implementation plan in the 4-minute Q&A.",
        "Judges assess both the quality of analysis and the practicality of the recommendations.",
        "Every member should contribute to preparation. Team composition changes after registration require organiser approval, and each participant may belong to only one team.",
        "AI assistance is permitted, but the team must understand and explain the submitted work. Plagiarism, fabricated evidence or deliberate misrepresentation are prohibited.",
      ] },
    ],
    timeline: [
      { title: "Registration", description: "Dates TBA through official channels." },
      { title: "Round 1 • Online", description: "The Case File: PDF submission." },
      { title: "Round 2 • Offline", description: "The Boardroom: 8-minute presentation and 4-minute Q&A." },
    ],
    rules: [
      "Teams of 2–4 with one leader; one team per participant.",
      "Team changes after registration need organiser approval.",
      "Submit one PDF named CaseZero_TeamName.pdf; suggested limit 8 content slides.",
      "Cite all sources and state assumptions.",
      "AI tools are allowed, but you must be able to explain your work.",
      "Plagiarism or fabricated evidence may lead to disqualification; judges’ decisions are final.",
    ],
    prizePool: { total: "₹25,000", first: "₹12,000", second: "₹8,000", third: "₹5,000" },
    organizers: defaultOrganizers,
    registrationUrl: null,
    teamSize: "1–4 members",
    venue: "IIIT Nagpur (final round)",
    asset: "/images/events/container-merger-crash.png",
    color: "blue",
    status: "published",
  },
];

// Frame 2007:479 exact container placements and label coordinates (with nagpur-startup seated cleanly without overlap).
export const eventLayouts: Record<string, EventCanvasLayout> = {
  arthniti: {
    label: "ARTHNITI",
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

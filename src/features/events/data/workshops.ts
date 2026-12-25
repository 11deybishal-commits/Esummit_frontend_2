export interface Workshop {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  containerAsset: string;
  date: string;
  startDate?: string;
  format: string;
  registrationFee?: string;
  summary: string;
  introduction: string[];
  sections: { heading: string; items: string[] }[];
  highlight?: { heading: string; text: string };
  audience: string;
}

export const workshops: Workshop[] = [
  {
    slug: "ai-agent",
    title: "Build Your First AI Agent: Agentic AI Hands-On Workshop",
    shortTitle: "Build Your First AI Agent",
    category: "Agentic AI",
    containerAsset: "/images/events/container-startup-street.png",
    date: "29 January 2027",
    startDate: "2027-01-29",
    format: "Led by a Microsoft MVP",
    registrationFee: "₹500 per participant",
    summary: "Build, test and ship your own AI agent with guidance from a Microsoft MVP.",
    introduction: [
      "AI is moving from chatbots that answer to agents that act. In this fully hands-on workshop, you will build, test and ship an agent, guided by a Microsoft MVP.",
    ],
    sections: [
      {
        heading: "What you’ll do",
        items: [
          "Understand how system instructions and tools shape an AI agent’s behaviour.",
          "Pick the right model for a task using the Microsoft Foundry model catalog.",
          "Deploy a model in the Foundry portal and carry your Playground settings into code.",
          "Create and test your own agent in the Foundry portal.",
          "Validate prompts and agent behaviour in the Playground.",
          "Call your agent from code using the Foundry Project API.",
        ],
      },
      {
        heading: "What you’ll walk away with",
        items: [
          "A working AI agent that you built yourself.",
          "A certificate for completing the workshop.",
          "Practical, portfolio-worthy experience with Microsoft’s AI tooling.",
          "A clear picture of how real-world agentic AI applications are designed.",
        ],
      },
    ],
    highlight: {
      heading: "Microsoft goodies for top performers",
      text: "Stand out during the hands-on session to win exclusive Microsoft goodies.",
    },
    audience: "Students curious about AI, coding or building products. If you want to move from using AI to building with it, this is for you.",
  },
  {
    slug: "finance",
    title: "Hands-On Finance Workshop: Trade Live. Learn Investing. Win Prizes.",
    shortTitle: "Trade Live. Learn Investing.",
    category: "Finance & Investing",
    containerAsset: "/images/events/container-nagpur-startup.png",
    date: "29 January 2027",
    startDate: "2027-01-29",
    format: "BSE 500 simulator + expert-led workshop",
    registrationFee: "₹250 per participant",
    summary: "Trade with virtual money on 27–28 January, then learn investing from an expert on 29 January.",
    introduction: [
      "Learn how the market works by making trading decisions, seeing the results, and having an expert explain the reasons behind them. First you trade, then you learn.",
    ],
    sections: [
      {
        heading: "Step 1: Trade on 27–28 January",
        items: [
          "Get access to a BSE 500 stock market simulator two days before the workshop.",
          "Trade with virtual money in a live market environment, without risking your savings.",
          "Buy and sell BSE 500 stocks, build a portfolio and see how your decisions play out.",
          "Make mistakes where they cost nothing and teach you a lot.",
        ],
      },
      {
        heading: "Step 2: Learn on 29 January",
        items: [
          "Learn stock market basics from an experienced trainer.",
          "Explore how to think about investments and compare stocks with other options.",
          "Understand mutual funds and how they fit into a beginner’s plan.",
          "Connect your simulator experience to real-world investing decisions.",
        ],
      },
      {
        heading: "What you’ll walk away with",
        items: [
          "Practical trading experience, not just theory.",
          "An understanding of stock market and mutual fund basics.",
          "Confidence to start your investing journey and a foundation in personal finance.",
        ],
      },
    ],
    highlight: {
      heading: "Prizes worth up to ₹5,000",
      text: "Top performers win prizes based on their simulator performance.",
    },
    audience: "Complete beginners and curious investors. No prior knowledge of stocks or finance is needed.",
  },
  {
    slug: "tech-industry",
    title: "Tech Hands-On Workshop by Industry Experts",
    shortTitle: "Build with Industry Experts",
    category: "Tech & Industry",
    containerAsset: "/images/events/container-hackathon.png",
    date: "30 January 2027",
    startDate: "2027-01-30",
    format: "3–4 hour hands-on workshop with Ankit & Nandani",
    registrationFee: "₹300 per participant",
    summary: "Build something with industry experts. The workshop topic will be announced soon.",
    introduction: [
      "Tutorials teach syntax. Industry experts show how real products get built. Work directly with people who build and ship products, and create something yourself with their guidance.",
      "The specific technology and workshop topic will be announced soon.",
    ],
    sections: [
      {
        heading: "What to expect",
        items: [
          "Code, build and experiment in a fully hands-on session.",
          "Learn how the technology is used in real projects and teams.",
          "Work through practical tasks and get your questions answered on the spot.",
          "Find out what companies expect from freshers in this domain.",
        ],
      },
      {
        heading: "What you’ll walk away with",
        items: [
          "Practical, project-style experience in the workshop topic.",
          "A certificate of participation.",
          "Direct exposure to industry experts and the way they work.",
          "Skills and confidence to add to your resume and portfolio.",
        ],
      },
    ],
    audience: "Students who like to build things, whether they are just starting out or already code regularly.",
  },
  {
    slug: "coming-soon",
    title: "Workshop 4: Coming Soon",
    shortTitle: "Workshop 4",
    category: "Coming Soon",
    containerAsset: "/images/events/container-workshops.png",
    date: "To be announced",
    format: "Details coming soon",
    summary: "One more workshop is on its way. Check back for its topic, date and format.",
    introduction: ["The fourth workshop will be announced soon. Its topic, schedule and session details are still to come."],
    sections: [],
    audience: "Details will be announced soon.",
  },
];

export const workshopPath = (slug: string) => `/events/workshops/${slug}`;

export function getWorkshopBySlug(slug: string): Workshop | undefined {
  return workshops.find((workshop) => workshop.slug === slug);
}

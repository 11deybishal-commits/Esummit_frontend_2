"use client";

import { useEffect, useRef, useState } from "react";
import { EventDetailsStage } from "./EventDetailsStage";
import styles from "./EventDetails.module.css";

interface Workshop {
  title: string;
  shortTitle: string;
  date: string;
  format: string;
  summary: string;
  introduction: string[];
  sections: { heading: string; items: string[] }[];
  highlight?: { heading: string; text: string };
  audience: string;
}

const workshops: Workshop[] = [
  {
    title: "Build Your First AI Agent: Agentic AI Hands-On Workshop",
    shortTitle: "Build Your First AI Agent",
    date: "29 January 2027",
    format: "Led by a Microsoft MVP",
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
    title: "Hands-On Finance Workshop: Trade Live. Learn Investing. Win Prizes.",
    shortTitle: "Trade Live. Learn Investing.",
    date: "29 January 2027",
    format: "BSE 500 simulator + expert-led workshop",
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
    title: "Tech Hands-On Workshop by Industry Experts",
    shortTitle: "Build with Industry Experts",
    date: "30 January 2027",
    format: "3–4 hour hands-on workshop",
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
    title: "Workshop 4: Coming Soon",
    shortTitle: "Workshop 4",
    date: "To be announced",
    format: "Details coming soon",
    summary: "One more workshop is on its way. Check back for its topic, date and format.",
    introduction: ["The fourth workshop will be announced soon. Its topic, schedule and session details are still to come."],
    sections: [],
    audience: "Details will be announced soon.",
  },
];

export function WorkshopsContent({ asset, bayLabel }: { asset: string; bayLabel: string }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selected = selectedIndex === null ? null : workshops[selectedIndex];
  const detailRef = useRef<HTMLElement | null>(null);
  const topRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (selectedIndex !== null) {
      detailRef.current?.scrollIntoView({ block: "start" });
    }
  }, [selectedIndex]);

  const showWorkshop = (index: number) => setSelectedIndex(index);

  const showAllWorkshops = () => {
    setSelectedIndex(null);
    topRef.current?.scrollIntoView({ block: "start" });
  };

  return (
    <div ref={topRef} className={styles.workshopsExperience}>
      <EventDetailsStage asset={asset} title="Workshops">
        <div className={styles.workshopsShell}>
          <header className={styles.workshopsHeader}>
            <div className={styles.workshopsKicker}>
              <span className={styles.bayStamp}>{bayLabel} • E-SUMMIT ’27</span>
              <span>THE WORKSHOP SERIES</span>
            </div>
            <div className={styles.workshopsHeadingRow}>
              <div>
                <h1 className={styles.workshopsTitle}>Workshops<span>.</span></h1>
                <p className={styles.workshopsLead}>Four sessions. Real skills. Things you can actually build.</p>
              </div>
              <div className={styles.workshopsHeaderAside}>
                <strong>29—30 JAN 2027</strong>
                <span>IIIT NAGPUR / 04 SESSIONS</span>
              </div>
            </div>
          </header>

          <div className={styles.workshopGrid}>
            {workshops.map((workshop, index) => (
              <button
                key={workshop.title}
                type="button"
                className={styles.workshopCard}
                aria-expanded={selectedIndex === index}
                onClick={() => showWorkshop(index)}
              >
                <span className={styles.workshopCardTop}>
                  <span className={styles.workshopNumber}>SESSION / {String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.workshopCardDate}>{index === 3 ? "TO BE ANNOUNCED" : workshop.date.toUpperCase()}</span>
                </span>
                <strong className={styles.workshopCardTitle}>{workshop.shortTitle}</strong>
                <span className={styles.workshopCardSummary}>{workshop.summary}</span>
                <span className={styles.workshopCardFooter}>
                  <span>{index === 3 ? "Preview session" : "Explore session"}</span>
                  <span className={styles.workshopCardArrow} aria-hidden="true">↗</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </EventDetailsStage>

      {selected && (
        <section ref={detailRef} className={styles.workshopDetailSection} aria-label={`${selected.shortTitle} details`}>
          <div className={styles.workshopDetailToolbar}>
            <button type="button" className={styles.workshopBack} onClick={showAllWorkshops}>
              ← All workshops
            </button>
            <span>WORKSHOP DETAILS / E-SUMMIT ’27</span>
          </div>
          <article className={styles.workshopDetailPanel}>
            <div className={styles.workshopEyebrow}>Session {String(selectedIndex! + 1).padStart(2, "0")} / 04</div>
            <h2>{selected.title}</h2>
            <p className={styles.workshopMeta}>{selected.format} <span aria-hidden="true">•</span> {selected.date} <span aria-hidden="true">•</span> E-Summit 2027, IIIT Nagpur</p>
            {selectedIndex !== 3 && (
              <button type="button" className={styles.workshopRegister}>
                Register now <span aria-hidden="true">↗</span>
              </button>
            )}
            {selected.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {selected.sections.map((section) => (
              <section key={section.heading} className={styles.workshopSection}>
                <h3>{section.heading}</h3>
                <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
            ))}
            {selected.highlight && (
              <aside className={styles.workshopHighlight}>
                <h3>{selected.highlight.heading}</h3>
                <p>{selected.highlight.text}</p>
              </aside>
            )}
            {selectedIndex !== 3 && (
              <section className={styles.workshopSection}>
                <h3>Who should attend</h3>
                <p>{selected.audience}</p>
                <p>Seats are limited. Registration is through the E-Summit 2027 website.</p>
              </section>
            )}
          </article>
        </section>
      )}
    </div>
  );
}

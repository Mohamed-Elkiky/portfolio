export type TimelineItem = {
  title: string;
  organisation: string;
  period?: string;
  description: string;
};

export const bio =
  "I'm a Computing graduate from UWE Bristol, now based in Birmingham. I like building things end to end: Django backends, React front ends and the machine learning models behind them. My dissertation trained reinforcement learning agents to trade crypto, and on the side I wrote a ray tracer in C++ to learn graphics from first principles. I'm looking for a graduate software engineering role where I can ship real products and keep learning.";

export const education: TimelineItem[] = [
  {
    title: "BSc Computing",
    organisation: "UWE Bristol",
    period: "2026",
    description: "Dissertation on reinforcement learning agents for crypto trading.",
  },
];

export const experience: TimelineItem[] = [
  {
    title: "Customer Service Representative",
    organisation: "Boost Mobile",
    period: "2023 to 2024",
    description:
      "Remote role solving account and technical issues, explaining problems in plain language.",
  },
  {
    title: "Peer tutor",
    organisation: "UWE Bristol",
    description:
      "Helped fellow software development students debug code and understand coursework.",
  },
];

export type TimelineItem = {
  title: string;
  organisation: string;
  period?: string;
  description: string;
};

export const bio =
  "I'm a Computer Science graduate from UWE Bristol (2:1), based in Birmingham. I build software end to end, from Django and PostgreSQL backends to React front ends and the machine learning models that power them. My dissertation compared Q-Learning, DQN and PPO agents for cryptocurrency trading, and independently I built a C++ ray tracer to understand rendering from first principles. I'm seeking a graduate software engineering role where I can deliver production-quality work and continue developing as an engineer.";

export const education: TimelineItem[] = [
  {
    title: "BSc (Hons) Computer Science, 2:1",
    organisation: "UWE Bristol",
    period: "2022 to 2026",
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

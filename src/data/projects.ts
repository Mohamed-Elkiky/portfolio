export type ProjectStatus = "Complete" | "In progress";
export type ProjectContext = "Solo" | "Team" | "Client";

export type Project = {
  slug: string;
  name: string;
  status: ProjectStatus;
  context: ProjectContext;
  description: string;
  tech: string[];
  repoUrl: string;
  liveUrl?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "kiln",
    name: "Kiln",
    status: "Complete",
    context: "Solo",
    description:
      "A ray tracer written from scratch in C++ that turns 3D scenes into rendered images.",
    tech: ["C++"],
    repoUrl: "https://github.com/Mohamed-Elkiky", // TODO: real repo URL
    featured: true,
  },
  {
    slug: "codeweft",
    name: "Codeweft",
    status: "In progress",
    context: "Team",
    description:
      "Write backend code and watch it turn into a live graph of endpoints, functions and calls, with requests animated as they flow through.",
    tech: ["Python"],
    repoUrl: "https://github.com/Mohamed-Elkiky/Codeweft",
    featured: true,
  },
  {
    slug: "rl-trading-bot",
    name: "RL trading bot",
    status: "Complete",
    context: "Solo",
    description:
      "My dissertation: Q-Learning, DQN and PPO agents trained on BTC-USD data and benchmarked against a rule-based strategy.",
    tech: ["Python", "TensorFlow", "Pandas", "Gymnasium"],
    repoUrl: "https://github.com/Mohamed-Elkiky", // TODO: real repo URL
    featured: true,
  },
  {
    slug: "brfn-marketplace",
    name: "BRFN marketplace",
    status: "Complete",
    context: "Team",
    description:
      "A multi-vendor local food marketplace with checkout, producer dashboards, weekly settlements and food miles calculated from postcodes.",
    tech: ["Python", "Django", "PostgreSQL", "Docker"],
    repoUrl:
      "https://github.com/Mohamed-Elkiky/UFCFTR-30-3---Distributed-and-enterprise-software-development",
    featured: true,
  },
  {
    slug: "produce-grading",
    name: "Produce grading",
    status: "Complete",
    context: "Team",
    description:
      "A computer vision model that grades fresh produce as healthy or rotten, with Grad-CAM heatmaps explaining each prediction.",
    tech: ["Python", "PyTorch", "FastAPI"],
    repoUrl: "https://github.com/Mohamed-Elkiky", // TODO: real repo URL
    featured: true,
  },
  {
    slug: "cashier-system",
    name: "Cashier system",
    status: "In progress",
    context: "Solo",
    description:
      "A supermarket point-of-sale desktop app with a Django backend and an Electron and React front end.",
    tech: ["Python", "Django", "React", "Electron"],
    repoUrl: "https://github.com/Mohamed-Elkiky", // TODO: real repo URL
    featured: true,
  },
];

export type SkillGroup = {
  area: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    area: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "C++", "SQL"],
  },
  {
    area: "Backend",
    skills: ["Django", "Django REST Framework", "FastAPI", "PostgreSQL", "REST APIs"],
  },
  {
    area: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Electron"],
  },
  {
    area: "AI/ML",
    skills: ["PyTorch", "TensorFlow", "Pandas", "Reinforcement learning", "Computer vision"],
  },
  {
    area: "Cloud and DevOps",
    skills: ["Docker", "AWS", "Terraform", "GitHub Actions", "Git"],
  },
];

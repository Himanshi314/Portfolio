export interface SkillCategory {
  category: string;
  items: string[];
}

export const skills: SkillCategory[] = [
  {
    category: "Frontend",
    items: ["React", "TypeScript", "Tailwind CSS", "Three.js", "Framer Motion", "Flutter"],
  },
  {
    category: "Backend & AI",
    items: ["Python", "FastAPI", "Node.js", "TensorFlow", "PyTorch", "Machine Learning"],
  },
  {
    category: "Tools & Infrastructure",
    items: ["PostgreSQL", "MongoDB", "Firebase", "Docker", "Git", "C++"],
  },
];

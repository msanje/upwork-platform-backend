type TestProject = {
  title: string;
  category: string;
  budget_min: number;
  budget_max: number;
  status: "open" | "in_progress" | "completed" | "cancelled";
  required_skills: string[];
};

export const testProjects: TestProject[] = [
  {
    title: "one",
    category: "Web Development",
    budget_min: 100,
    budget_max: 500,
    status: "open",
    required_skills: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "two",
    category: "FullStack",
    budget_min: 400,
    budget_max: 800,
    status: "open",
    required_skills: ["Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    title: "three",
    category: "Backend",
    budget_min: 600,
    budget_max: 1000,
    status: "open",
    required_skills: ["Node.js", "MySQL", "Authentication"],
  },
  {
    title: "four",
    category: "Backend",
    budget_min: 450,
    budget_max: 550,
    status: "open",
    required_skills: ["Node.js", "Redis", "PostgreSQL"],
  },
  {
    title: "five",
    category: "Backend",
    budget_min: 300,
    budget_max: 1200,
    status: "in_progress",
    required_skills: ["Node.js", "Redis"],
  },
  {
    title: "six",
    category: "Web Development",
    budget_min: 500,
    budget_max: 600,
    status: "open",
    required_skills: ["Node.js", "Redis", "PostgreSQL"],
  },
];

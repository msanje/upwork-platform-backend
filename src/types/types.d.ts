type ProjectQuery = {
  category?: string;
  minBudget?: number;
  maxBudget?: number;
  status?: "open" | "in_progress" | "completed" | "cancelled";
  skills?: string[];
};

type Project = {
  id: string;
  cliend_id: string;
  title: string;
  description: string;
  category: string;
  budget_min: string;
  budget_max: string;
  deadline: string;
  status: string;
  required_skills: string[];
};

type Milestone = {
  title: string;
  description: string;
  amount: number;
  dueDate: string;
};

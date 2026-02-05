export type ProjectFromDB = {
  id: string;
  client_id: string;
  title: string;
  description: string;
  category: string;
  budget_min: string;
  budget_max: string;
  deadline: string;
  status: "open" | "in_progress" | "completed" | "cancelled";
  required_skills: string[];
  created_at: string;
};

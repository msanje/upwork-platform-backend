import { pool } from "../db";
import { ProjectFromDB } from "../db/types/project.db";

export const createProject = async (
  clientId: string,
  title: string,
  description: string,
  category: string,
  budgetMin: number,
  budgetMax: number,
  deadline: string,
  requiredSkills: string[],
) => {
  const query =
    "INSERT INTO projects (client_id, title, description, category, budget_min, budget_max, deadline, required_skills) values ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *";

  const result = await pool.query(query, [
    clientId,
    title,
    description,
    category,
    budgetMin,
    budgetMax,
    deadline,
    JSON.stringify(requiredSkills),
  ]);

  return result.rows[0];
};

export const getProjects = async (
  category: string | undefined,
  minBudget: number | undefined,
  maxBudget: number | undefined,
  status: "open" | "in_progress" | "completed" | "cancelled" | undefined,
  skills: string[] | undefined,
) => {
  const query = "SELECT * FROM projects";

  const result = await pool.query(query);

  const allProjects: ProjectFromDB[] = result.rows;

  const projects = allProjects.filter(
    (proj) =>
      (category == undefined || proj.category) &&
      (minBudget == undefined ||
        maxBudget == undefined ||
        (!Number.isNaN(Number(proj.budget_min)) &&
          Number(proj.budget_min) <= maxBudget) ||
        (!Number.isNaN(Number(proj.budget_max)) &&
          Number(proj.budget_max) >= minBudget)) &&
      (skills == undefined ||
        skills.map((skill) => proj.required_skills.includes(skill)),
      status == undefined || proj.status == status),
  );

  return projects;
};

export const getProjectByProjectId = async (projectId: string) => {
  const query = "SELECT * FROM projects WHERE id = $1";

  const result = await pool.query(query, [projectId]);

  return result.rows[0];
};

export const getTotalProposalCountByProjectId = async (projectId: string) => {
  const query = "SELECT COUNT(*) FROM proposals WHERE project_id = $1";
  const result = await pool.query(query, [projectId]);

  return Number(result.rows[0]?.count ?? 0);
};

export const getProjectTitleByProjectId = async (projectId: string) => {
  const query = "SELECT * FROM projects WHERE id = $1";

  const result = await pool.query(query, [projectId]);

  const projectTitle = result.rows[0].title;

  return projectTitle;
};

export const updateProjectByProjectId = async (projectId: string) => {
  const query = "UPDATE projects SET status = $1 WHERE id = $2 RETURNING *";

  const result = await pool.query(query, ["completed", projectId]);

  return result.rows[0];
};

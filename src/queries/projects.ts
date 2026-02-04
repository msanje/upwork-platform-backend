import { pool } from "../db";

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

import { pool } from "../db";
import { MilestonesFromDB } from "../db/types/milestone.db";

export const createMilestones = async (
  contractId: string,
  title: string,
  description: string,
  amount: number,
  dueDate: string,
  orderIndex: number,
) => {
  const query =
    "INSERT INTO milestones (contract_id, title, description, amount, due_date, order_index) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *";

  const result = await pool.query(query, [
    contractId,
    title,
    description,
    amount,
    dueDate,
    orderIndex,
  ]);

  const milestone: MilestonesFromDB = result.rows[0];

  return milestone;
};

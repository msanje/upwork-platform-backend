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

export const getMilestones = async () => {
  const query = "SELECT * FROM milestones";

  const result = await pool.query(query);

  return result.rows;
};

export const getMilestonesByContractId = async (contractId: string) => {
  const query = "SELECT * FROM milestones WHERE contract_id = $1";

  const result = await pool.query(query, [contractId]);

  return result.rows;
};

export const getMilestoneByid = async (milestoneId: string) => {
  const query = "SELECT * FROM milestones WHERE id = $1";
  const result = await pool.query(query, [milestoneId]);

  return result.rows[0];
};

export const submitMilestone = async (milestoneId: string) => {
  const query =
    "UPDATE milestones SET status = $1, submitted_at = $2 WHERE id = $3 RETURNING *";

  const submitted_at = new Date().toISOString();
  const result = await pool.query(query, [
    "submitted",
    submitted_at,
    milestoneId,
  ]);

  return result.rows[0];
};

export const approveMilestone = async (milestoneId: string) => {
  const query =
    "UPDATE milestones SET status = $1, approved_at = $2 WHERE id = $3 RETURNING *";

  const approved_at = new Date().toISOString();
  const result = await pool.query(query, [
    "approved",
    approved_at,
    milestoneId,
  ]);

  return result.rows[0];
};

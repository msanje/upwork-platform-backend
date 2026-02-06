import { pool } from "../db";
import { ContractFromDB } from "../routes/contracts";

export const createContract = async (
  projectId: string,
  freelancerId: string,
  userId: string,
  milestoneAmounts: number,
) => {
  const query =
    "INSERT INTO contracts (project_id, freelancer_id, client_id, total_amount) VALUES ($1, $2, $3, $4) RETURNING *";

  const result = await pool.query(query, [
    projectId,
    freelancerId,
    userId,
    milestoneAmounts,
  ]);

  const contract: ContractFromDB = result.rows[0];

  return contract;
};

// TODO:
export const getContractByProposalId = async () => {
  const query = "SELECT * FROM contracts WHERE proposal_id = $1";
};

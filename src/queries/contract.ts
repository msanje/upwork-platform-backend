import { pool } from "../db";
import { ContractFromDB } from "../db/types/contracts.db";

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

export const getContractsByUserId = async (
  userId: string,
  queryStatus: string | undefined,
  queryRole: string | undefined,
) => {
  const queries = [
    "SELECT * FROM contracts WHERE freelancer_id = $1 AND status = $2",
    "SELECT * FROM contracts WHERE client_id = $1 AND status = $2",
    "SELECT * FROM contracts WHERE freelancer_id = $1",
    "SELECT * FROM contracts WHERE client_id = $1",
    "SELECT * FROM contracts WHERE status = $2",
    "SELECT * FROM contracts",
  ] as const;

  const role =
    queryRole === "client" || queryRole === "freelancer"
      ? queryRole
      : undefined;
  const status =
    queryStatus === "active" ||
    queryStatus === "completed" ||
    queryStatus === "cancelled"
      ? queryStatus
      : undefined;

  const query =
    role == "freelancer" && status
      ? queries[0]
      : role == "client" && status
        ? queries[1]
        : !status && role === "freelancer"
          ? queries[2]
          : !status && role === "client"
            ? queries[3]
            : !role && status
              ? queries[4]
              : queries[5];

  let params: unknown[] = [];

  if (query === queries[0] || query === queries[1]) {
    params = [userId, status];
  } else if (query === queries[2] || query === queries[3]) {
    params = [userId];
  } else if (query === queries[4]) {
    params = [status];
  }

  const result = await pool.query(query, params);

  const contracts: ContractFromDB[] = result.rows;

  return contracts;
};

export const updateContractByContractId = async (contractId: string) => {
  const query =
    "UPDATE contracts SET status = $1, completed_at = $2 WHERE id = $3 RETURNING *";

  const completed_at = new Date().toISOString();
  const result = await pool.query(query, [
    "completed",
    completed_at,
    contractId,
  ]);

  return result.rows[0];
};

export const getContractByContractId = async (contractId: string) => {
  const query = "SELECT * FROM contracts WHERE id = $1";

  const result = await pool.query(query, [contractId]);

  return result.rows[0];
};

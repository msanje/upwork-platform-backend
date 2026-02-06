import { pool } from "../db";
import { ProposalFromDB } from "../db/types/proposal.db";

export const createProposal = async (
  projectId: string,
  userId: string,
  coverLetter: string,
  proposedPrice: number,
  estimatedDuration: number,
) => {
  const query =
    "INSERT INTO proposals (project_id, freelancer_id, cover_letter, proposed_price, estimated_duration) values ($1, $2, $3, $4, $5) RETURNING *;";

  const result = await pool.query(query, [
    projectId,
    userId,
    coverLetter,
    proposedPrice,
    estimatedDuration,
  ]);

  const proposal: ProposalFromDB = result.rows[0];

  return proposal;
};

export const getProposalsByProjectId = async (projectId: string) => {
  const query = "SELECT * FROM proposals WHERE project_id = $1";

  const result = await pool.query(query, [projectId]);

  return result.rows;
};

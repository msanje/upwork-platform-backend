import { pool } from "../db";
import { ProposalFromDB } from "../db/types/proposal.db";
import { ContractFromDB } from "../routes/contracts";
import { MilestonesFromDB } from "../routes/milestones";
import { createContract } from "./contract";
import { createMilestones } from "./milestone";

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

export const getProposalByProposalId = async (proposalId: string) => {
  const query = "SELECT * FROM proposals WHERE id = $1";

  const result = await pool.query(query, [proposalId]);

  const proposal: ProposalFromDB = result.rows[0];

  return proposal;
};

export const acceptProposal = async (
  milestones: Milestone[],
  projectId: string,
  freelancerId: string,
  userId: string,
  milestoneAmounts: number,
) => {
  const contract = await createContract(
    projectId,
    freelancerId,
    userId,
    milestoneAmounts,
  );

  const resultMilestones: MilestonesFromDB[] = [];

  if (contract) {
    await Promise.all(
      milestones.map(async (milestone, index) => {
        const result = await createMilestones(
          contract.id,
          milestone.title,
          milestone.description,
          milestone.amount,
          milestone.dueDate,
          index,
        );

        resultMilestones.push(result);
      }),
    );
  }

  return { contract, resultMilestones };
};

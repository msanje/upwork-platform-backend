import { Router } from "express";
import { middleware } from "../middleware/auth";
import { acceptProposal, getProposalByProposalId } from "../queries/proposals";
import { Milestones } from "../types/zod/milestones";
import z from "zod";
import { ProposalFromDB } from "../db/types/proposal.db";
import { ContractFromDB } from "../db/types/contracts.db";
import { MilestonesFromDB } from "../db/types/milestone.db";

const proposalsRouter = Router();
proposalsRouter.use(middleware);

// 8.
proposalsRouter.put("/:proposalId/accept", async (req, res) => {
  const { userId, role } = req.user;
  const { proposalId } = req.params;
  const body = req.body;
  const { milestones } = body;

  if (role !== "client") {
    return res.status(400).json({
      success: false,
      data: null,
      error: "FORBIDDEN",
    });
  }

  if (!milestones) {
    return res.status(400).json({
      success: false,
      data: null,
      error: "INVALID_REQUEST",
    });
  }

  try {
    Milestones.parse(milestones);
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: null,
      error: "INVALID_REQUEST",
    });
  }

  type MilestonesType = z.infer<typeof Milestones>;

  const parsedMilestones: MilestonesType = Milestones.parse(milestones);

  let milestoneAmounts = 0;
  parsedMilestones.map((milestone) => {
    milestoneAmounts += milestone.amount;
  });

  let proposal: ProposalFromDB;

  try {
    proposal = await getProposalByProposalId(proposalId);

    if (proposal.status === "accepted") {
      return res.status(400).json({
        success: false,
        data: null,
        error: "PROPOSAL_ALREADY_PROCESSED",
      });
    }

    if (
      !Number.isNaN(Number(proposal.proposed_price)) &&
      milestoneAmounts !== Number(proposal.proposed_price)
    ) {
      return res.status(400).json({
        success: false,
        data: null,
        error: "INVALID_MILESTONE_AMOUNTS",
      });
    }
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: null,
      error: "PROPOSAL_NOT_FOUND",
    });
  }

  let contract: ContractFromDB, milestonesFromDB: MilestonesFromDB[];

  try {
    ({ contract, resultMilestones: milestonesFromDB } = await acceptProposal(
      milestones,
      proposal.project_id,
      proposal.freelancer_id,
      userId,
      milestoneAmounts,
    ));
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: null,
      error: "INVALID_REQUEST",
    });
  }

  const response = {
    success: true,
    data: {
      proposal: {
        id: proposal.id,
        status: proposal.status,
      },
      contract: {
        id: contract.id,
        projectId: contract.project_id,
        freelancerId: contract.freelancer_id,
        clientId: contract.client_id,
        totalAmount: contract.total_amount,
        status: contract.status,
        startedAt: contract.started_at,
      },
      milestones: milestonesFromDB,
    },
    error: null,
  };

  return res.status(201).json(response);
});

export default proposalsRouter;

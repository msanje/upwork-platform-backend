import { Router } from "express";
import { middleware } from "../middleware/auth";
import {
  approveMilestone,
  getMilestoneByid,
  getMilestonesByContractId,
  submitMilestone,
} from "../queries/milestone";
import {
  getContractByContractId,
  updateContractByContractId,
} from "../queries/contract";
import { updateProjectByProjectId } from "../queries/projects";

const milestonesRouter = Router();
milestonesRouter.use(middleware);

milestonesRouter.put("/:milestoneId/submit", async (req, res) => {
  const { userId, role } = req.user;
  const { milestoneId } = req.params;

  if (role !== "freelancer") {
    return res.status(400).json({
      success: false,
      data: null,
      error: "FORBIDDEN",
    });
  }

  let contractId: string;
  let milestone: any;
  let milestones: any;

  try {
    milestone = await getMilestoneByid(milestoneId);

    contractId = milestone.contract_id;

    if (milestone.status === "submitted" || milestone.status === "approved") {
      return res.status(400).json({
        success: false,
        data: null,
        error: "MILESTONE_ALREADY_SUBMITTED",
      });
    }
  } catch (error) {
    return res.status(404).json({
      success: false,
      data: null,
      error: "MILESTONE_NOT_FOUND",
    });
  }

  try {
    milestones = await getMilestonesByContractId(contractId);
  } catch (error) {
    return res.status(404).json({
      success: false,
      data: null,
      error: "MILESTONE_NOT_FOUND",
    });
  }

  const previous_milestone = milestones.find(
    (m: any) => m.order_index === milestone.order_index - 1,
  );

  if (
    previous_milestone !== undefined &&
    previous_milestone.status !== "approved"
  ) {
    const response = {
      success: false,
      data: null,
      error: "PREVIOUS_MILESTONE_INCOMPLETE",
    };

    return res.status(400).json(response);
  } else {
    try {
      const result = await submitMilestone(milestoneId);

      const data = {
        id: result.id,
        contractId: result.contract_id,
        title: result.title,
        description: result.description,
        amount: result.amount,
        dueDate: result.due_date,
        orderIndex: result.order_index,
        status: result.status,
        submittedAt: result.submitted_at,
      };

      return res.status(200).json({
        success: true,
        data: data,
        error: null,
      });
    } catch (error) {
      return res.status(404).json({
        success: false,
        data: null,
        error: "MILESTONE_NOT_FOUND",
      });
    }
  }
});

milestonesRouter.put("/:milestoneId/approve", async (req, res) => {
  const { userId, role } = req.user;
  const { milestoneId } = req.params;

  if (role !== "client") {
    return res.status(400).json({
      success: false,
      data: null,
      error: "FORBIDDEN",
    });
  }

  let milestones: any;
  let milestone: any;
  let contractId: any;
  let projectId: string;

  try {
    milestone = await getMilestoneByid(milestoneId);

    contractId = milestone.contract_id;

    if (milestone) {
      if (milestone.status === "approved") {
        return res.status(400).json({
          success: false,
          data: null,
          error: "MILESTONE_ALREADY_APPROVED",
        });
      }

      if (milestone.status !== "submitted") {
        return res.status(400).json({
          success: false,
          data: null,
          error: "MILESTONE_NOT_SUBMITTED",
        });
      }
    }
  } catch (error) {
    return res.status(404).json({
      success: false,
      data: null,
      error: "MILESTONE_NOT_FOUND",
    });
  }

  let updatedMilestone: any;

  try {
    milestones = await getMilestonesByContractId(contractId);
  } catch (error) {
    return res.status(404).json({
      success: false,
      data: null,
      error: "MILESTONE_NOT_FOUND",
    });
  }

  if (milestones.length > 1) {
    if (milestoneId == milestones[milestones.length - 1].id) {
      await updateContractByContractId(contractId);

      const contract = await getContractByContractId(contractId);
      await updateProjectByProjectId(contract.project_id);
    }
  }

  try {
    updatedMilestone = await approveMilestone(milestoneId);
  } catch (error) {
    return res.status(404).json({
      success: false,
      data: null,
      error: "MILESTONE_NOT_FOUND",
    });
  }

  return res.status(200).json({
    success: true,
    data: {
      id: updatedMilestone.id,
      contractId: updatedMilestone.contract_id,
      title: updatedMilestone.title,
      status: updatedMilestone.status,
      approvedAt: updatedMilestone.approved_at,
    },
    error: null,
  });
});

export default milestonesRouter;

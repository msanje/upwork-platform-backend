import { Router } from "express";
import { middleware } from "../middleware/auth";
import { getContractsByUserId } from "../queries/contract";
import { ContractFromDB } from "../db/types/contracts.db";
import { getUserNameById } from "../queries/users";
import {
  getProjectByProjectId,
  getTotalProposalCountByProjectId,
} from "../queries/projects";

const contractsRouter = Router();

contractsRouter.use(middleware);

// 9.
// INCOMPLETE:
contractsRouter.get("/", async (req, res) => {
  const { userId, role } = req.user;
  const raw = req.query;

  const queryStatus = raw.status as string | undefined;
  const queryRole = raw.role as string | undefined;

  let contracts: ContractFromDB[];

  try {
    contracts = await getContractsByUserId(userId, queryStatus, queryRole);
  } catch (error) {
    return res.status(401).json({
      success: false,
      data: null,
      error: "UNAUTHORIZED",
    });
  }

  // Get all the projects of all the contracts.
  const projects = await Promise.all(
    (
      await Promise.all(
        contracts.map((contract) => getProjectByProjectId(contract.project_id)),
      )
    ).map(async (project) => ({
      id: project.id,
      clientId: project.client_id,
      title: project.title,
      description: project.description,
      category: project.category,
      budgetMin: project.budget_min,
      budgetMax: project.budget_max,
      deadline: project.deadline,
      status: project.status,
      requiredSkills: project.required_skills,
      createdAt: project.created_at,
      proposalCount: await getTotalProposalCountByProjectId(project.id),
    })),
  );

  // TODO: Send projects with proper format
  const data = await Promise.all(
    contracts.map(async (contract) => ({
      id: contract.id,
      clientId: contract.client_id,
      clientName: await getUserNameById(contract.client_id),
      projects,
    })),
  );

  const response = {
    success: true,
    data: data,
    error: null,
  };

  return res.status(201).json(response);
});

export default contractsRouter;

import { Router } from "express";
import { ProjectSchema } from "../types/zod/projects";
import {
  createProject,
  getProjectByProjectId,
  getProjects,
} from "../queries/projects";
import { middleware } from "../middleware/auth";
import { getFreelancerSkills, getUserById } from "../queries/users";
import { createProposal, getProposalsByProjectId } from "../queries/proposals";
import { ProposalFromDB } from "../db/types/proposal.db";
import { UserFromDB } from "../db/types/user.db";

const projectsRouter = Router();

projectsRouter.use(middleware);

// 4.
projectsRouter.post("/", async (req, res) => {
  const {
    title,
    description,
    category,
    budgetMin,
    budgetMax,
    deadline,
    requiredSkills,
  } = req.body;
  const { userId, role } = req.user;

  if (budgetMin > budgetMax) {
    return res.status(400).json({
      success: false,
      data: null,
      error: "INVALID_REQUEST",
    });
  }

  if (role !== "client") {
    return res.status(400).json({
      success: false,
      data: null,
      error: "FORBIDDEN",
    });
  }

  const project = {
    title,
    description,
    category,
    budgetMin,
    budgetMax,
    deadline,
    requiredSkills,
  };

  try {
    ProjectSchema.parse(project);
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: null,
      error: "INVALID_REQUEST",
    });
  }

  let result;
  try {
    result = await createProject(
      userId,
      title,
      description,
      category,
      budgetMin,
      budgetMax,
      deadline,
      requiredSkills,
    );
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
      id: result.id,
      title: result.title,
      description: result.description,
      category: result.category,
      budgetMin: result.budget_min,
      budgetMax: result.budget_max,
      deadline: result.deadline,
      status: result.status,
      requiredSkills: result.required_skills,
      createdAt: result.created_at,
    },
    error: null,
  };

  return res.status(201).json(response);
});

// 5.
// AT_HERE:
// ADD this route tests after complete proposals
projectsRouter.get("/", async (req, res) => {
  const { userId } = req.user;
  const raw = req.query;

  const query: ProjectQuery = {
    ...(typeof raw.category === "string" ? { category: raw.category } : {}),

    ...(typeof raw.minBudget === "string" &&
    !Number.isNaN(Number(raw.minBudget))
      ? { minBudget: Number(raw.minBudget) }
      : {}),

    ...(typeof raw.maxBudget === "string" &&
    !Number.isNaN(Number(raw.maxBudget))
      ? { maxBudget: Number(raw.maxBudget) }
      : {}),

    ...(raw.status === "open" ||
    raw.status === "in_progress" ||
    raw.status === "completed" ||
    raw.status === "cancelled"
      ? { status: raw.status }
      : {}),

    ...(typeof raw.skills === "string"
      ? {
          skills: raw.skills
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
        }
      : {}),
  };

  try {
    getUserById(userId);
  } catch (error) {
    return res.status(401).json({
      success: false,
      data: null,
      error: "UNAUTHORIZED",
    });
  }

  const projects = await getProjects(
    query.category,
    query.minBudget,
    query.maxBudget,
    query.status,
    query.skills,
  );

  // TODO: Add these two to the data
  // proposalCount = total number of proposals submitted for this project
  // clientName = name for users table

  const response = {
    success: true,
    data: projects,
    error: null,
  };

  return res.status(200).json(response);
});

// 6
// TODO: Add Tests.
projectsRouter.post("/:projectId/proposals", async (req, res) => {
  const { userId, role } = req.user;
  const { projectId } = req.params;

  const body = req.body;
  const { coverLetter, proposedPrice, estimatedDuration } = body;

  console.log("***************");
  console.log(
    "project: ",
    projectId,
    "userId: ",
    userId,
    "coverLetter: ",
    coverLetter,
    "proposedPrice: ",
    proposedPrice,
    "estimatedDuration: ",
    estimatedDuration,
  );
  console.log("***************");

  if (role !== "freelancer") {
    return res.status(403).json({
      success: false,
      data: null,
      error: "FORBIDDEN",
    });
  }

  try {
    const project = await getProjectByProjectId(projectId);

    if (project.status == "completed" || project.status === "cancelled") {
      return res.status(400).json({
        success: false,
        data: null,
        error: "PROJECT_NOT_OPEN",
      });
    }

    if (project.status == "in_progress") {
      return res.status(400).json({
        success: false,
        data: null,
        error: "PROPOSAL_ALREADY_EXISTS",
      });
    }
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: null,
      error: "PROJECT_NOT_FOUND",
    });
  }

  let proposal: ProposalFromDB;

  try {
    proposal = await createProposal(
      projectId,
      userId,
      coverLetter,
      proposedPrice,
      estimatedDuration,
    );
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
      id: proposal.id,
      projectId: proposal.project_id,
      freelancerId: proposal.freelancer_id,
      coverLetter: proposal.cover_letter,
      proposedPrice: proposal.proposed_price,
      estimatedDuration: proposal.estimated_duration,
      status: proposal.status,
      submittedAt: proposal.submitted_at,
    },
    error: null,
  };

  return res.status(201).json(response);
});

// 7.
projectsRouter.get("/:projectId/proposals", async (req, res) => {
  const { userId, role } = req.user;
  const { projectId } = req.params;

  if (role !== "client") {
    return res.status(400).json({
      success: false,
      data: null,
      error: "FORBIDDEN",
    });
  }

  try {
    await getProjectByProjectId(projectId);
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: null,
      error: "PROJECT_NOT_FOUND",
    });
  }

  let proposals: ProposalFromDB[];

  // AT_HERE: update key for proposals data
  try {
    proposals = await getProposalsByProjectId(projectId);
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: null,
      error: "PROJECT_NOT_FOUND",
    });
  }

  let freelancer: UserFromDB;

  try {
    freelancer = await getUserById(userId);
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: null,
      error: "UNAUTHORIZED",
    });
  }

  const data = await Promise.all(
    proposals.map(async (proposal) => ({
      id: proposal.id,
      freelancerId: proposal.freelancer_id,
      freelancerSkills: await getFreelancerSkills(proposal.freelancer_id),
      coverLetter: proposal.cover_letter,
      proposedPrice: proposal.proposed_price,
      estimatedDuration: proposal.estimated_duration,
      status: proposal.status,
      submittedAt: proposal.submitted_at,
    })),
  );

  const response = {
    success: true,
    data: data,
    error: null,
  };

  return res.status(200).json(response);
});

export default projectsRouter;

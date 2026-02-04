import { Router } from "express";
import { ProjectSchema } from "../types/zod/projects";
import { createProject } from "../queries/projects";
import { middleware } from "../middleware/auth";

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
    console.log("three");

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
    console.log("two");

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
    console.log("one");
    console.log("error: ", error);

    return res.status(400).json({
      success: false,
      data: null,
      error: "INVALID_REQUEST",
    });
  }

  console.log("result.requiredSkills");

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

export default projectsRouter;

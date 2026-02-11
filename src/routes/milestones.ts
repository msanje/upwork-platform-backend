import { Router } from "express";
import { middleware } from "../middleware/auth";

const milestonesRouter = Router();
milestonesRouter.use(middleware);

// STATE: Evaluating available starting points to choose the one that best advances the current goal.

// AT_HERE:

milestonesRouter.put("/:milestoneId/submit", (req, res) => {
  const { userId, role } = req.user;

  if (role !== "freelancer") {
    return res.status(400).json({
      success: false,
      data: null,
      error: "FORBIDDEN",
    });
  }

  // NOTE: Milestones must be completed sequentially (order_index)
});
export default milestonesRouter;

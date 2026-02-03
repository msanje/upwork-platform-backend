import { Router } from "express";

const authRouter = Router();

authRouter.get("api/auth/signin", (req, res) => {
  return res.send("hello from /signin");
});

export default authRouter;

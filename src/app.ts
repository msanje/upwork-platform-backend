import express from "express";
import authRouter from "./routes/auth";
import servicesRouter from "./routes/services";
import projectsRouter from "./routes/projects";
import proposalsRouter from "./routes/proposals";
import contractsRouter from "./routes/contracts";
import milestonesRouter from "./routes/milestones";
import reviewsRouter from "./routes/reviews";

export const app = express();

app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/services", servicesRouter);
app.use("/api/projects", projectsRouter);
app.use("/api/proposals", proposalsRouter);
app.use("/api/contracts", contractsRouter);
app.use("/api/milestones", milestonesRouter);
app.use("/api/reviews", reviewsRouter);

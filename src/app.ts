import express from "express";
import authRouter from "./routes/auth";
import servicesRouter from "./routes/services";
import projectsRouter from "./routes/projects";
import proposalsRouter from "./routes/proposals";

export const app = express();

app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/services", servicesRouter);
app.use("/api/projects", projectsRouter);
app.use("/api/proposals", proposalsRouter);

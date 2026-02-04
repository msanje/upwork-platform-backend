import express from "express";
import authRouter from "./routes/auth";
import "dotenv/config";
import servicesRouter from "./routes/services";
import projectsRouter from "./routes/projects";

const app = express();
const port = 3000;

app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/services", servicesRouter);
app.use("/api/projects", projectsRouter);

app.listen(port, () => {
  console.log("Server listening on port 3000");
});

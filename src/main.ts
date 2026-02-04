import express from "express";
import authRouter from "./routes/auth";
import "dotenv/config";

const app = express();
const port = 3000;

app.use(express.json());

app.use("/api/auth", authRouter);

app.listen(port, () => {
  console.log("Server listening on port 3000");
});

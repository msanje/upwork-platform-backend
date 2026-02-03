import express from "express";
import authRouter from "./routes/auth";

const app = express();
const port = 3000;

app.use(authRouter);

app.get("/", (req, res) => {
  return res.send("hello world");
});

app.listen(port, () => {
  console.log("Server listening on port 3000");
});

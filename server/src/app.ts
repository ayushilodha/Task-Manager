import cors from "cors";
import express from "express";

import { errorHandler, notFoundHandler } from "./middleware/error.middleware.js";
import taskRouter from "./routes/task.routes.js";

const app = express();
const allowedOrigin = process.env.CLIENT_ORIGIN ?? "http://localhost:5173";

app.use(
  cors({
    origin: allowedOrigin
  })
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.status(200).json({ message: "Server is running." });
});

app.use("/api/tasks", taskRouter);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;

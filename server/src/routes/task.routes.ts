import { Router } from "express";

import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  updateTask
} from "../controllers/task.controller.js";
import { asyncHandler } from "../utils/async-handler.js";

const taskRouter = Router();

taskRouter.get("/", asyncHandler(getTasks));
taskRouter.get("/:id", asyncHandler(getTaskById));
taskRouter.post("/", asyncHandler(createTask));
taskRouter.put("/:id", asyncHandler(updateTask));
taskRouter.delete("/:id", asyncHandler(deleteTask));

export default taskRouter;

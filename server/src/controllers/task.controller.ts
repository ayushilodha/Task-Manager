import { Request, Response } from "express";

import { Task } from "../models/task.model.js";

const validStatuses = ["Pending", "InProgress", "Completed"] as const;

type TaskStatus = (typeof validStatuses)[number];

const validateTaskPayload = (title?: string, description?: string, status?: string): string | null => {
  if (!title?.trim()) {
    return "Title is required.";
  }

  if (!description?.trim()) {
    return "Description is required.";
  }

  if (status && !validStatuses.includes(status as TaskStatus)) {
    return "Status must be Pending, InProgress, or Completed.";
  }

  return null;
};

export const getTasks = async (_req: Request, res: Response): Promise<void> => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.status(200).json(tasks);
};

export const getTaskById = async (req: Request, res: Response): Promise<void> => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404).json({ message: "Task not found." });
    return;
  }

  res.status(200).json(task);
};

export const createTask = async (req: Request, res: Response): Promise<void> => {
  const { title, description, status } = req.body as {
    title?: string;
    description?: string;
    status?: string;
  };

  const validationError = validateTaskPayload(title, description, status);

  if (validationError) {
    res.status(400).json({ message: validationError });
    return;
  }

  const safeTitle = title!.trim();
  const safeDescription = description!.trim();

  const task = await Task.create({
    title: safeTitle,
    description: safeDescription,
    status: status ?? "Pending"
  });

  res.status(201).json(task);
};

export const updateTask = async (req: Request, res: Response): Promise<void> => {
  const { title, description, status } = req.body as {
    title?: string;
    description?: string;
    status?: string;
  };

  const validationError = validateTaskPayload(title, description, status);

  if (validationError) {
    res.status(400).json({ message: validationError });
    return;
  }

  const safeTitle = title!.trim();
  const safeDescription = description!.trim();

  const updatedTask = await Task.findOneAndUpdate(
    { _id: req.params.id },
    {
      title: safeTitle,
      description: safeDescription,
      status: status ?? "Pending"
    },
    { new: true, runValidators: true }
  );

  if (!updatedTask) {
    res.status(404).json({ message: "Task not found." });
    return;
  }

  res.status(200).json(updatedTask);
};

export const deleteTask = async (req: Request, res: Response): Promise<void> => {
  const deletedTask = await Task.findByIdAndDelete(req.params.id);

  if (!deletedTask) {
    res.status(404).json({ message: "Task not found." });
    return;
  }

  res.status(200).json({ message: "Task deleted successfully." });
};

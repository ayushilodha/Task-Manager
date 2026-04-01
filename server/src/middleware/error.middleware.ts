import { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";

export const notFoundHandler = (_req: Request, res: Response): void => {
  res.status(404).json({ message: "Route not found." });
};

export const errorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (error instanceof mongoose.Error.CastError) {
    res.status(400).json({ message: "Invalid resource id." });
    return;
  }

  console.error(error);
  res.status(500).json({ message: "Internal server error." });
};

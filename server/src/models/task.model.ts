import { InferSchemaType, Schema, model } from "mongoose";

const taskSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      enum: ["Pending", "InProgress", "Completed"],
      default: "Pending"
    }
  },
  {
    timestamps: true
  }
);

export type TaskDocument = InferSchemaType<typeof taskSchema>;

export const Task = model("Task", taskSchema);

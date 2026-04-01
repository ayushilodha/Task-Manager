import { request } from "./api";
import { Task, TaskPayload } from "../types/task";

export const fetchTasks = async (): Promise<Task[]> => {
  return request<Task[]>("/tasks");
};

export const createTask = async (payload: TaskPayload): Promise<Task> => {
  return request<Task>("/tasks", {
    method: "POST",
    body: JSON.stringify(payload)
  });
};

export const updateTask = async (id: string, payload: TaskPayload): Promise<Task> => {
  return request<Task>(`/tasks/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload)
  });
};

export const deleteTask = async (id: string): Promise<void> => {
  await request<{ message: string }>(`/tasks/${id}`, {
    method: "DELETE"
  });
};

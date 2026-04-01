import { FormEvent, useEffect, useState } from "react";

import { Task, TaskPayload, TaskStatus } from "../types/task";

interface TaskFormProps {
  editingTask: Task | null;
  isSubmitting: boolean;
  onSubmit: (payload: TaskPayload) => Promise<void>;
  onCancelEdit: () => void;
}

const initialFormState: TaskPayload = {
  title: "",
  description: "",
  status: "Pending"
};

const statusOptions: TaskStatus[] = ["Pending", "InProgress", "Completed"];

export const TaskForm = ({
  editingTask,
  isSubmitting,
  onSubmit,
  onCancelEdit
}: TaskFormProps): JSX.Element => {
  const [formData, setFormData] = useState<TaskPayload>(initialFormState);

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title,
        description: editingTask.description,
        status: editingTask.status
      });
      return;
    }

    setFormData(initialFormState);
  }, [editingTask]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    await onSubmit(formData);

    if (!editingTask) {
      setFormData(initialFormState);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <div>
          <p className="eyebrow">{editingTask ? "Update task" : "Create task"}</p>
          <h2>{editingTask ? "Edit your task" : "Add a new task"}</h2>
        </div>
        {editingTask ? (
          <button className="secondary-button" type="button" onClick={onCancelEdit}>
            Cancel
          </button>
        ) : null}
      </div>

      <label>
        Title
        <input
          value={formData.title}
          onChange={(event) => setFormData((current) => ({ ...current, title: event.target.value }))}
          placeholder="Enter task title"
          required
        />
      </label>

      <label>
        Description
        <textarea
          rows={4}
          value={formData.description}
          onChange={(event) =>
            setFormData((current) => ({ ...current, description: event.target.value }))
          }
          placeholder="Describe the task"
          required
        />
      </label>

      <label>
        Status
        <select
          value={formData.status}
          onChange={(event) =>
            setFormData((current) => ({
              ...current,
              status: event.target.value as TaskStatus
            }))
          }
        >
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>

      <button className="primary-button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : editingTask ? "Update task" : "Create task"}
      </button>
    </form>
  );
};

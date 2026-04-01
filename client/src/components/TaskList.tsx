import { Task } from "../types/task";

const statusClassName: Record<string, string> = {
  Pending: "status-pending",
  pending: "status-pending",
  InProgress: "status-in-progress",
  "in-progress": "status-in-progress",
  Completed: "status-completed"
};

const statusLabel: Record<string, string> = {
  Pending: "Pending",
  pending: "Pending",
  InProgress: "InProgress",
  "in-progress": "InProgress",
  Completed: "Completed"
};

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => Promise<void>;
  deletingId: string | null;
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
}

export const TaskList = ({
  tasks,
  onEdit,
  onDelete,
  deletingId,
  viewMode,
  onViewModeChange
}: TaskListProps): JSX.Element => {
  if (!tasks.length) {
    return (
      <section className="task-list empty-state">
        <h2>No tasks yet</h2>
        <p>Create your first task to see the CRUD flow in action.</p>
      </section>
    );
  }

  return (
    <section className="task-list">
      <div className="section-heading">
        <p className="eyebrow">Task records</p>
        <div className="section-heading-row">
          <h2>Manage existing tasks</h2>
          <div className="view-toggle" aria-label="Choose task view" role="tablist">
            <button
              className={viewMode === "grid" ? "toggle-button active" : "toggle-button"}
              type="button"
              onClick={() => onViewModeChange("grid")}
              aria-pressed={viewMode === "grid"}
            >
              Grid
            </button>
            <button
              className={viewMode === "list" ? "toggle-button active" : "toggle-button"}
              type="button"
              onClick={() => onViewModeChange("list")}
              aria-pressed={viewMode === "list"}
            >
              List
            </button>
          </div>
        </div>
      </div>

      <div className={viewMode === "grid" ? "task-grid" : "task-list-layout"}>
        {tasks.map((task) => (
          <article className="task-card" key={task._id}>
            <div className="task-card-header">
              <h3>{task.title}</h3>
              <span className={`status-pill ${statusClassName[task.status] ?? "status-pending"}`}>
                {statusLabel[task.status] ?? task.status}
              </span>
            </div>

            <div className="task-card-main">
              <p>{task.description}</p>
            </div>

            <div className="task-card-actions">
              <button className="secondary-button" type="button" onClick={() => onEdit(task)}>
                Edit
              </button>
              <button
                className="danger-button"
                type="button"
                onClick={() => onDelete(task._id)}
                disabled={deletingId === task._id}
              >
                {deletingId === task._id ? "Deleting..." : "Delete"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

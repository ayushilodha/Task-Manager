import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";

import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { createTask, deleteTask, fetchTasks, updateTask } from "./services/taskService";
import { Task, TaskPayload } from "./types/task";

type ViewMode = "grid" | "list";

const VIEW_STORAGE_KEY = "task-manager-view";

const App = (): JSX.Element => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    const stored = localStorage.getItem(VIEW_STORAGE_KEY);
    return stored === "list" ? "list" : "grid";
  });
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const messageTimeoutRef = useRef<number | null>(null);

  const clearMessageTimeout = (): void => {
    if (messageTimeoutRef.current !== null) {
      window.clearTimeout(messageTimeoutRef.current);
      messageTimeoutRef.current = null;
    }
  };

  const showTimedMessage = (
    setter: Dispatch<SetStateAction<string>>,
    message: string
  ): void => {
    clearMessageTimeout();
    setter(message);
    messageTimeoutRef.current = window.setTimeout(() => {
      setter("");
      messageTimeoutRef.current = null;
    }, 3000);
  };

  const loadTasks = async (): Promise<void> => {
    try {
      setLoading(true);
      const data = await fetchTasks();
      setTasks(data);
      setErrorMessage("");
    } catch (error) {
      showTimedMessage(
        setErrorMessage,
        error instanceof Error ? error.message : "Unable to fetch tasks."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    return () => {
      clearMessageTimeout();
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(VIEW_STORAGE_KEY, viewMode);
  }, [viewMode]);

  useEffect(() => {
    void loadTasks();
  }, []);

  const handleSubmit = async (payload: TaskPayload): Promise<void> => {
    try {
      setIsSubmitting(true);

      if (editingTask) {
        await updateTask(editingTask._id, payload);
        showTimedMessage(setSuccessMessage, "Task updated successfully.");
      } else {
        await createTask(payload);
        showTimedMessage(setSuccessMessage, "Task created successfully.");
      }

      setErrorMessage("");
      setEditingTask(null);
      await loadTasks();
    } catch (error) {
      showTimedMessage(
        setErrorMessage,
        error instanceof Error ? error.message : "Unable to save task."
      );
      setSuccessMessage("");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string): Promise<void> => {
    try {
      setDeletingId(id);
      await deleteTask(id);
      showTimedMessage(setSuccessMessage, "Task deleted successfully.");
      setErrorMessage("");

      if (editingTask?._id === id) {
        setEditingTask(null);
      }

      await loadTasks();
    } catch (error) {
      showTimedMessage(
        setErrorMessage,
        error instanceof Error ? error.message : "Unable to delete task."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <h1>Task Manager</h1>
          <p className="hero-copy">
            A full-stack example using React, TypeScript, Node.js, Express, and MongoDB for
            create, read, update, and delete operations.
          </p>
        </div>
      </section>

      {errorMessage ? <div className="message error-message">{errorMessage}</div> : null}
      {successMessage ? <div className="message success-message">{successMessage}</div> : null}

      <section className="content-grid">
        <TaskForm
          editingTask={editingTask}
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
          onCancelEdit={() => setEditingTask(null)}
        />

        {loading ? (
          <section className="task-list loading-state">
            <h2>Loading tasks...</h2>
            <p>The app is connecting to the Express API.</p>
          </section>
        ) : (
          <TaskList
            tasks={tasks}
            onEdit={setEditingTask}
            onDelete={handleDelete}
            deletingId={deletingId}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />
        )}
      </section>
    </main>
  );
};

export default App;

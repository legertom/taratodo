import type { Priority, Todo } from "./types";

export const STORAGE_KEY = "taratodo.todos.v1";

export const priorityOrder: Record<Priority, number> = {
  High: 3,
  Medium: 2,
  Low: 1,
};

export const createDefaultTodos = (): Todo[] => [
  {
    id: "welcome-1",
    title: "Sketch today’s top 3 tasks",
    notes: "Keep it light. Aim for momentum.",
    completed: false,
    priority: "High",
    due: "",
    createdAt: new Date().toISOString(),
    order: 0,
  },
  {
    id: "welcome-2",
    title: "Add your first real todo",
    notes: "Tap the form on the left to add items.",
    completed: false,
    priority: "Medium",
    due: "",
    createdAt: new Date().toISOString(),
    order: 1,
  },
];

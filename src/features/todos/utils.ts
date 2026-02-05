import type { Todo } from "./types";

export const formatDate = (value: string) => {
  if (!value) return "No due date";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Invalid date";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

export const isOverdue = (todo: Todo) => {
  if (!todo.due || todo.completed) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(todo.due);
  return due.getTime() < today.getTime();
};

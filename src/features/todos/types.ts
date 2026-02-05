export type Priority = "Low" | "Medium" | "High";

export type Todo = {
  id: string;
  title: string;
  notes: string;
  completed: boolean;
  priority: Priority;
  due: string;
  createdAt: string;
  order: number;
};

export type Filter = "all" | "active" | "completed";

export type Sort = "manual" | "created" | "due" | "priority";

export type TodoStats = {
  total: number;
  completed: number;
  active: number;
};

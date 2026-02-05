"use client";

import { useEffect, useMemo, useState } from "react";

import { createDefaultTodos, priorityOrder, STORAGE_KEY } from "../constants";
import type { Filter, Sort, Todo, TodoStats } from "../types";

type TodoInput = {
  title: string;
  notes: string;
  due: string;
  priority: Todo["priority"];
};

const normalizeTodos = (todos: Todo[]) => {
  const normalized = todos
    .filter((todo) => todo && typeof todo.id === "string")
    .map((todo, index) => ({
      ...todo,
      order: typeof todo.order === "number" ? todo.order : index,
    }))
    .sort((a, b) => a.order - b.order)
    .map((todo, index) => ({ ...todo, order: index }));

  return normalized;
};

const loadTodos = () => {
  if (typeof window === "undefined") return [] as Todo[];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return createDefaultTodos();
  try {
    const parsed = JSON.parse(raw) as Todo[];
    if (!Array.isArray(parsed)) return createDefaultTodos();
    return normalizeTodos(parsed);
  } catch {
    return createDefaultTodos();
  }
};

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("manual");
  const [query, setQuery] = useState("");

  useEffect(() => {
    setTodos(loadTodos());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [hydrated, todos]);

  const stats: TodoStats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((todo) => todo.completed).length;
    const active = total - completed;
    return { total, completed, active };
  }, [todos]);

  const visibleTodos = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = todos.filter((todo) => {
      if (filter === "active" && todo.completed) return false;
      if (filter === "completed" && !todo.completed) return false;
      if (!normalized) return true;
      return (
        todo.title.toLowerCase().includes(normalized) ||
        todo.notes.toLowerCase().includes(normalized)
      );
    });

    const sorted = [...filtered].sort((a, b) => {
      if (sort === "manual") {
        return a.order - b.order;
      }
      if (sort === "priority") {
        const diff = priorityOrder[b.priority] - priorityOrder[a.priority];
        if (diff !== 0) return diff;
        return a.order - b.order;
      }
      if (sort === "due") {
        const aDue = a.due ? new Date(a.due).getTime() : Number.POSITIVE_INFINITY;
        const bDue = b.due ? new Date(b.due).getTime() : Number.POSITIVE_INFINITY;
        if (aDue === bDue) return a.order - b.order;
        return aDue - bDue;
      }
      const createdDiff = b.createdAt.localeCompare(a.createdAt);
      if (createdDiff !== 0) return createdDiff;
      return a.order - b.order;
    });

    return sorted;
  }, [todos, filter, query, sort]);

  const addTodo = (input: TodoInput) => {
    const trimmed = input.title.trim();
    if (!trimmed) return;

    setTodos((prev) => {
      const nextOrder =
        prev.length === 0
          ? 0
          : Math.min(...prev.map((todo) => todo.order)) - 1;
      const nextTodo: Todo = {
        id: crypto.randomUUID(),
        title: trimmed,
        notes: input.notes.trim(),
        completed: false,
        priority: input.priority,
        due: input.due,
        createdAt: new Date().toISOString(),
        order: nextOrder,
      };
      return [nextTodo, ...prev];
    });
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const removeTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const updateTodo = (id: string, updates: Partial<Todo>) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, ...updates } : todo))
    );
  };

  const reorderTodos = (sourceId: string, targetId: string) => {
    if (sourceId === targetId) return;
    setTodos((prev) => {
      const ordered = [...prev].sort((a, b) => a.order - b.order);
      const fromIndex = ordered.findIndex((todo) => todo.id === sourceId);
      const toIndex = ordered.findIndex((todo) => todo.id === targetId);
      if (fromIndex < 0 || toIndex < 0) return prev;
      const [moved] = ordered.splice(fromIndex, 1);
      ordered.splice(toIndex, 0, moved);
      return ordered.map((todo, index) => ({ ...todo, order: index }));
    });
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const resetTodos = () => {
    setTodos([]);
  };

  const canDrag =
    sort === "manual" && filter === "all" && query.trim().length === 0;

  return {
    todos,
    visibleTodos,
    stats,
    filter,
    sort,
    query,
    setFilter,
    setSort,
    setQuery,
    addTodo,
    toggleTodo,
    removeTodo,
    updateTodo,
    reorderTodos,
    clearCompleted,
    resetTodos,
    canDrag,
  };
};

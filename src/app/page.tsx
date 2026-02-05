"use client";

import { useEffect, useMemo, useState } from "react";

type Priority = "Low" | "Medium" | "High";

type Todo = {
  id: string;
  title: string;
  notes: string;
  completed: boolean;
  priority: Priority;
  due: string;
  createdAt: string;
  order: number;
};

type Filter = "all" | "active" | "completed";

type Sort = "manual" | "created" | "due" | "priority";

type Theme = "light" | "dark";

const STORAGE_KEY = "taratodo.todos.v1";
const THEME_KEY = "taratodo.theme.v1";

const priorityOrder: Record<Priority, number> = {
  High: 3,
  Medium: 2,
  Low: 1,
};

const defaultTodos: Todo[] = [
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

const formatDate = (value: string) => {
  if (!value) return "No due date";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Invalid date";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

const isOverdue = (todo: Todo) => {
  if (!todo.due || todo.completed) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(todo.due);
  return due.getTime() < today.getTime();
};

const loadTodos = () => {
  if (typeof window === "undefined") return [] as Todo[];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaultTodos;
  try {
    const parsed = JSON.parse(raw) as Todo[];
    if (!Array.isArray(parsed)) return defaultTodos;
    const normalized = parsed
      .filter((todo) => todo && typeof todo.id === "string")
      .map((todo, index) => ({
        ...todo,
        order: typeof todo.order === "number" ? todo.order : index,
      }))
      .sort((a, b) => a.order - b.order)
      .map((todo, index) => ({ ...todo, order: index }));
    return normalized;
  } catch {
    return defaultTodos;
  }
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("manual");
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState<Theme>("dark");

  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [due, setDue] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [editDue, setEditDue] = useState("");
  const [editPriority, setEditPriority] = useState<Priority>("Medium");
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  const canDrag =
    sort === "manual" && filter === "all" && query.trim().length === 0;

  useEffect(() => {
    const stored = window.localStorage.getItem(THEME_KEY) as Theme | null;
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const initialTheme = stored ?? (prefersDark ? "dark" : "light");
    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
  }, []);

  useEffect(() => {
    if (!theme) return;
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    setTodos(loadTodos());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [hydrated, todos]);

  const stats = useMemo(() => {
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

  const handleAdd = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    setTodos((prev) => {
      const nextOrder =
        prev.length === 0
          ? 0
          : Math.min(...prev.map((todo) => todo.order)) - 1;
      const nextTodo: Todo = {
        id: crypto.randomUUID(),
        title: trimmed,
        notes: notes.trim(),
        completed: false,
        priority,
        due,
        createdAt: new Date().toISOString(),
        order: nextOrder,
      };
      return [nextTodo, ...prev];
    });
    setTitle("");
    setNotes("");
    setDue("");
    setPriority("Medium");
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

  const startEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditTitle(todo.title);
    setEditNotes(todo.notes);
    setEditDue(todo.due);
    setEditPriority(todo.priority);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
    setEditNotes("");
    setEditDue("");
    setEditPriority("Medium");
  };

  const saveEdit = (id: string) => {
    const trimmed = editTitle.trim();
    if (!trimmed) return;
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              title: trimmed,
              notes: editNotes.trim(),
              due: editDue,
              priority: editPriority,
            }
          : todo
      )
    );
    cancelEdit();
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

  const handleDragStart = (
    event: React.DragEvent<HTMLButtonElement>,
    id: string
  ) => {
    if (!canDrag) return;
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", id);
    setDraggedId(id);
  };

  const handleDragOver = (
    event: React.DragEvent<HTMLDivElement>,
    id: string
  ) => {
    if (!canDrag) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (dragOverId !== id) {
      setDragOverId(id);
    }
  };

  const handleDrop = (
    event: React.DragEvent<HTMLDivElement>,
    id: string
  ) => {
    if (!canDrag) return;
    event.preventDefault();
    const sourceId = draggedId ?? event.dataTransfer.getData("text/plain");
    if (!sourceId || sourceId === id) {
      setDragOverId(null);
      return;
    }
    reorderTodos(sourceId, id);
    setDraggedId(null);
    setDragOverId(null);
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDragOverId(null);
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  return (
    <div className="min-h-screen px-6 py-12 text-foreground md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="glow-ring grid h-12 w-12 place-items-center rounded-2xl bg-[var(--accent)] text-xl font-semibold text-[var(--accent-foreground)]">
                TT
              </span>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">
                  Local-first planner
                </p>
                <h1 className="text-4xl font-semibold md:text-5xl">TaraTodo</h1>
              </div>
            </div>
            <p className="max-w-2xl text-lg text-[var(--muted)]">
              A focused, offline-first todo board built for momentum. Everything
              lives in your browser, so you can iterate fast and keep it simple.
            </p>
            <div className="flex flex-wrap gap-3 text-sm">
              {["LocalStorage", "No auth", "Next.js App Router", "Tailwind CSS"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-[var(--border)] bg-[var(--chip)] px-4 py-1.5"
                  >
                    {chip}
                  </span>
                )
              )}
            </div>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <button
              onClick={() =>
                setTheme(theme === "dark" ? "light" : "dark")
              }
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? "Switch to Light" : "Switch to Dark"}
            </button>
            <div className="floaty grid gap-4 sm:grid-cols-3">
              <div className="glass rounded-2xl px-5 py-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                  Total
                </p>
                <p className="text-2xl font-semibold">{stats.total}</p>
              </div>
              <div className="glass rounded-2xl px-5 py-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                  Active
                </p>
                <p className="text-2xl font-semibold">{stats.active}</p>
              </div>
              <div className="glass rounded-2xl px-5 py-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                  Done
                </p>
                <p className="text-2xl font-semibold">{stats.completed}</p>
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="glass rounded-3xl p-6 md:p-8">
            <h2 className="text-2xl font-semibold">Add a todo</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Capture the next small step. You can always expand it later.
            </p>
            <form onSubmit={handleAdd} className="mt-6 flex flex-col gap-4">
              <label className="flex flex-col gap-2 text-sm">
                Title
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Ship the landing page"
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-base text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                Notes
                <textarea
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Add a quick outline, resources, or links"
                  className="min-h-[96px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-base text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm">
                  Due date
                  <input
                    type="date"
                    value={due}
                    onChange={(event) => setDue(event.target.value)}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-base text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm">
                  Priority
                  <select
                    value={priority}
                    onChange={(event) =>
                      setPriority(event.target.value as Priority)
                    }
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-base text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </label>
              </div>
              <button
                type="submit"
                className="mt-2 rounded-2xl bg-[var(--accent)] px-5 py-3 text-base font-semibold text-[var(--accent-foreground)] transition hover:translate-y-[-1px] hover:shadow-[0_12px_30px_var(--accent-soft)] focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
              >
                Add todo
              </button>
            </form>
          </div>

          <div className="glass rounded-3xl p-6 md:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Your list</h2>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  Filter, search, and iterate until you ship.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-sm">
                {["all", "active", "completed"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setFilter(item as Filter)}
                    className={`rounded-full px-4 py-1.5 transition ${
                      filter === item
                        ? "bg-[var(--foreground)] text-[var(--background)]"
                        : "border border-[var(--border)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_180px]">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search todos"
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
              />
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as Sort)}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
              >
                <option value="manual">Manual</option>
                <option value="created">Newest</option>
                <option value="due">Due date</option>
                <option value="priority">Priority</option>
              </select>
            </div>
            <p className="mt-3 text-xs text-[var(--muted)]">
              {canDrag
                ? "Drag the grip to reorder your list."
                : "Tip: switch to Manual sort, set filter to All, and clear search to reorder."}
            </p>

            <div className="mt-6 flex flex-col gap-4">
              {visibleTodos.length === 0 && (
                <div className="rounded-2xl border border-dashed border-[var(--border)] px-6 py-8 text-center text-sm text-[var(--muted)]">
                  No todos match this view. Add one to get started.
                </div>
              )}
              {visibleTodos.map((todo) => {
                const overdue = isOverdue(todo);
                const isEditing = editingId === todo.id;
                return (
                  <div
                    key={todo.id}
                    onDragOver={(event) => handleDragOver(event, todo.id)}
                    onDrop={(event) => handleDrop(event, todo.id)}
                    className={`rounded-2xl border px-5 py-4 transition ${
                      todo.completed
                        ? "border-[var(--border)] bg-[var(--card)]"
                        : "border-[var(--border)] bg-[var(--surface)]"
                    } ${dragOverId === todo.id ? "border-[var(--accent)]" : ""} ${
                      draggedId === todo.id ? "opacity-70" : ""
                    }`}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          draggable={canDrag}
                          onDragStart={(event) =>
                            handleDragStart(event, todo.id)
                          }
                          onDragEnd={handleDragEnd}
                          className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold transition ${
                            canDrag
                              ? "border-[var(--border-strong)] text-[var(--muted)] hover:border-[var(--foreground)] cursor-grab active:cursor-grabbing"
                              : "border-[var(--border)] text-[var(--muted)] opacity-50 cursor-not-allowed"
                          }`}
                          aria-label="Drag to reorder"
                          title={
                            canDrag
                              ? "Drag to reorder"
                              : "Switch to Manual sort to reorder"
                          }
                        >
                          ::
                        </button>
                        <button
                          onClick={() => toggleTodo(todo.id)}
                          className={`mt-1 flex h-6 w-6 items-center justify-center rounded-full border ${
                            todo.completed
                              ? "border-transparent bg-[var(--accent)] text-[var(--accent-foreground)]"
                              : "border-[var(--border-strong)] text-transparent"
                          }`}
                          aria-label="Toggle todo"
                        >
                          ✓
                        </button>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p
                              className={`text-base font-semibold ${
                                todo.completed
                                  ? "text-[var(--muted)] line-through"
                                  : "text-[var(--foreground)]"
                              }`}
                            >
                              {todo.title}
                            </p>
                            {overdue && (
                              <span className="rounded-full bg-[var(--danger-soft)] px-2 py-0.5 text-xs text-[var(--danger)]">
                                Overdue
                              </span>
                            )}
                          </div>
                          {todo.notes && (
                            <p className="mt-1 text-sm text-[var(--muted)]">
                              {todo.notes}
                            </p>
                          )}
                          <div className="mt-3 flex flex-wrap gap-2 text-xs text-[var(--muted)]">
                            <span className="rounded-full border border-[var(--border)] px-2 py-1">
                              {todo.priority} priority
                            </span>
                            <span className="rounded-full border border-[var(--border)] px-2 py-1">
                              {formatDate(todo.due)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 text-xs">
                        <button
                          onClick={() => startEdit(todo)}
                          className="rounded-full border border-[var(--border)] px-3 py-1 text-[var(--muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => removeTodo(todo.id)}
                          className="rounded-full border border-[var(--border)] px-3 py-1 text-[var(--muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
                        >
                          Delete
                        </button>
                      </div>
                    </div>

                    {isEditing && (
                      <div className="mt-4 grid gap-3 rounded-2xl bg-[var(--card)] p-4">
                        <input
                          value={editTitle}
                          onChange={(event) => setEditTitle(event.target.value)}
                          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                        />
                        <textarea
                          value={editNotes}
                          onChange={(event) => setEditNotes(event.target.value)}
                          className="min-h-[80px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                        />
                        <div className="grid gap-3 sm:grid-cols-2">
                          <input
                            type="date"
                            value={editDue}
                            onChange={(event) => setEditDue(event.target.value)}
                            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                          />
                          <select
                            value={editPriority}
                            onChange={(event) =>
                              setEditPriority(event.target.value as Priority)
                            }
                            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                          >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                          </select>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => saveEdit(todo.id)}
                            className="rounded-full bg-[var(--foreground)] px-4 py-1.5 text-xs font-semibold text-[var(--background)]"
                          >
                            Save
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="rounded-full border border-[var(--border)] px-4 py-1.5 text-xs text-[var(--muted)]"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--muted)]">
              <p>
                {stats.active} active, {stats.completed} completed
              </p>
              <div className="flex gap-2">
                <button
                  onClick={clearCompleted}
                  className="rounded-full border border-[var(--border)] px-3 py-1 text-[var(--muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
                >
                  Clear completed
                </button>
                <button
                  onClick={() => setTodos([])}
                  className="rounded-full border border-[var(--border)] px-3 py-1 text-[var(--muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
                >
                  Reset list
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

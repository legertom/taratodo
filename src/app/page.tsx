"use client";

import { TodoControls } from "@/features/todos/components/TodoControls";
import { TodoFooter } from "@/features/todos/components/TodoFooter";
import { TodoForm } from "@/features/todos/components/TodoForm";
import { TodoHeader } from "@/features/todos/components/TodoHeader";
import { TodoList } from "@/features/todos/components/TodoList";
import { useTodos } from "@/features/todos/hooks/useTodos";
import { useTheme } from "@/features/theme/useTheme";

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const {
    stats,
    visibleTodos,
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
  } = useTodos();

  return (
    <div className="min-h-screen px-6 py-12 text-foreground md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <TodoHeader stats={stats} theme={theme} onToggleTheme={toggleTheme} />

        <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <TodoForm onAdd={addTodo} />

          <div className="glass rounded-3xl p-6 md:p-8">
            <TodoControls
              filter={filter}
              sort={sort}
              query={query}
              canDrag={canDrag}
              onFilterChange={setFilter}
              onSortChange={setSort}
              onQueryChange={setQuery}
            />

            <TodoList
              todos={visibleTodos}
              canDrag={canDrag}
              onToggle={toggleTodo}
              onRemove={removeTodo}
              onUpdate={updateTodo}
              onReorder={reorderTodos}
            />

            <TodoFooter
              stats={stats}
              onClearCompleted={clearCompleted}
              onReset={resetTodos}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

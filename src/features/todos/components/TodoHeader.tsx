import type { Theme } from "@/features/theme/types";
import type { TodoStats } from "../types";
import { ThemeToggle } from "./ThemeToggle";
import { TodoBrand } from "./TodoBrand";
import { TodoChips } from "./TodoChips";
import { TodoStats as Stats } from "./TodoStats";

type TodoHeaderProps = {
  stats: TodoStats;
  theme: Theme;
  onToggleTheme: () => void;
};

export const TodoHeader = ({ stats, theme, onToggleTheme }: TodoHeaderProps) => {
  return (
    <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-4">
        <TodoBrand />
        <p className="max-w-2xl text-lg text-[var(--muted)]">
          A focused, offline-first todo board built for momentum. Everything
          lives in your browser, so you can iterate fast and keep it simple.
        </p>
        <TodoChips />
      </div>
      <div className="flex flex-col items-start gap-4 md:items-end">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        <Stats stats={stats} />
      </div>
    </header>
  );
};

import type { TodoStats } from "../types";
import { TodoFooterActions } from "./TodoFooterActions";
import { TodoFooterSummary } from "./TodoFooterSummary";

type TodoFooterProps = {
  stats: TodoStats;
  onClearCompleted: () => void;
  onReset: () => void;
};

export const TodoFooter = ({
  stats,
  onClearCompleted,
  onReset,
}: TodoFooterProps) => {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--muted)]">
      <TodoFooterSummary stats={stats} />
      <TodoFooterActions
        onClearCompleted={onClearCompleted}
        onReset={onReset}
      />
    </div>
  );
};

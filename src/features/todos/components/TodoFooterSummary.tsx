import type { TodoStats } from "../types";

type TodoFooterSummaryProps = {
  stats: TodoStats;
};

export const TodoFooterSummary = ({ stats }: TodoFooterSummaryProps) => {
  return (
    <p>
      {stats.active} active, {stats.completed} completed
    </p>
  );
};

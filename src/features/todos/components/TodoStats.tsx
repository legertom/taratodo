import type { TodoStats as TodoStatsType } from "../types";
import { StatsCard } from "./StatsCard";

type TodoStatsProps = {
  stats: TodoStatsType;
};

export const TodoStats = ({ stats }: TodoStatsProps) => {
  return (
    <div className="floaty grid gap-4 sm:grid-cols-3">
      <StatsCard label="Total" value={stats.total} />
      <StatsCard label="Active" value={stats.active} />
      <StatsCard label="Done" value={stats.completed} />
    </div>
  );
};

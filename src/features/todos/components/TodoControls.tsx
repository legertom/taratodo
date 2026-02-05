import type { Filter, Sort } from "../types";
import { TodoFilterTabs } from "./TodoFilterTabs";
import { TodoSearch } from "./TodoSearch";
import { TodoSortSelect } from "./TodoSortSelect";

type TodoControlsProps = {
  filter: Filter;
  sort: Sort;
  query: string;
  canDrag: boolean;
  onFilterChange: (next: Filter) => void;
  onSortChange: (next: Sort) => void;
  onQueryChange: (value: string) => void;
};

export const TodoControls = ({
  filter,
  sort,
  query,
  canDrag,
  onFilterChange,
  onSortChange,
  onQueryChange,
}: TodoControlsProps) => {
  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Your list</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Filter, search, and iterate until you ship.
          </p>
        </div>
        <TodoFilterTabs filter={filter} onChange={onFilterChange} />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_180px]">
        <TodoSearch value={query} onChange={onQueryChange} />
        <TodoSortSelect value={sort} onChange={onSortChange} />
      </div>
      <p className="mt-3 text-xs text-[var(--muted)]">
        {canDrag
          ? "Drag the grip to reorder your list."
          : "Tip: switch to Manual sort, set filter to All, and clear search to reorder."}
      </p>
    </div>
  );
};

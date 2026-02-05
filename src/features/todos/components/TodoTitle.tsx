import type { Todo } from "../types";

type TodoTitleProps = {
  title: Todo["title"];
  completed: Todo["completed"];
  overdue: boolean;
};

export const TodoTitle = ({ title, completed, overdue }: TodoTitleProps) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <p
        className={`text-base font-semibold ${
          completed ? "text-[var(--muted)] line-through" : "text-[var(--foreground)]"
        }`}
      >
        {title}
      </p>
      {overdue && (
        <span className="rounded-full bg-[var(--danger-soft)] px-2 py-0.5 text-xs text-[var(--danger)]">
          Overdue
        </span>
      )}
    </div>
  );
};

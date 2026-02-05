import type { Todo } from "../types";
import { formatDate } from "../utils";

type TodoTagsProps = {
  priority: Todo["priority"];
  due: Todo["due"];
};

export const TodoTags = ({ priority, due }: TodoTagsProps) => {
  return (
    <div className="mt-3 flex flex-wrap gap-2 text-xs text-[var(--muted)]">
      <span className="todo-tag">{priority} priority</span>
      <span className="todo-tag">{formatDate(due)}</span>
    </div>
  );
};

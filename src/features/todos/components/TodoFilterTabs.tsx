import type { Filter } from "../types";

type TodoFilterTabsProps = {
  filter: Filter;
  onChange: (next: Filter) => void;
};

export const TodoFilterTabs = ({ filter, onChange }: TodoFilterTabsProps) => {
  const options: Filter[] = ["all", "active", "completed"];

  return (
    <div className="flex flex-wrap gap-2 text-sm">
      {options.map((item) => (
        <button
          key={item}
          onClick={() => onChange(item)}
          className={`pill ${filter === item ? "pill-active" : ""}`}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

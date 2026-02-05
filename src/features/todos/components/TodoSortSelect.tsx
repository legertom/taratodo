import type { ChangeEvent } from "react";

import type { Sort } from "../types";

type TodoSortSelectProps = {
  value: Sort;
  onChange: (value: Sort) => void;
};

export const TodoSortSelect = ({ value, onChange }: TodoSortSelectProps) => {
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange(event.target.value as Sort);
  };

  return (
    <select value={value} onChange={handleChange} className="input-field-sm">
      <option value="manual">Manual</option>
      <option value="created">Newest</option>
      <option value="due">Due date</option>
      <option value="priority">Priority</option>
    </select>
  );
};

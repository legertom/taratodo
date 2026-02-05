import type { ChangeEvent } from "react";

import type { Priority } from "../types";

type TodoFormPrioritySelectProps = {
  value: Priority;
  onChange: (value: Priority) => void;
};

export const TodoFormPrioritySelect = ({
  value,
  onChange,
}: TodoFormPrioritySelectProps) => {
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange(event.target.value as Priority);
  };

  return (
    <label className="flex flex-col gap-2 text-sm">
      Priority
      <select value={value} onChange={handleChange} className="input-field">
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
    </label>
  );
};

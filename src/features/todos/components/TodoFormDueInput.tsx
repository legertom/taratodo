import type { ChangeEvent } from "react";

type TodoFormDueInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export const TodoFormDueInput = ({
  value,
  onChange,
}: TodoFormDueInputProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <label className="flex flex-col gap-2 text-sm">
      Due date
      <input
        type="date"
        value={value}
        onChange={handleChange}
        className="input-field"
      />
    </label>
  );
};

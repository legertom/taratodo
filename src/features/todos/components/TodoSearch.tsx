import type { ChangeEvent } from "react";

type TodoSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export const TodoSearch = ({ value, onChange }: TodoSearchProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <input
      value={value}
      onChange={handleChange}
      placeholder="Search todos"
      className="input-field-sm"
    />
  );
};

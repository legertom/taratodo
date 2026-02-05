import type { ChangeEvent } from "react";

type TodoFormTitleInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export const TodoFormTitleInput = ({
  value,
  onChange,
}: TodoFormTitleInputProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <label className="flex flex-col gap-2 text-sm">
      Title
      <input
        value={value}
        onChange={handleChange}
        placeholder="Ship the landing page"
        className="input-field"
      />
    </label>
  );
};

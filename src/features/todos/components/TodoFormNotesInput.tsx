import type { ChangeEvent } from "react";

type TodoFormNotesInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export const TodoFormNotesInput = ({
  value,
  onChange,
}: TodoFormNotesInputProps) => {
  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    onChange(event.target.value);
  };

  return (
    <label className="flex flex-col gap-2 text-sm">
      Notes
      <textarea
        value={value}
        onChange={handleChange}
        placeholder="Add a quick outline, resources, or links"
        className="input-field min-h-[96px]"
      />
    </label>
  );
};

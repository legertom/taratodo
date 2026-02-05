import { TodoChip } from "./TodoChip";

const chips = ["LocalStorage", "No auth", "Next.js App Router", "Tailwind CSS"];

export const TodoChips = () => {
  return (
    <div className="flex flex-wrap gap-3 text-sm">
      {chips.map((chip) => (
        <TodoChip key={chip} label={chip} />
      ))}
    </div>
  );
};

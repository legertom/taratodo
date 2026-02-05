type TodoToggleButtonProps = {
  completed: boolean;
  onToggle: () => void;
};

export const TodoToggleButton = ({
  completed,
  onToggle,
}: TodoToggleButtonProps) => {
  return (
    <button
      onClick={onToggle}
      className={`mt-1 flex h-6 w-6 items-center justify-center rounded-full border ${
        completed
          ? "border-transparent bg-[var(--accent)] text-[var(--accent-foreground)]"
          : "border-[var(--border-strong)] text-transparent"
      }`}
      aria-label="Toggle todo"
    >
      ✓
    </button>
  );
};

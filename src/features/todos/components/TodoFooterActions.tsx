type TodoFooterActionsProps = {
  onClearCompleted: () => void;
  onReset: () => void;
};

export const TodoFooterActions = ({
  onClearCompleted,
  onReset,
}: TodoFooterActionsProps) => {
  return (
    <div className="flex gap-2">
      <button onClick={onClearCompleted} className="button-outline">
        Clear completed
      </button>
      <button onClick={onReset} className="button-outline">
        Reset list
      </button>
    </div>
  );
};

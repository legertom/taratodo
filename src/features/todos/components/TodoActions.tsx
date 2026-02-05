type TodoActionsProps = {
  onEdit: () => void;
  onDelete: () => void;
};

export const TodoActions = ({ onEdit, onDelete }: TodoActionsProps) => {
  return (
    <div className="flex gap-2 text-xs">
      <button onClick={onEdit} className="button-outline">
        Edit
      </button>
      <button onClick={onDelete} className="button-outline">
        Delete
      </button>
    </div>
  );
};

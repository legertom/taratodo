import type { Priority } from "../types";

type TodoEditPanelProps = {
  title: string;
  notes: string;
  due: string;
  priority: Priority;
  onTitleChange: (value: string) => void;
  onNotesChange: (value: string) => void;
  onDueChange: (value: string) => void;
  onPriorityChange: (value: Priority) => void;
  onSave: () => void;
  onCancel: () => void;
};

export const TodoEditPanel = ({
  title,
  notes,
  due,
  priority,
  onTitleChange,
  onNotesChange,
  onDueChange,
  onPriorityChange,
  onSave,
  onCancel,
}: TodoEditPanelProps) => {
  return (
    <div className="edit-panel">
      <input
        value={title}
        onChange={(event) => onTitleChange(event.target.value)}
        className="input-field-sm"
      />
      <textarea
        value={notes}
        onChange={(event) => onNotesChange(event.target.value)}
        className="input-field-sm min-h-[80px]"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <input
          type="date"
          value={due}
          onChange={(event) => onDueChange(event.target.value)}
          className="input-field-sm"
        />
        <select
          value={priority}
          onChange={(event) =>
            onPriorityChange(event.target.value as Priority)
          }
          className="input-field-sm"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>
      <div className="flex flex-wrap gap-2">
        <button onClick={onSave} className="button-primary button-primary--sm">
          Save
        </button>
        <button onClick={onCancel} className="button-outline">
          Cancel
        </button>
      </div>
    </div>
  );
};

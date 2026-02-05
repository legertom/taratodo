import type { DragEvent } from "react";

type TodoDragHandleProps = {
  canDrag: boolean;
  onDragStart: (event: DragEvent<HTMLButtonElement>) => void;
  onDragEnd: () => void;
};

export const TodoDragHandle = ({
  canDrag,
  onDragStart,
  onDragEnd,
}: TodoDragHandleProps) => {
  return (
    <button
      type="button"
      draggable={canDrag}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      className={`drag-handle ${
        canDrag ? "cursor-grab active:cursor-grabbing" : "drag-handle--disabled"
      }`}
      aria-label="Drag to reorder"
      title={canDrag ? "Drag to reorder" : "Switch to Manual sort to reorder"}
    >
      ::
    </button>
  );
};

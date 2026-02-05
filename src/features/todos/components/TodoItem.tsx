"use client";

import type { DragEvent } from "react";

import type { Priority, Todo } from "../types";
import { isOverdue } from "../utils";
import { TodoActions } from "./TodoActions";
import { TodoDragHandle } from "./TodoDragHandle";
import { TodoEditPanel } from "./TodoEditPanel";
import { TodoNotes } from "./TodoNotes";
import { TodoTags } from "./TodoTags";
import { TodoTitle } from "./TodoTitle";
import { TodoToggleButton } from "./TodoToggleButton";

type TodoItemProps = {
  todo: Todo;
  isEditing: boolean;
  editTitle: string;
  editNotes: string;
  editDue: string;
  editPriority: Priority;
  canDrag: boolean;
  dragged: boolean;
  dragOver: boolean;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onEditStart: (todo: Todo) => void;
  onEditCancel: () => void;
  onEditSave: (id: string) => void;
  onEditTitleChange: (value: string) => void;
  onEditNotesChange: (value: string) => void;
  onEditDueChange: (value: string) => void;
  onEditPriorityChange: (value: Priority) => void;
  onDragStart: (event: DragEvent<HTMLButtonElement>, id: string) => void;
  onDragOver: (event: DragEvent<HTMLDivElement>, id: string) => void;
  onDrop: (event: DragEvent<HTMLDivElement>, id: string) => void;
  onDragEnd: () => void;
};

export const TodoItem = ({
  todo,
  isEditing,
  editTitle,
  editNotes,
  editDue,
  editPriority,
  canDrag,
  dragged,
  dragOver,
  onToggle,
  onRemove,
  onEditStart,
  onEditCancel,
  onEditSave,
  onEditTitleChange,
  onEditNotesChange,
  onEditDueChange,
  onEditPriorityChange,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
}: TodoItemProps) => {
  const overdue = isOverdue(todo);
  const cardClasses = [
    "todo-card",
    todo.completed ? "todo-card--completed" : "",
    dragOver ? "todo-card--dragover" : "",
    dragged ? "todo-card--dragging" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      onDragOver={(event) => onDragOver(event, todo.id)}
      onDrop={(event) => onDrop(event, todo.id)}
      className={cardClasses}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <TodoDragHandle
            canDrag={canDrag}
            onDragStart={(event) => onDragStart(event, todo.id)}
            onDragEnd={onDragEnd}
          />
          <TodoToggleButton
            completed={todo.completed}
            onToggle={() => onToggle(todo.id)}
          />
          <div>
            <TodoTitle
              title={todo.title}
              completed={todo.completed}
              overdue={overdue}
            />
            <TodoNotes notes={todo.notes} />
            <TodoTags priority={todo.priority} due={todo.due} />
          </div>
        </div>
        <TodoActions
          onEdit={() => onEditStart(todo)}
          onDelete={() => onRemove(todo.id)}
        />
      </div>

      {isEditing && (
        <TodoEditPanel
          title={editTitle}
          notes={editNotes}
          due={editDue}
          priority={editPriority}
          onTitleChange={onEditTitleChange}
          onNotesChange={onEditNotesChange}
          onDueChange={onEditDueChange}
          onPriorityChange={onEditPriorityChange}
          onSave={() => onEditSave(todo.id)}
          onCancel={onEditCancel}
        />
      )}
    </div>
  );
};

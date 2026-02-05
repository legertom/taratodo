"use client";

import { useState, type DragEvent } from "react";

import type { Priority, Todo } from "../types";
import { TodoEmptyState } from "./TodoEmptyState";
import { TodoItem } from "./TodoItem";

type TodoListProps = {
  todos: Todo[];
  canDrag: boolean;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Todo>) => void;
  onReorder: (sourceId: string, targetId: string) => void;
};

export const TodoList = ({
  todos,
  canDrag,
  onToggle,
  onRemove,
  onUpdate,
  onReorder,
}: TodoListProps) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [editDue, setEditDue] = useState("");
  const [editPriority, setEditPriority] = useState<Priority>("Medium");
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  const startEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditTitle(todo.title);
    setEditNotes(todo.notes);
    setEditDue(todo.due);
    setEditPriority(todo.priority);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
    setEditNotes("");
    setEditDue("");
    setEditPriority("Medium");
  };

  const saveEdit = (id: string) => {
    const trimmed = editTitle.trim();
    if (!trimmed) return;
    onUpdate(id, {
      title: trimmed,
      notes: editNotes.trim(),
      due: editDue,
      priority: editPriority,
    });
    cancelEdit();
  };

  const handleDragStart = (
    event: DragEvent<HTMLButtonElement>,
    id: string
  ) => {
    if (!canDrag) return;
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", id);
    setDraggedId(id);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>, id: string) => {
    if (!canDrag) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (dragOverId !== id) {
      setDragOverId(id);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>, id: string) => {
    if (!canDrag) return;
    event.preventDefault();
    const sourceId = draggedId ?? event.dataTransfer.getData("text/plain");
    if (!sourceId || sourceId === id) {
      setDragOverId(null);
      return;
    }
    onReorder(sourceId, id);
    setDraggedId(null);
    setDragOverId(null);
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDragOverId(null);
  };

  if (todos.length === 0) {
    return <TodoEmptyState />;
  }

  return (
    <div className="mt-6 flex flex-col gap-4">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          isEditing={editingId === todo.id}
          editTitle={editTitle}
          editNotes={editNotes}
          editDue={editDue}
          editPriority={editPriority}
          canDrag={canDrag}
          dragged={draggedId === todo.id}
          dragOver={dragOverId === todo.id}
          onToggle={onToggle}
          onRemove={onRemove}
          onEditStart={startEdit}
          onEditCancel={cancelEdit}
          onEditSave={saveEdit}
          onEditTitleChange={setEditTitle}
          onEditNotesChange={setEditNotes}
          onEditDueChange={setEditDue}
          onEditPriorityChange={setEditPriority}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onDragEnd={handleDragEnd}
        />
      ))}
    </div>
  );
};

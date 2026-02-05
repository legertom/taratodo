"use client";

import { useState, type FormEvent } from "react";

import type { Priority } from "../types";
import { TodoFormDueInput } from "./TodoFormDueInput";
import { TodoFormHeader } from "./TodoFormHeader";
import { TodoFormNotesInput } from "./TodoFormNotesInput";
import { TodoFormPrioritySelect } from "./TodoFormPrioritySelect";
import { TodoFormSubmit } from "./TodoFormSubmit";
import { TodoFormTitleInput } from "./TodoFormTitleInput";

type TodoFormProps = {
  onAdd: (input: {
    title: string;
    notes: string;
    due: string;
    priority: Priority;
  }) => void;
};

export const TodoForm = ({ onAdd }: TodoFormProps) => {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [due, setDue] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    onAdd({ title: trimmed, notes, due, priority });
    setTitle("");
    setNotes("");
    setDue("");
    setPriority("Medium");
  };

  return (
    <div className="glass rounded-3xl p-6 md:p-8">
      <TodoFormHeader
        title="Add a todo"
        description="Capture the next small step. You can always expand it later."
      />
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <TodoFormTitleInput value={title} onChange={setTitle} />
        <TodoFormNotesInput value={notes} onChange={setNotes} />
        <div className="grid gap-4 sm:grid-cols-2">
          <TodoFormDueInput value={due} onChange={setDue} />
          <TodoFormPrioritySelect value={priority} onChange={setPriority} />
        </div>
        <TodoFormSubmit />
      </form>
    </div>
  );
};

type TodoNotesProps = {
  notes: string;
};

export const TodoNotes = ({ notes }: TodoNotesProps) => {
  if (!notes) return null;
  return <p className="mt-1 text-sm text-[var(--muted)]">{notes}</p>;
};

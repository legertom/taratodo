type TodoFormHeaderProps = {
  title: string;
  description: string;
};

export const TodoFormHeader = ({ title, description }: TodoFormHeaderProps) => {
  return (
    <div>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-2 text-sm text-[var(--muted)]">{description}</p>
    </div>
  );
};

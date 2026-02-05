type TodoChipProps = {
  label: string;
};

export const TodoChip = ({ label }: TodoChipProps) => {
  return <span className="chip">{label}</span>;
};

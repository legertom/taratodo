type TodoFormSubmitProps = {
  label?: string;
};

export const TodoFormSubmit = ({ label = "Add todo" }: TodoFormSubmitProps) => {
  return (
    <button type="submit" className="button-primary">
      {label}
    </button>
  );
};

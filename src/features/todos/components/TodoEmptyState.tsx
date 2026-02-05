type TodoEmptyStateProps = {
  message?: string;
};

export const TodoEmptyState = ({
  message = "No todos match this view. Add one to get started.",
}: TodoEmptyStateProps) => {
  return <div className="empty-state">{message}</div>;
};

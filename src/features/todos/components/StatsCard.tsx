type StatsCardProps = {
  label: string;
  value: number;
};

export const StatsCard = ({ label, value }: StatsCardProps) => {
  return (
    <div className="glass rounded-2xl px-5 py-4">
      <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
        {label}
      </p>
      <p className="text-2xl font-semibold">{value}</p>
    </div>
  );
};

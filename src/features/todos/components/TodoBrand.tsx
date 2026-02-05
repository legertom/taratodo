export const TodoBrand = () => {
  return (
    <div className="flex items-center gap-3">
      <span className="glow-ring grid h-12 w-12 place-items-center rounded-2xl bg-[var(--accent)] text-xl font-semibold text-[var(--accent-foreground)]">
        TT
      </span>
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">
          Local-first planner
        </p>
        <h1 className="text-4xl font-semibold md:text-5xl">TaraTodo</h1>
      </div>
    </div>
  );
};

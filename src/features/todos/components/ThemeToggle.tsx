import type { Theme } from "@/features/theme/types";

type ThemeToggleProps = {
  theme: Theme;
  onToggle: () => void;
};

export const ThemeToggle = ({ theme, onToggle }: ThemeToggleProps) => {
  return (
    <button
      onClick={onToggle}
      className="pill px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em]"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? "Switch to Light" : "Switch to Dark"}
    </button>
  );
};

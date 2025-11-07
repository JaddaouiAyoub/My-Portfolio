// src/components/DarkModeToggle.tsx
import { FiMoon, FiSun } from "react-icons/fi";

export function DarkModeToggle({ theme, toggle }: { theme: "light" | "dark"; toggle: () => void }) {
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 transition"
    >
      {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
    </button>
  );
}

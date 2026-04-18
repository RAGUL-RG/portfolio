import { FaMoon, FaSun } from "react-icons/fa6";
import { usePortfolioStore } from "../../hooks/usePortfolioStore";

export default function ThemeToggle() {
  const { theme, toggleTheme } = usePortfolioStore();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="glass-card inline-flex h-11 w-11 items-center justify-center rounded-full text-lg transition duration-300 hover:-translate-y-0.5"
      aria-label="Toggle color theme"
    >
      {theme === "dark" ? <FaSun /> : <FaMoon />}
    </button>
  );
}

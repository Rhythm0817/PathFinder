import { useState } from "react";
import { toggleTheme, getTheme, THEMES } from "../../utils/themeUtils";
import "./ThemeToggle.css";


export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => {
    const currentTheme = getTheme();
    return currentTheme === THEMES.DARK;
  });

  function handleToggle() {
    const newTheme = toggleTheme();
    setIsDark(newTheme === THEMES.DARK);
  }

  return (
    <button
      className="theme-toggle"
      onClick={handleToggle}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-label="Toggle dark mode"
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}

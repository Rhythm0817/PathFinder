/**
 * Theme utility for managing dark/light mode
 */

export const THEMES = {
  LIGHT: "light",
  DARK: "dark"
};

export const THEME_KEY = "pathfinder_theme";

/**
 * Get the current theme from localStorage
 */
export function getTheme() {
  const stored = localStorage.getItem(THEME_KEY);
  
  if (stored) {
    return stored;
  }
  
  // Default to system preference
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? THEMES.DARK : THEMES.LIGHT;
}

/**
 * Set theme and update DOM
 */
export function setTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
  applyTheme(theme);
}

/**
 * Apply theme to document
 */
export function applyTheme(theme) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  
  // Also apply to body for CSS selectors
  if (theme === THEMES.DARK) {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }
}

/**
 * Toggle between themes
 */
export function toggleTheme() {
  const current = getTheme();
  const next = current === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT;
  setTheme(next);
  return next;
}

/**
 * Initialize theme on app load
 */
export function initializeTheme() {
  const theme = getTheme();
  applyTheme(theme);
}

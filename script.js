const THEME_KEY = "preferred-theme";
const toggleButton = document.getElementById("theme-toggle");

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getStartingTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return getSystemTheme();
}

function applyTheme(theme) {
  document.body.classList.toggle("dark-theme", theme === "dark");
  toggleButton.textContent =
    theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
}

function saveTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}

function toggleTheme() {
  const nextTheme = document.body.classList.contains("dark-theme")
    ? "light"
    : "dark";

  applyTheme(nextTheme);
  saveTheme(nextTheme);
}

const startingTheme = getStartingTheme();
applyTheme(startingTheme);

toggleButton.addEventListener("click", toggleTheme);

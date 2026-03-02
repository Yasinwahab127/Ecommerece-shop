// js/theme.js
class ThemeManager {
  constructor() {
    this.theme = localStorage.getItem("theme") || "light";
    this.init();
  }

  init() {
    this.applyTheme();
    this.setupEventListeners();
  }

  setupEventListeners() {
    const themeToggle = document.getElementById("themeToggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", () => this.toggleTheme());
    }
  }

  toggleTheme() {
    this.theme = this.theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", this.theme);
    this.applyTheme();
  }

  applyTheme() {
    if (this.theme === "dark") {
      document.body.classList.add("dark-mode");
      this.updateThemeIcon("sun");
    } else {
      document.body.classList.remove("dark-mode");
      this.updateThemeIcon("moon");
    }
  }

  updateThemeIcon(icon) {
    const themeToggle = document.getElementById("themeToggle");
    if (themeToggle) {
      themeToggle.innerHTML = `<i class="fas fa-${icon}"></i>`;
    }
  }
}

// Initialize theme
const theme = new ThemeManager();

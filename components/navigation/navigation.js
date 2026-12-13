const currentPath = window.location.pathname.toLowerCase();
const nestedPage = currentPath.includes("/pages/");
const basePath = nestedPage ? "../" : "./";
const links = [
  { label: "Начало", href: `${basePath}index.html`, active: !nestedPage },
  { label: "Food.app", href: `${basePath}pages/food-app.html`, active: currentPath.endsWith("/food-app.html") },
  { label: "Weather.app", href: `${basePath}pages/weather-app.html`, active: currentPath.endsWith("/weather-app.html") },
];

const headerContent = document.querySelector(".header-content");

if (headerContent) {
  const nav = document.createElement("nav");
  nav.className = "main-navigation";
  nav.setAttribute("aria-label", "Основна навигация");

  for (const link of links) {
    const anchor = document.createElement("a");
    anchor.className = "navigation-link";
    anchor.href = link.href;
    anchor.textContent = link.label;

    if (link.active) {
      anchor.classList.add("is-active");
      anchor.setAttribute("aria-current", "page");
    }

    nav.append(anchor);
  }

  const themeToggle = document.createElement("button");
  themeToggle.className = "theme-toggle";
  themeToggle.type = "button";
  themeToggle.innerHTML = '<span class="theme-icon" aria-hidden="true">◐</span><span class="theme-label"></span>';
  themeToggle.addEventListener("click", toggleTheme);

  const brand = headerContent.querySelector(".brand");
  if (brand) brand.after(nav, themeToggle);
  else headerContent.append(nav, themeToggle);

  applyTheme(loadTheme());
}

function loadTheme() {
  try {
    return localStorage.getItem("inforcePortfolioTheme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-theme", isDark);
  const themeToggle = document.querySelector(".theme-toggle");
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Включи светла тема" : "Включи тъмна тема");
  themeToggle.querySelector(".theme-label").textContent = isDark ? "Светла тема" : "Тъмна тема";
}

function toggleTheme() {
  const nextTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
  applyTheme(nextTheme);
  try {
    localStorage.setItem("inforcePortfolioTheme", nextTheme);
  } catch {
    return;
  }
}

// Тема
function initTheme() {
  const saved = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  document.getElementById("themeToggle").textContent = saved === "dark" ? "Light Theme" : "Dark Theme";
}

document.getElementById("themeToggle")?.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const newTheme = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  document.getElementById("themeToggle").textContent = newTheme === "dark" ? "Light Theme" : "Dark Theme";
});

// Бургер-меню
document.getElementById("burger")?.addEventListener("click", () => {
  document.querySelector(".nav").classList.toggle("active");
});
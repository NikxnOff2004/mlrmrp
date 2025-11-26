// js/common.js — единый скрипт для темы, бургера и авторизации
document.addEventListener("DOMContentLoaded", () => {
  // === СМЕНА ТЕМЫ ===
  const themeBtn = document.getElementById("themeToggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("theme") || "dark";
  root.setAttribute("data-theme", savedTheme);
  themeBtn.textContent = savedTheme === "dark" ? "Sun" : "Moon";

  themeBtn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    const newTheme = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    themeBtn.textContent = newTheme === "dark" ? "Sun" : "Moon";
  });

  // === БУРГЕР-МЕНЮ ===
  const burger = document.getElementById("burger");
  const nav = document.getElementById("navMenu");
  if (burger && nav) {
    burger.addEventListener("click", () => nav.classList.toggle("active"));
  }

  // === АВТОРИЗАЦИЯ (обновление шапки) ===
  if (typeof updateAuthUI === "function") updateAuthUI();
});
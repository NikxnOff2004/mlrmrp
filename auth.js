// js/auth.js — улучшенная версия
let users = JSON.parse(localStorage.getItem("users")) || [];

// Сохранение пользователей
function saveUsers() {
  localStorage.setItem("users", JSON.stringify(users));
}

// Обновление шапки
function updateAuthUI() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const loginLink = document.getElementById("loginLink");
  const registerLink = document.getElementById("registerLink");
  const logoutBtn = document.getElementById("logoutBtn");

  if (currentUser) {
    if (loginLink) loginLink.style.display = "none";
    if (registerLink) registerLink.style.display = "none";
    if (logoutBtn) {
      logoutBtn.style.display = "block";
      logoutBtn.onclick = () => {
        localStorage.removeItem("currentUser");
        updateAuthUI();
        alert("Вы вышли из аккаунта");
        location.href = "index.html";
      };
    }
  } else {
    if (loginLink) loginLink.style.display = "inline";
    if (registerLink) registerLink.style.display = "inline";
    if (logoutBtn) logoutBtn.style.display = "none";
  }
}

// Регистрация
document.getElementById("registerForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const nickname = document.getElementById("regNickname").value.trim();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const pass = document.getElementById("regPassword").value;
  const pass2 = document.getElementById("regPassword2").value;

  if (pass !== pass2) return alert("Пароли не совпадают!");
  if (!email.includes("@")) return alert("Введите корректный email!");
  if (users.some(u => u.email === email)) return alert("Этот email уже зарегистрирован!");
  if (users.some(u => u.nickname === nickname)) return alert("Этот ник уже занят!");

  const newUser = { name, nickname, email, password: pass, role: "user", regDate: new Date().toISOString() };
  users.push(newUser);
  saveUsers();
  localStorage.setItem("currentUser", JSON.stringify(newUser));
  alert(`Добро пожаловать, ${nickname}!`);
  updateAuthUI();
  location.href = "profile.html";
});

// Вход
document.getElementById("loginForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const login = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPassword").value;

  const user = users.find(u => 
    (u.email.toLowerCase() === login.toLowerCase() || u.nickname === login) && u.password === pass
  );

  if (!user) return alert("Неверный логин или пароль!");
  localStorage.setItem("currentUser", JSON.stringify(user));
  alert(`С возвращением, ${user.nickname}!`);
  updateAuthUI();
  location.href = "profile.html";
});

updateAuthUI();
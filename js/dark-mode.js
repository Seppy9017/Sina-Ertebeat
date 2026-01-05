//dark mode
let head = document.head;
let body = document.body;
let linkChildHead = document.createElement("link");
linkChildHead.href = "./css/dark-mode.css";
linkChildHead.rel = "stylesheet";
const button = document.getElementById("myBox");
console.log(button);

const THEME_KEY = "site_theme_v1";
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

// زمان‌دار ذخیره کردن تم
function saveTheme(theme) {
  const data = { theme: theme, time: Date.now() };
  localStorage.setItem(THEME_KEY, JSON.stringify(data));
}

// خواندن تم از localStorage و بررسی انقضا
function loadTheme() {
  const raw = localStorage.getItem(THEME_KEY);
  if (!raw) return null;

  try {
    const data = JSON.parse(raw);
    if (Date.now() - data.time > ONE_DAY_MS) {
      localStorage.removeItem(THEME_KEY);
      return null;
    }
    return data.theme;
  } catch {
    return null;
  }
}
let lightOrDark = "";
function toggleDiv(checkbox) {
  if (checkbox.checked) {
    lightOrDark = "dark";
    // اگر تیک خورده، نشون بده
    localStorage.setItem("mode", lightOrDark);
    saveTheme("dark");
  } else {
    lightOrDark = "light";
    localStorage.setItem("mode", lightOrDark);
    saveTheme("light");
    // اگر تیک برداشته شد، مخفی کن
  }

  if (lightOrDark === "dark") {
    head.appendChild(linkChildHead);

    saveToLocalStorage();
  } else {
    linkChildHead.remove();
    saveToLocalStorage();
  }

  saveToLocalStorage();
}
const saveToLocalStorage = () => {
  localStorage.setItem("mode", lightOrDark);
};
window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = loadTheme();

  const checkboxes = document.querySelectorAll("input.dark-mode");
  if (savedTheme === "dark") {
    head.appendChild(linkChildHead);
    checkboxes.forEach((box) => (box.checked = true));
  } else {
    linkChildHead.remove();
    checkboxes.forEach((box) => (box.checked = false));
  }
});

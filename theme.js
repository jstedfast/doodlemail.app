"use strict";

const theme = document.createElement("select");
theme.setAttribute("aria-label", "Website theme");
theme.title = "Website theme";
theme.add(new Option("System", "system"));
theme.add(new Option("Light", "light"));
theme.add(new Option("Dark", "dark"));

function applyTheme(value) {
  theme.value = value === "light" || value === "dark" ? value : "system";
  document.documentElement.style.colorScheme = theme.value === "system" ? "light dark" : theme.value;
}

// Read the preference before the stylesheet paints the page.
function restoreTheme() {
  try {
    applyTheme(localStorage.getItem("theme"));
  } catch (error) {
    console.warn("Cannot read the website theme.", error);
  }
}

restoreTheme();
theme.addEventListener("change", () => {
  applyTheme(theme.value);
  try {
    localStorage.setItem("theme", theme.value);
  } catch (error) {
    console.warn("The website theme will only apply to this page.", error);
  }
});
window.addEventListener("pageshow", event => {
  if (event.persisted) restoreTheme();
});
window.addEventListener("storage", event => {
  if (event.key === "theme" || event.key === null) restoreTheme();
});
document.addEventListener("DOMContentLoaded", () => {
  const label = document.createElement("label");
  label.className = "theme";
  label.append(theme);
  document.querySelector("header").append(label);
});

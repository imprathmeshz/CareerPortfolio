// theme.js

// Get the current theme link element
const themeLink = document.getElementById("theme-css");

// Optional: Save selected theme to localStorage
const savedTheme = localStorage.getItem("theme") || "light";

// Load saved theme on page load
switchTheme(savedTheme);

// Add event listener to toggle button
document.getElementById("theme-toggle").addEventListener("click", () => {
  const currentTheme = themeLink.getAttribute("href").includes("light") ? "light" : "dark";
  const newTheme = currentTheme === "light" ? "dark" : "light";
  switchTheme(newTheme);
});

function switchTheme(theme) {
  themeLink.setAttribute("href", `css/theme-${theme}.css`);
  localStorage.setItem("theme", theme);
}

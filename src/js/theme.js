// Theme toggle. Without JS the button stays hidden and the OS setting applies.
const btn = document.getElementById("theme-toggle");
const root = document.documentElement;
const isDark = () =>
  root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
// Label names the theme the button switches to.
const sync = () => (btn.textContent = isDark() ? "Light theme" : "Dark theme");

btn.hidden = false;
sync();
btn.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch (e) {}
  sync();
});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", sync);

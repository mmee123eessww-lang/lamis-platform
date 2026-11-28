function applyTheme(themeName) {
  let link = document.getElementById("theme-stylesheet");
  if (!link) {
    link = document.createElement("link");
    link.id = "theme-stylesheet";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }
  link.href = `/css/theme-${themeName}.css`;
}

document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("theme-stylesheet")) {
    applyTheme("pastel");
  }
});

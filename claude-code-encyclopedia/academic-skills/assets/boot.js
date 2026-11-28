/* Runs before first paint: the saved theme is shared with the encyclopedia. */
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  try {
    var theme = JSON.parse(localStorage.getItem("cce_theme"));
    if (theme === "dark" || theme === "light") root.setAttribute("data-theme", theme);
  } catch (e) { /* private window or blocked storage: follow the system theme */ }
})();

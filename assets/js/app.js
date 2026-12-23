// تبديل المظهر + شرائح قابلة للاختيار — بدون مكتبات
(function () {
  var saved = null;
  try { saved = localStorage.getItem("arkhasaha-theme"); } catch (e) {}
  if (saved) document.documentElement.setAttribute("data-theme", saved);

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var dark = document.documentElement.getAttribute("data-theme") === "dark" ||
        (!document.documentElement.getAttribute("data-theme") &&
          window.matchMedia("(prefers-color-scheme: dark)").matches);
      var next = dark ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("arkhasaha-theme", next); } catch (e) {}
    });
  });

  document.querySelectorAll(".chip-row .chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      chip.closest(".chip-row").querySelectorAll(".chip")
        .forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
      chip.setAttribute("aria-pressed", "true");
    });
  });
})();

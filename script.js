(function () {
  "use strict";

  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc a"));
  var sections = Array.prototype.slice.call(document.querySelectorAll(".section"));
  var linkById = {};
  tocLinks.forEach(function (a) {
    linkById[a.getAttribute("href").slice(1)] = a;
  });

  // Active section highlight on scroll
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var link = linkById[entry.target.id];
            if (!link) return;
            tocLinks.forEach(function (a) {
              a.classList.remove("active");
            });
            link.classList.add("active");
          }
        });
      },
      { rootMargin: "0px 0px -75% 0px", threshold: 0 }
    );
    sections.forEach(function (s) {
      observer.observe(s);
    });
  }

  // Theme toggle
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  var saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch (e) {}
  if (saved) {
    root.setAttribute("data-theme", saved);
  }
  function syncToggleLabel() {
    if (!toggle) return;
    var dark = root.getAttribute("data-theme") === "dark";
    toggle.textContent = dark ? "Светлая тема" : "Тёмная тема";
  }
  syncToggleLabel();
  if (toggle) {
    toggle.addEventListener("click", function () {
      var dark = root.getAttribute("data-theme") === "dark";
      var next = dark ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      syncToggleLabel();
    });
  }

  // Search / filter the table of contents
  var search = document.getElementById("search");
  if (search) {
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      tocLinks.forEach(function (a) {
        var match = a.textContent.toLowerCase().indexOf(q) !== -1;
        a.classList.toggle("hidden", q !== "" && !match);
      });
    });
  }

  // Mobile sidebar
  var sidebar = document.getElementById("sidebar");
  var menuBtn = document.getElementById("menuBtn");
  var backdrop = document.getElementById("backdrop");
  function closeSidebar() {
    if (sidebar) sidebar.classList.remove("open");
    if (backdrop) backdrop.classList.remove("show");
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      if (sidebar) sidebar.classList.toggle("open");
      if (backdrop) backdrop.classList.toggle("show");
    });
  }
  if (backdrop) backdrop.addEventListener("click", closeSidebar);
  tocLinks.forEach(function (a) {
    a.addEventListener("click", function () {
      if (window.innerWidth <= 900) closeSidebar();
    });
  });

  // Back to top
  var toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("visible", window.scrollY > 600);
    });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();

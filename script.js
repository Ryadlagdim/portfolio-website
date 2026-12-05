/* Portfolio interactivity: theme toggle + project cards rendered from data. */
(function () {
  "use strict";

  var PROJECTS = [
    {
      name: "CV Generator",
      description: "Web app that builds a professional CV from a form and exports it.",
      tags: ["PHP", "MySQL", "JavaScript"],
      url: "https://github.com/Ryadlagdim",
    },
    {
      name: "Quiz App",
      description: "Interactive quiz with scoring, feedback and a tested JS engine.",
      tags: ["JavaScript", "HTML", "CSS"],
      url: "https://github.com/Ryadlagdim",
    },
    {
      name: "Student Management System",
      description: "Flask + SQLite web app to manage students, courses and enrollments.",
      tags: ["Python", "Flask", "SQLite"],
      url: "https://github.com/Ryadlagdim",
    },
    {
      name: "Sales Dashboard",
      description: "Interactive HTML dashboard generated with pandas and plotly.",
      tags: ["Python", "pandas", "plotly"],
      url: "https://github.com/Ryadlagdim",
    },
  ];

  function renderProjects() {
    var container = document.getElementById("project-cards");
    if (!container) return;
    PROJECTS.forEach(function (p) {
      var card = document.createElement("article");
      card.className = "project-card";
      var title = document.createElement("h4");
      title.textContent = p.name;
      var desc = document.createElement("p");
      desc.textContent = p.description;
      var tags = document.createElement("div");
      tags.className = "tags";
      tags.textContent = p.tags.join(" · ");
      var link = document.createElement("a");
      link.href = p.url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "View on GitHub →";
      card.appendChild(title);
      card.appendChild(tags);
      card.appendChild(desc);
      card.appendChild(link);
      container.appendChild(card);
    });
  }

  function initTheme() {
    var saved = null;
    try {
      saved = window.localStorage.getItem("theme");
    } catch (e) {
      saved = null;
    }
    if (saved === "light") document.body.classList.add("light");
    var toggle = document.getElementById("theme-toggle");
    if (!toggle) return;
    toggle.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
    toggle.addEventListener("click", function () {
      document.body.classList.toggle("light");
      var isLight = document.body.classList.contains("light");
      toggle.textContent = isLight ? "☀️" : "🌙";
      try {
        window.localStorage.setItem("theme", isLight ? "light" : "dark");
      } catch (e) {
        /* private mode: ignore */
      }
    });
  }

  renderProjects();
  initTheme();
})();

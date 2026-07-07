const projects = [
  {
    title: "Microsoft 365 Command Center",
    description:
      "Centralized governance application for managing 14+ SharePoint site collections — security groups, permissions, storage analytics, PIM elevation, audit logging, and sync link generation in one console.",
    tags: ["C#", "WPF", "CSOM", "Graph API", "PowerShell"],
    repo: "https://github.com/tamu-edu/m365-command-center",
    demo: null,
  },
  {
    title: "SharePoint Sync Tool",
    description:
      "Windows desktop app that maps SharePoint document libraries to local machines via odopen:// URLs, built for a full-scale M365 migration with least-privilege Entra authentication.",
    tags: ["C#", "WinForms", "CSOM", "WebView2"],
    repo: null,
    demo: null,
  },
];

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = projects
    .map(
      (project) => `
    <article class="project-card">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="project-tags">
        ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
      </div>
      <div class="project-links">
        ${
          project.repo
            ? `<a href="${project.repo}" target="_blank" rel="noopener noreferrer">View on GitHub →</a>`
            : `<span class="muted">Repository link coming soon</span>`
        }
        ${
          project.demo
            ? `<a href="${project.demo}" target="_blank" rel="noopener noreferrer">Live demo →</a>`
            : ""
        }
      </div>
    </article>
  `
    )
    .join("");
}

function setupNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  toggle?.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("open");
      toggle?.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
    });
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
renderProjects();
setupNav();
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Theme toggle with localStorage persistence
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const savedTheme = localStorage.getItem("portfolio_theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  const syncThemeIcon = () => {
    const isLight = root.getAttribute("data-theme") === "light";
    if (themeIcon) themeIcon.textContent = isLight ? "🌙" : "☀️";
  };
  syncThemeIcon();

  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio_theme", next);
    syncThemeIcon();
  });

  // Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  navToggle?.addEventListener("click", () => {
    const expanded = navLinks?.classList.toggle("open") ?? false;
    navToggle.setAttribute("aria-expanded", String(expanded));
  });
  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Project category filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-filter") || "all";
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      cards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        card.classList.toggle("hidden", target !== "all" && cat !== target);
      });
    });
  });

  // Copy email with toast feedback
  const copyBtn = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("toast");
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
  };

  copyBtn?.addEventListener("click", async () => {
    const email = copyBtn.getAttribute("data-email") || "mishrashrey8@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email} to clipboard`);
    } catch {
      showToast(`Email: ${email}`);
    }
  });

  // Progressive enhancement: update public repo count from GitHub API
  fetch("https://api.github.com/users/shrey846")
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      const countEl = document.getElementById("repoCountMetric");
      if (data && typeof data.public_repos === "number" && countEl) {
        countEl.textContent = String(data.public_repos);
      }
    })
    .catch(() => {});
});

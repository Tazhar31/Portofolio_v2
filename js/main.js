// Portfolio interactions: loader, mobile navigation, theme switcher and gallery filters.
document.addEventListener("DOMContentLoaded", () => {
  const loader = document.querySelector(".loader");
  window.addEventListener("load", () =>
    setTimeout(() => loader?.classList.add("done"), 450),
  );
  // Fallback in case a remote asset takes too long.
  setTimeout(() => loader?.classList.add("done"), 1800);

  const root = document.documentElement;
  const themeButton = document.querySelector(".theme-toggle");
  const themeIcon = document.querySelector(".theme-icon");
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme) root.dataset.theme = savedTheme;
  const updateThemeIcon = () => {
    if (themeIcon)
      themeIcon.textContent = root.dataset.theme === "dark" ? "☾" : "☀";
  };
  updateThemeIcon();
  themeButton?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", root.dataset.theme);
    updateThemeIcon();
  });

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  menuButton?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  nav?.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton?.setAttribute("aria-expanded", "false");
    }),
  );

  const filters = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".gallery-item");
  filters.forEach((button) =>
    button.addEventListener("click", () => {
      filters.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      items.forEach((item) => {
        item.hidden = filter !== "all" && item.dataset.category !== filter;
      });
    }),
  );

  const form = document.querySelector(".contact-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    const feedback = form.querySelector(".form-feedback");
    feedback.textContent = "Opening your email app...";
    window.location.href = `mailto:rfajumadilakhir@gmail.com?subject=${subject}&body=${body}`;
  });
});
// ==========================================
// LOADING SCREEN
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  const loader = document.querySelector(".loader");

  if (!loader) return;

  // Beri waktu untuk menampilkan loading screen
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 1000);
});
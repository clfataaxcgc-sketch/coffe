(() => {
  const setYear = () => {
    const yearEl = document.querySelector("[data-year]");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  };

  const initTheme = () => {
    const root = document.documentElement;
    const label = document.querySelector("[data-theme-label]");
    const saved = localStorage.getItem("theme");
    const prefersLight = window.matchMedia?.("(prefers-color-scheme: light)")?.matches;

    const initial = saved || (prefersLight ? "light" : "dark");
    root.setAttribute("data-theme", initial);
    if (label) label.textContent = initial === "dark" ? "Light" : "Dark";

    const btn = document.querySelector("[data-theme-toggle]");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      if (label) label.textContent = next === "dark" ? "Light" : "Dark";
    });
  };

  const initMobileNav = () => {
    const toggle = document.querySelector("[data-nav-toggle]");
    const nav = document.querySelector("[data-nav]");
    if (!toggle || !nav) return;

    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };

    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));

    document.addEventListener("click", (e) => {
      const target = e.target;
      if (!(target instanceof Node)) return;
      if (nav.contains(target) || toggle.contains(target)) return;
      setOpen(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  };

  const initGalleryFilters = () => {
    const gallery = document.querySelector("[data-gallery]");
    if (!gallery) return;

    const buttons = Array.from(document.querySelectorAll("[data-filter]"));
    const items = Array.from(gallery.querySelectorAll(".gallery-item"));

    const setActive = (btn) => {
      buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
    };

    const apply = (tag) => {
      items.forEach((item) => {
        const tags = (item.getAttribute("data-tags") || "").split(/\s+/).filter(Boolean);
        const show = tag === "all" || tags.includes(tag);
        item.classList.toggle("is-hidden", !show);
      });
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const tag = btn.getAttribute("data-filter") || "all";
        setActive(btn);
        apply(tag);
      });
    });
  };

  const initContactForm = () => {
    const form = document.querySelector("[data-contact-form]");
    if (!(form instanceof HTMLFormElement)) return;

    const status = form.querySelector("[data-form-status]");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const message = String(formData.get("message") || "").trim();

      if (!name || !email || !message) {
        if (status) status.textContent = "Please fill in all fields.";
        return;
      }

      if (status) status.textContent = "Message sent (demo).";
      form.reset();

      window.setTimeout(() => {
        if (status) status.textContent = "";
      }, 2500);
    });
  };

  setYear();
  initTheme();
  initMobileNav();
  initGalleryFilters();
  initContactForm();
})();


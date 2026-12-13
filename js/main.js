/* ==========================================================================
   Yakob Tariku — Portfolio interactions
   Renders project cards from data, handles navigation, and scroll effects.
   ========================================================================== */

(function () {
  "use strict";

  // Enable JS-only styles (scroll reveals) as early as possible.
  document.documentElement.classList.add("js");

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  const iconArrow =
    '<svg class="project-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
    '<path d="M3.5 12.5 12.5 3.5M5.5 3.5h7v7" stroke="currentColor" stroke-width="1.4" ' +
    'stroke-linecap="round" stroke-linejoin="round" /></svg>';

  /* ------------------------------------------------------------------------
     Projects
     ------------------------------------------------------------------------ */

  function renderProjects() {
    const list = $("#projectsList");
    if (!list) return;

    const projects = Array.isArray(window.portfolioProjects)
      ? window.portfolioProjects
      : [];

    // Keep the <noscript> fallback out of the rendered list.
    const noscript = $("noscript", list);
    if (noscript) noscript.remove();

    if (projects.length === 0) {
      const empty = document.createElement("p");
      empty.className = "project-empty";
      empty.textContent = "Selected projects are coming soon.";
      list.appendChild(empty);
      return;
    }

    projects.forEach((project, index) => {
      if (!project || !project.title) return;

      const article = document.createElement("article");
      article.className = "project";
      article.setAttribute("data-reveal", "");
      article.setAttribute("aria-labelledby", `project-${project.id || index}-title`);

      /* Left column: title + tags */
      const info = document.createElement("div");
      info.className = "project-info";

      const title = document.createElement("h3");
      title.className = "project-title";
      title.id = `project-${project.id || index}-title`;

      if (project.url) {
        const link = document.createElement("a");
        link.href = project.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = project.title;
        title.appendChild(link);
      } else {
        title.textContent = project.title;
      }

      info.appendChild(title);

      if (Array.isArray(project.categories) && project.categories.length > 0) {
        const categories = document.createElement("ul");
        categories.className = "project-tags project-categories";
        categories.setAttribute("aria-label", "Project categories");

        project.categories.forEach((category) => {
          if (!category) return;
          const item = document.createElement("li");
          item.textContent = category;
          categories.appendChild(item);
        });

        info.appendChild(categories);
      }

      /* Right column: thumbnail + description */
      const body = document.createElement("div");
      body.className = "project-body";

      const thumbnail = document.createElement("div");
      thumbnail.className = "project-thumbnail";

      if (project.image) {
        const previewButton = document.createElement("button");
        previewButton.type = "button";
        previewButton.className = "project-thumbnail-button";
        previewButton.setAttribute("aria-label", `Expand preview: ${project.title}`);
        previewButton.dataset.previewImages = JSON.stringify(project.previewImages || [project.image]);
        previewButton.dataset.previewAlt = project.imageAlt || `${project.title} project preview`;

        const image = document.createElement("img");
        image.src = project.image;
        image.alt = project.imageAlt || `${project.title} project preview`;
        image.loading = "lazy";
        image.decoding = "async";
        image.width = 1440;
        image.height = 810;
        previewButton.appendChild(image);
        thumbnail.appendChild(previewButton);
      } else {
        thumbnail.className += ` project-thumbnail-placeholder project-thumbnail-${project.thumbnailTone || "learning"}`;
        thumbnail.setAttribute("role", "img");
        thumbnail.setAttribute("aria-label", `${project.title}: screenshot placeholder`);

        const mark = document.createElement("span");
        mark.className = "project-thumbnail-mark";
        mark.setAttribute("aria-hidden", "true");
        mark.textContent = project.thumbnailTone === "satellite" ? "GS" : "AI";

        const label = document.createElement("span");
        label.className = "project-thumbnail-label";
        label.textContent = project.thumbnailPlaceholder || "Project preview";

        thumbnail.append(mark, label);
      }

      body.appendChild(thumbnail);

      const description = document.createElement("p");
      description.className = "project-desc";
      description.textContent = project.description || "";
      body.appendChild(description);

      if (Array.isArray(project.technologies) && project.technologies.length > 0) {
        const technologies = document.createElement("ul");
        technologies.className = "project-technologies";
        technologies.setAttribute("aria-label", "Technologies used");

        project.technologies.forEach((technology) => {
          if (!technology) return;
          const item = document.createElement("li");
          item.textContent = technology;
          technologies.appendChild(item);
        });

        body.appendChild(technologies);
      }

      if (project.originalUrl) {
        const attribution = document.createElement("p");
        attribution.className = "project-attribution";

        const originalLabel = document.createTextNode("Fork of ");
        const originalLink = document.createElement("a");
        originalLink.href = project.originalUrl;
        originalLink.target = "_blank";
        originalLink.rel = "noopener noreferrer";
        originalLink.textContent = project.originalName || "original project";

        attribution.append(originalLabel, originalLink);
        body.appendChild(attribution);
      }

      if (project.url) {
        const repositoryLink = document.createElement("a");
        repositoryLink.className = "project-repository";
        repositoryLink.href = project.url;
        repositoryLink.target = "_blank";
        repositoryLink.rel = "noopener noreferrer";
        repositoryLink.textContent = "View on GitHub";
        body.appendChild(repositoryLink);
      }

      article.append(info, body);

      if (project.url) {
        article.insertAdjacentHTML("beforeend", iconArrow);
      }

      list.appendChild(article);
    });
  }

  /* ------------------------------------------------------------------------
     Project preview lightbox
     ------------------------------------------------------------------------ */

  function initProjectLightbox() {
    const existing = $("#projectPreviewDialog");
    if (existing) return;

    const dialog = document.createElement("dialog");
    dialog.id = "projectPreviewDialog";
    dialog.className = "project-preview-dialog";

    const panel = document.createElement("div");
    panel.className = "project-preview-panel";

    const close = document.createElement("button");
    close.type = "button";
    close.className = "project-preview-close";
    close.setAttribute("aria-label", "Close project preview");
    close.textContent = "×";

    const content = document.createElement("div");
    content.className = "project-preview-content";

    panel.append(close, content);
    dialog.appendChild(panel);
    document.body.appendChild(dialog);

    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });

    $$(".project-thumbnail-button").forEach((button) => {
      button.addEventListener("click", () => {
        content.replaceChildren();
        let images = [button.dataset.previewImages];
        try {
          const parsed = JSON.parse(button.dataset.previewImages || "[]");
          if (Array.isArray(parsed)) images = parsed;
        } catch {}

        images.forEach((src) => {
          if (!src) return;
          const image = document.createElement("img");
          image.src = src;
          image.alt = button.dataset.previewAlt || "Expanded project preview";
          image.loading = "eager";
          image.width = 1440;
          image.height = 810;
          content.appendChild(image);
        });

        if (typeof dialog.showModal === "function") dialog.showModal();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------------------------ */

  function initReveals() {
    const elements = $$("[data-reveal]");
    if (elements.length === 0) return;

    // Stagger items that sit side by side inside the same group.
    elements.forEach((element) => {
      const siblings = element.parentElement
        ? $$(":scope > [data-reveal]", element.parentElement)
        : [element];
      const position = siblings.indexOf(element);
      element.style.setProperty(
        "--reveal-delay",
        `${Math.min(Math.max(position, 0), 4) * 70}ms`
      );
    });

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    elements.forEach((element) => observer.observe(element));
  }

  /* ------------------------------------------------------------------------
     Project card depth
     ------------------------------------------------------------------------ */

  function initProjectCards() {
    const cards = $$(".project");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    cards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const bounds = card.getBoundingClientRect();
        const px = (event.clientX - bounds.left) / bounds.width - 0.5;
        const py = (event.clientY - bounds.top) / bounds.height - 0.5;
        card.style.setProperty("--project-tilt-x", `${(-py * 2).toFixed(2)}deg`);
        card.style.setProperty("--project-tilt-y", `${(px * 3).toFixed(2)}deg`);
      }, { passive: true });

      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--project-tilt-x", "0deg");
        card.style.setProperty("--project-tilt-y", "0deg");
      });
    });
  }

  /* ------------------------------------------------------------------------
     Focus card depth
     ------------------------------------------------------------------------ */

  function initFocusCards() {
    const cards = $$(".focus-card");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    cards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const bounds = card.getBoundingClientRect();
        const px = (event.clientX - bounds.left) / bounds.width - 0.5;
        const py = (event.clientY - bounds.top) / bounds.height - 0.5;
        card.style.setProperty("--tilt-x", `${(-py * 3).toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${(px * 4).toFixed(2)}deg`);
      }, { passive: true });

      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      });
    });
  }

  /* ------------------------------------------------------------------------
     Header + scroll spy
     ------------------------------------------------------------------------ */

  function initNavigation() {
    const header = $("#siteHeader");
    const nav = $("#primaryNav");
    const toggle = $("#navToggle");
    const navLinks = $$("a", nav);
    const spySections = ["about", "work", "skills", "contact"]
      .map((id) => ({ id, element: document.getElementById(id) }))
      .filter((item) => item.element);

    const updateHeader = () => {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      }

      const probe = window.scrollY + 140;
      let currentId = "";

      spySections.forEach(({ id, element }) => {
        if (element.offsetTop <= probe) currentId = id;
      });

      // Activate "Contact" once the page is scrolled to the very bottom.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) currentId = "contact";

      navLinks.forEach((link) => {
        link.classList.toggle(
          "is-active",
          link.getAttribute("href") === `#${currentId}`
        );
      });
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateHeader();
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateHeader();

    /* Mobile menu */
    const closeMenu = () => {
      if (!nav || !toggle) return;
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    };

    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const willOpen = !nav.classList.contains("is-open");
        nav.classList.toggle("is-open", willOpen);
        toggle.setAttribute("aria-expanded", String(willOpen));
        toggle.setAttribute("aria-label", willOpen ? "Close menu" : "Open menu");
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
      });

      document.addEventListener("click", (event) => {
        if (!header || !nav.classList.contains("is-open")) return;
        if (!header.contains(event.target)) closeMenu();
      });

      const desktopQuery = window.matchMedia("(min-width: 901px)");
      const onChange = (event) => {
        if (event.matches) closeMenu();
      };
      if (typeof desktopQuery.addEventListener === "function") {
        desktopQuery.addEventListener("change", onChange);
      } else if (typeof desktopQuery.addListener === "function") {
        desktopQuery.addListener(onChange);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Image fallbacks
     ------------------------------------------------------------------------ */

  function initImageFallbacks() {
    $$(".portrait-img").forEach((image) => {
      const markMissing = () => {
        const frame = image.closest(".portrait-mat");
        if (frame) frame.classList.add("is-missing");
        else image.classList.add("is-missing");
      };

      if (image.complete && image.naturalWidth === 0) {
        markMissing();
      } else {
        image.addEventListener("error", markMissing, { once: true });
      }
    });
  }

  /* ------------------------------------------------------------------------
     3D portrait interaction
     ------------------------------------------------------------------------ */

  function initHeroPortrait() {
    const host = $(".hero-visual");
    const stack = $(".portrait-stack");
    if (!host || !stack) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reducedMotion || !finePointer) return;

    let frame = 0;
    let inView = true;
    let currentX = -8;
    let currentY = 4;
    let targetX = -8;
    let targetY = 4;

    const render = () => {
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;
      stack.style.setProperty("--portrait-x", `${currentX}deg`);
      stack.style.setProperty("--portrait-y", `${currentY}deg`);

      const lightX = 50 + currentX * 1.8;
      const lightY = 50 - currentY * 1.8;
      host.style.setProperty("--light-x", `${lightX}%`);
      host.style.setProperty("--light-y", `${lightY}%`);

      if (
        inView &&
        (Math.abs(targetX - currentX) > 0.02 ||
          Math.abs(targetY - currentY) > 0.02)
      ) {
        frame = window.requestAnimationFrame(render);
      } else {
        frame = 0;
      }
    };

    const startRender = () => {
      if (!frame && inView) frame = window.requestAnimationFrame(render);
    };

    host.addEventListener("pointermove", (event) => {
      const bounds = host.getBoundingClientRect();
      const px = (event.clientX - bounds.left) / bounds.width - 0.5;
      const py = (event.clientY - bounds.top) / bounds.height - 0.5;
      targetX = -8 - px * 20;
      targetY = 4 + py * 14;
      startRender();
    });

    host.addEventListener("pointerleave", () => {
      targetX = -8;
      targetY = 4;
      startRender();
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        if (!inView && frame) {
          window.cancelAnimationFrame(frame);
          frame = 0;
        } else if (inView) {
          startRender();
        }
      }).observe(host);
    }
  }

  /* ------------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------------ */

  function initYear() {
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  function boot() {
    renderProjects();
    initNavigation();
    initReveals();
    initProjectLightbox();
    initFocusCards();
    initProjectCards();
    initImageFallbacks();
    initHeroPortrait();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();

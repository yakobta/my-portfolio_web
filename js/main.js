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

      if (Array.isArray(project.tags) && project.tags.length > 0) {
        const tags = document.createElement("ul");
        tags.className = "project-tags";
        tags.setAttribute("aria-label", "Project tags");

        project.tags.forEach((tag) => {
          if (!tag) return;
          const item = document.createElement("li");
          item.textContent = tag;
          tags.appendChild(item);
        });

        info.appendChild(tags);
      }

      /* Right column: thumbnail + description */
      const body = document.createElement("div");
      body.className = "project-body";

      const thumbnail = document.createElement("div");
      thumbnail.className = "project-thumbnail";

      if (project.image) {
        const image = document.createElement("img");
        image.src = project.image;
        image.alt = project.imageAlt || `${project.title} project preview`;
        image.loading = "lazy";
        image.decoding = "async";
        image.width = 1440;
        image.height = 810;
        thumbnail.appendChild(image);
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

      article.append(info, body);

      if (project.url) {
        article.insertAdjacentHTML("beforeend", iconArrow);
      }

      list.appendChild(article);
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
        const frame = image.closest(".hero-portrait");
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
     Lightweight hero depth
     ------------------------------------------------------------------------ */

  function initHeroScene() {
    const canvas = $(".hero-3d");
    const host = $(".hero-visual");
    if (!canvas || !host) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    import("https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js")
      .then((THREE) => {
        if (!canvas.isConnected) return;

        let renderer;
        try {
          renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: false,
            powerPreference: "low-power"
          });
        } catch {
          canvas.hidden = true;
          return;
        }

        renderer.setPixelRatio(
          Math.min(window.devicePixelRatio || 1, finePointer ? 1.35 : 1)
        );

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-2.2, 2.2, 2.2, -2.2, 0.1, 10);
        camera.position.z = 6;

        const orbit = new THREE.Group();
        scene.add(orbit);
        scene.add(new THREE.AmbientLight(0xffffff, 1.4));

        const ringMaterials = [
          new THREE.MeshBasicMaterial({
            color: 0xfbf5e7,
            transparent: true,
            opacity: 0.58
          }),
          new THREE.MeshBasicMaterial({
            color: 0xffac00,
            transparent: true,
            opacity: 0.52
          })
        ];
        const innerRing = new THREE.Mesh(
          new THREE.TorusGeometry(1.76, 0.008, 5, 144),
          ringMaterials[0]
        );
        innerRing.rotation.set(0.62, 0.12, -0.18);
        const outerRing = new THREE.Mesh(
          new THREE.TorusGeometry(2.04, 0.006, 5, 144),
          ringMaterials[1]
        );
        outerRing.rotation.set(-0.74, 0.16, 0.08);
        orbit.add(innerRing, outerRing);

        const nodeMaterials = [
          new THREE.MeshStandardMaterial({ color: 0xffac00, roughness: 0.32 }),
          new THREE.MeshStandardMaterial({ color: 0xfbf5e7, roughness: 0.38 })
        ];
        [-0.48, 1.06, 2.82, 4.35].forEach((angle, index) => {
          const node = new THREE.Mesh(
            new THREE.IcosahedronGeometry(index === 0 ? 0.065 : 0.045, 1),
            nodeMaterials[index % nodeMaterials.length]
          );
          node.position.set(
            2.02 * Math.cos(angle),
            2.02 * Math.sin(angle),
            index % 2 ? 0.1 : -0.08
          );
          orbit.add(node);
        });

        let inView = true;
        let frame = 0;
        let targetX = 0;
        let targetY = 0;

        const render = () => renderer.render(scene, camera);
        const resize = () => {
          const width = canvas.clientWidth;
          const height = canvas.clientHeight;
          if (!width || !height) return;

          const aspect = width / height;
          camera.left = -2.2 * aspect;
          camera.right = 2.2 * aspect;
          camera.top = 2.2;
          camera.bottom = -2.2;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height, false);
          render();
        };

        const animateToPointer = () => {
          if (frame || reducedMotion || !finePointer || !inView) return;

          const step = () => {
            orbit.rotation.x += (targetX - orbit.rotation.x) * 0.09;
            orbit.rotation.y += (targetY - orbit.rotation.y) * 0.09;
            render();

            if (
              Math.abs(targetX - orbit.rotation.x) +
                Math.abs(targetY - orbit.rotation.y) <
              0.001
            ) {
              orbit.rotation.set(targetX, targetY, 0);
              frame = 0;
              render();
              return;
            }

            frame = window.requestAnimationFrame(step);
          };

          frame = window.requestAnimationFrame(step);
        };

        if (finePointer && !reducedMotion) {
          host.addEventListener("pointermove", (event) => {
            const bounds = host.getBoundingClientRect();
            targetX = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.18;
            targetY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.24;
            animateToPointer();
          });
          host.addEventListener("pointerleave", () => {
            targetX = 0;
            targetY = 0;
            animateToPointer();
          });
        }

        if ("ResizeObserver" in window) {
          new ResizeObserver(resize).observe(host);
        } else {
          window.addEventListener("resize", resize, { passive: true });
        }

        if ("IntersectionObserver" in window) {
          new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            if (inView) render();
          }).observe(host);
        }

        resize();
      })
      .catch(() => {
        canvas.hidden = true;
      });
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
    initImageFallbacks();
    initHeroScene();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();

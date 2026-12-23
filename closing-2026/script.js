// MABUKTUAKS // CLOSING 2026
// Interactive Motion, Preloader, Archive Filter & 2027 Lock-In

document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  initHeaderScroll();
  initMobileMenu();
  initCustomCursor();
  initArchiveFilter();
  initLightbox();
  initLockIn2027();
});

/* --------------------------------------------------------------------------
   1. Preloader + GSAP Entry
   -------------------------------------------------------------------------- */
function initPreloader() {
  const preloader = document.getElementById("preloader");
  const bar = document.getElementById("preloaderBar");
  const count = document.getElementById("preloaderCount");

  if (!preloader) return;

  let progress = 0;
  const timer = setInterval(() => {
    progress = Math.min(progress + Math.floor(Math.random() * 18) + 10, 100);
    if (bar) bar.style.width = `${progress}%`;
    if (count) count.textContent = String(progress).padStart(2, "0");

    if (progress >= 100) {
      clearInterval(timer);
      if (window.gsap) {
        gsap.to(preloader, {
          yPercent: -100,
          duration: 0.75,
          ease: "power4.inOut",
          delay: 0.15,
          onComplete: () => {
            preloader.style.display = "none";
            initGsapScrollAnimations();
          },
        });
      } else {
        preloader.style.display = "none";
      }
    }
  }, 45);
}

/* --------------------------------------------------------------------------
   2. GSAP Scroll & Hero Motion (Runs only if GSAP loaded)
   -------------------------------------------------------------------------- */
function initGsapScrollAnimations() {
  if (!window.gsap) return;

  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Hero entrance
  gsap.from(".hero-kicker, .hero-title .line, .hero-lead, .hero-actions", {
    y: 36,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: "power3.out",
  });

  gsap.from(".portrait-card", {
    y: 40,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
    delay: 0.2,
  });

  // Animate SVG track path
  const trackPath = document.getElementById("heroTrackPath");
  if (trackPath) {
    const length = trackPath.getTotalLength();
    trackPath.style.strokeDasharray = length;
    trackPath.style.strokeDashoffset = length;
    gsap.to(trackPath, {
      strokeDashoffset: 0,
      duration: 1.8,
      ease: "power2.out",
    });
  }

  // Scroll-triggered reveals
  if (window.ScrollTrigger) {
    gsap.from(".telemetry-item", {
      y: 28,
      opacity: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".telemetry-grid",
        start: "top 85%",
        once: true,
      },
    });

    gsap.from(".milestone-card", {
      y: 36,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".milestones-grid",
        start: "top 82%",
        once: true,
      },
    });

    gsap.from(".offtrack-card", {
      y: 36,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".offtrack-grid",
        start: "top 82%",
        once: true,
      },
    });
  }
}

/* --------------------------------------------------------------------------
   3. Sticky Header
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.getElementById("siteHeader");
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 30);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* --------------------------------------------------------------------------
   4. Mobile Drawer
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggle || !drawer) return;

  toggle.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* --------------------------------------------------------------------------
   5. Custom Cursor
   -------------------------------------------------------------------------- */
function initCustomCursor() {
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  const label = document.getElementById("cursorLabel");

  if (!dot || !ring || window.matchMedia("(pointer: coarse)").matches) return;

  window.addEventListener("mousemove", (e) => {
    dot.style.opacity = "1";
    ring.style.opacity = "1";
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    ring.style.left = `${e.clientX}px`;
    ring.style.top = `${e.clientY}px`;
  });

  document.querySelectorAll("[data-cursor]").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      if (label) label.textContent = el.getAttribute("data-cursor") || "VIEW";
      ring.classList.add("is-active");
    });
    el.addEventListener("mouseleave", () => {
      ring.classList.remove("is-active");
    });
  });
}

/* --------------------------------------------------------------------------
   6. Archive Filter
   -------------------------------------------------------------------------- */
function initArchiveFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".archive-item");
  if (!buttons.length || !items.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      items.forEach((item) => {
        const cat = item.getAttribute("data-category");
        const show = filter === "all" || cat === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. Archive Lightbox
   -------------------------------------------------------------------------- */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const media = document.getElementById("lightboxMedia");
  const title = document.getElementById("lightboxTitle");
  const desc = document.getElementById("lightboxDesc");
  const tag = document.getElementById("lightboxTag");
  const closeBackdrop = document.getElementById("lightboxClose");
  const closeBtn = document.getElementById("lightboxX");

  if (!lightbox) return;

  const close = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    if (media) media.innerHTML = "";
  };

  document.querySelectorAll(".archive-item").forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const vid = item.querySelector("video");
      const itemTitle = item.getAttribute("data-title") || "2026 Moment";
      const itemDesc = item.getAttribute("data-desc") || "";
      const itemCat = (item.getAttribute("data-category") || "2026").toUpperCase();

      if (media) {
        media.innerHTML = "";
        if (vid) {
          const cloneVid = document.createElement("video");
          cloneVid.src = vid.getAttribute("src");
          cloneVid.controls = true;
          cloneVid.autoplay = true;
          cloneVid.loop = true;
          cloneVid.playsInline = true;
          cloneVid.style.width = "100%";
          cloneVid.style.height = "100%";
          cloneVid.style.objectFit = "cover";
          media.appendChild(cloneVid);
        } else if (img && img.style.display !== "none" && img.complete && img.naturalWidth > 0) {
          const clone = document.createElement("img");
          clone.src = img.src;
          clone.alt = itemTitle;
          media.appendChild(clone);
        } else {
          const placeholder = document.createElement("div");
          placeholder.style.textAlign = "center";
          placeholder.style.padding = "2rem";
          placeholder.innerHTML = `<strong style="font-size:1.4rem;color:#86BC25">${itemTitle}</strong><p style="color:#9b9ba4;margin-top:0.5rem;font-size:0.85rem">Tambahkan foto asli ke folder assets/ untuk menampilkan gambar di sini.</p>`;
          media.appendChild(placeholder);
        }
      }

      if (title) title.textContent = itemTitle;
      if (desc) desc.textContent = itemDesc;
      if (tag) tag.textContent = `${itemCat} // 2026`;

      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  if (closeBackdrop) closeBackdrop.addEventListener("click", close);
  if (closeBtn) closeBtn.addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

/* --------------------------------------------------------------------------
   8. 2027 Lock-In Interactive Button
   -------------------------------------------------------------------------- */
function initLockIn2027() {
  const btn = document.getElementById("lockInBtn");
  const status = document.getElementById("lockStatus");
  if (!btn || !status) return;

  let locked = false;
  btn.addEventListener("click", () => {
    locked = !locked;
    if (locked) {
      btn.querySelector("span").textContent = "2027 Locked In ✓";
      status.textContent = "BIG 4 OR IT'S JUST BIG ME — ENGINE STARTED";
    } else {
      btn.querySelector("span").textContent = "Lock In 2027";
      status.textContent = "READY FOR NEXT SEASON";
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Tahun otomatis di footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Menu mobile toggle
  const menuToggle = document.getElementById("menuToggle");
  const navMobile = document.getElementById("navMobile");

  if (menuToggle && navMobile) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMobile.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      navMobile.setAttribute("aria-hidden", String(!isOpen));
    });

    navMobile.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMobile.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        navMobile.setAttribute("aria-hidden", "true");
      });
    });
  }

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  // Salin email ke clipboard
  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email") || "christojohn275@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Email ${email} berhasil disalin.`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  });

  // Filter proyek berdasarkan kategori
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });

  // Modal detail proyek
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalMeta = document.getElementById("modalMeta");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalPoints = document.getElementById("modalPoints");

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!modal) return;
      modalMeta.textContent = btn.getAttribute("data-meta") || "";
      modalTitle.textContent = btn.getAttribute("data-title") || "";
      modalSummary.textContent = btn.getAttribute("data-summary") || "";

      const pointsRaw = btn.getAttribute("data-points") || "";
      modalPoints.innerHTML = "";
      pointsRaw
        .split("|")
        .filter(Boolean)
        .forEach((point) => {
          const li = document.createElement("li");
          li.textContent = point;
          modalPoints.appendChild(li);
        });

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      closeModal();
    }
  });

  // Form kontak (validasi & simulasi kirim)
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = "Mohon lengkapi nama, email, dan pesan Anda.";
        formStatus.classList.add("error");
        return;
      }

      formStatus.classList.remove("error");
      formStatus.textContent = `Terima kasih, ${name}! Pesan Anda siap dikirim (hubungkan ke Formspree/EmailJS atau mailto untuk pengiriman langsung).`;
      contactForm.reset();
      showToast("Form berhasil divalidasi.");
    });
  }

  // Animasi muncul saat scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
});

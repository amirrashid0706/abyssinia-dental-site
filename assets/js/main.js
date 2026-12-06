/* ==========================================================================
   Abyssinia Dental Centre — Moyale
   Small, dependency-free interactions
   ========================================================================== */
(function () {
  "use strict";

  const html = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- Sticky header shadow --------------------------------------------- */
  const header = document.querySelector(".header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* --- Mobile navigation ------------------------------------------------ */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");

  const closeNav = () => {
    body.classList.remove("nav-open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }
  };

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 780) closeNav();
    });
  }

  /* --- Reveal on scroll -------------------------------------------------- */
  const revealTargets = document.querySelectorAll("[data-reveal]");
  if (revealTargets.length && !reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-in"));
  }

  /* --- Highlight today's opening hours ---------------------------------- */
  const now = new Date();
  const today = now.getDay(); // 0 = Sunday
  document.querySelectorAll(".hours [data-day]").forEach((row) => {
    if (Number(row.dataset.day) !== today) return;
    row.classList.add("is-today");
    const dd = row.querySelector("dd");
    if (dd && !dd.querySelector(".today-tag")) {
      const tag = document.createElement("span");
      tag.className = "today-tag";
      tag.textContent = "Today";
      dd.prepend(tag);
    }
  });

  /* --- Hero status card: closed on Saturdays ---------------------------- */
  const openCard = document.querySelector("[data-open-card]");
  if (openCard && today === 6) {
    const label = openCard.querySelector("[data-open-label]");
    const value = openCard.querySelector("[data-open-value]");
    if (label) label.textContent = "Closed today";
    if (value) value.textContent = "Opens Sunday, 8:00";
    openCard.classList.add("is-closed");
  }

  /* --- Footer year ------------------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* --- Booking form → WhatsApp ------------------------------------------ */
  const form = document.querySelector("#booking-form");
  if (form) {
    const WHATSAPP = "254791023590";

    const status = form.querySelector(".form-status");
    const params = new URLSearchParams(window.location.search);
    const wanted = params.get("service");
    const reasonField = form.querySelector("#reason");

    if (wanted && reasonField) {
      const match = Array.from(reasonField.options).find(
        (o) => o.value.toLowerCase() === wanted.toLowerCase()
      );
      if (match) reasonField.value = match.value;
    }

    const dateField = form.querySelector('input[type="date"]');
    if (dateField) {
      const d = new Date();
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      dateField.min = d.toISOString().slice(0, 10);
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const get = (k) => (data.get(k) || "").toString().trim();

      const lines = [
        "Hello Abyssinia Dental Centre, I would like to book an appointment.",
        "",
        "Name: " + get("name"),
        "Phone: " + get("phone"),
        "Reason: " + get("reason"),
      ];
      if (get("day")) lines.push("Preferred day: " + get("day"));
      if (get("time")) lines.push("Preferred time: " + get("time"));
      if (get("notes")) lines.push("Notes: " + get("notes"));

      const url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");

      if (status) {
        status.textContent = "";
        status.append("Your request is ready in WhatsApp — press send to reach the clinic. ");
        const fallback = document.createElement("a");
        fallback.href = url;
        fallback.target = "_blank";
        fallback.rel = "noopener";
        fallback.textContent = "Open WhatsApp again";
        fallback.style.fontWeight = "700";
        fallback.style.textDecoration = "underline";
        status.append(fallback);
        status.classList.add("is-visible");
      }
    });
  }
})();

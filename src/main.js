// The Toothy Moose — Valley Pediatric Dentistry — interactions & animations
document.addEventListener("DOMContentLoaded", () => {
  // 1) Hero split-text intro
  requestAnimationFrame(() => document.body.classList.add("loaded"));

  // 2) Scroll reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // 3) Count-up stats
  const counter = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, end = parseFloat(el.dataset.count), suffix = el.dataset.suffix || "";
      const t0 = performance.now(), dur = 1800;
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
        const v = Math.round(end * eased); el.textContent = (el.hasAttribute("data-plain") ? v : v.toLocaleString()) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counter.unobserve(el);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach((el) => counter.observe(el));

  // 4) Header shrink + shadow on scroll, scroll progress bar
  const header = document.getElementById("site-header");
  const bar = document.getElementById("progress");
  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle("is-scrolled", y > 30);
    header?.querySelector(".nav-shell")?.classList.toggle("shadow-xl", y > 30);
    if (bar) {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    }
    document.querySelectorAll("[data-parallax]").forEach((el) => {
      el.style.transform = `translateY(${y * parseFloat(el.dataset.parallax)}px)`;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 5) Mobile menu
  const menuBtn = document.getElementById("menu-btn");
  const menu = document.getElementById("mobile-menu");
  menuBtn?.addEventListener("click", () => {
    const open = menu.classList.toggle("hidden") === false;
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.querySelector("[data-open]").classList.toggle("hidden", open);
    menuBtn.querySelector("[data-close]").classList.toggle("hidden", !open);
  });

  // 6) Magnetic buttons (subtle)
  document.querySelectorAll(".magnetic").forEach((b) => {
    b.addEventListener("mousemove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.15}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
    });
    b.addEventListener("mouseleave", () => (b.style.transform = ""));
  });

  // 7) Testimonial slider
  const track = document.getElementById("t-track");
  if (track) {
    const step = () => track.firstElementChild.getBoundingClientRect().width + 24;
    document.getElementById("t-prev")?.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    document.getElementById("t-next")?.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  }

  // 8) FAQ accordion
  document.querySelectorAll("[data-acc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = btn.nextElementSibling, icon = btn.querySelector("[data-icon]");
      const open = panel.style.maxHeight && panel.style.maxHeight !== "0px";
      panel.style.maxHeight = open ? "0px" : panel.scrollHeight + "px";
      icon.style.transform = open ? "" : "rotate(45deg)";
    });
  });

  // 8b) FAQ tabs
  document.querySelectorAll("[data-tab]").forEach((t) => {
    t.addEventListener("click", () => {
      document.querySelectorAll("[data-tab]").forEach((x) => x.classList.toggle("is-active", x === t));
      document.querySelectorAll("[data-pane]").forEach((p) => {
        const show = p.dataset.pane === t.dataset.tab;
        p.classList.toggle("hidden", !show);
        if (show) p.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: "ease-out" });
      });
    });
  });

  // 8c) Clip-path image reveals
  document.querySelectorAll(".clip-reveal").forEach((el) => io.observe(el));

  // 8d) Spotlight glow that follows the cursor on cards
  document.querySelectorAll(".spot").forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // 8e) 3D tilt on doctor / hero cards
  document.querySelectorAll(".tilt").forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    c.addEventListener("pointerleave", () => (c.style.transform = ""));
  });

  // 8f) Blob (circle) image reveal — observe the wrapper, since clip-path hides the element itself
  const blobIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.querySelector(".blob-reveal")?.classList.add("in"); blobIO.unobserve(e.target); }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll(".blob-reveal").forEach((el) => blobIO.observe(el.parentElement));

  // 8g) Floating bubbles in hero
  document.querySelectorAll("[data-bubbles]").forEach((box) => {
    for (let i = 0; i < 14; i++) {
      const b = document.createElement("span");
      const size = 8 + Math.random() * 26;
      b.className = "pointer-events-none absolute bottom-[-40px] rounded-full border-2 border-white/70 bg-white/20 animate-bubble";
      Object.assign(b.style, { width: size + "px", height: size + "px", left: Math.random() * 100 + "%", animationDelay: -Math.random() * 12 + "s", animationDuration: 9 + Math.random() * 8 + "s" });
      box.appendChild(b);
    }
  });

  // 9) Appointment form: date <-> day sync
  const form = document.getElementById("appt-form");
  if (form) initAppointment(form);

  // footer year
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
});

function initAppointment(form) {
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const OPEN = [1, 2, 3, 4]; // Mon–Thu, 8:00am–5:00pm
  const dateIn = form.querySelector("#appt-date");
  const dayIn = form.querySelector("#appt-day");
  const chips = form.querySelectorAll(".day-chip");
  const note = form.querySelector("#date-note");
  const slots = form.querySelector("#appt-time");

  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  dateIn.min = iso(today);

  // time slots 8:00 AM – 4:30 PM
  for (let h = 8; h < 17; h++) {
    for (const m of [0, 30]) {
      const label = `${((h + 11) % 12) + 1}:${m ? "30" : "00"} ${h < 12 ? "AM" : "PM"}`;
      slots.insertAdjacentHTML("beforeend", `<option value="${label}">${label}</option>`);
    }
  }

  const setActiveChip = (dayIdx) => chips.forEach((c) => c.classList.toggle("is-active", +c.dataset.day === dayIdx));

  const fromDate = () => {
    if (!dateIn.value) return;
    const d = new Date(dateIn.value + "T00:00:00");
    const idx = d.getDay();
    dayIn.value = DAYS[idx];
    setActiveChip(idx);
    const closed = !OPEN.includes(idx);
    note.textContent = closed
      ? `We're closed on ${DAYS[idx]}s — please pick Monday to Thursday.`
      : `${DAYS[idx]}, ${d.toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })} — great choice!`;
    note.className = "mt-2 text-xs font-medium " + (closed ? "text-red-500" : "text-mint-dark");
    dateIn.setCustomValidity(closed ? "Closed on weekends" : "");
  };

  // Pick a day chip -> jump to the next date that falls on that day
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const target = +chip.dataset.day;
      const d = new Date(today);
      d.setDate(d.getDate() + ((target - d.getDay() + 7) % 7 || 0));
      dateIn.value = iso(d);
      fromDate();
    });
  });
  dateIn.addEventListener("change", fromDate);
  dayIn.addEventListener("change", () => {
    const target = DAYS.indexOf(dayIn.value);
    if (target < 0) return;
    const d = new Date(today);
    d.setDate(d.getDate() + ((target - d.getDay() + 7) % 7));
    dateIn.value = iso(d);
    fromDate();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    const ok = document.getElementById("appt-success");
    ok.querySelector("[data-summary]").textContent =
      `${data.name}, we've received your request for ${data.service} on ${data.day}, ${data.date} at ${data.time}. We'll call you at ${data.phone} to confirm.`;
    ok.classList.remove("hidden");
    ok.animate([{ opacity: 0, transform: "scale(.95)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: "ease-out" });
    form.reset(); setActiveChip(-1); note.textContent = "";
  });
}

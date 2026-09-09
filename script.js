// =============================================================
// 1. Tahun otomatis di footer
// =============================================================
document.getElementById("year").textContent = new Date().getFullYear();

// =============================================================
// 2. Menu mobile
// =============================================================
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav__link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// =============================================================
// 3. Tandai link nav aktif sesuai section yang terlihat
// =============================================================
const sections = document.querySelectorAll("main section[id]");
const navLinkEls = document.querySelectorAll(".nav__link");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinkEls.forEach((link) => {
          link.classList.toggle("nav__link--active", link.dataset.nav === id);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
);

sections.forEach((section) => sectionObserver.observe(section));

// =============================================================
// 4. Form kontak (validasi ringan + pesan status)
//    Catatan: form ini belum terhubung ke server/email sungguhan.
//    Untuk pengiriman nyata, hubungkan ke layanan seperti
//    Formspree, EmailJS, atau backend milikmu sendiri.
// =============================================================
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    status.textContent = "Mohon lengkapi semua kolom.";
    status.style.color = "#c9884f";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    status.textContent = "Format email tidak valid.";
    status.style.color = "#c9884f";
    return;
  }

  // Simulasi pengiriman berhasil (ganti dengan integrasi nyata)
  status.textContent = `Terima kasih, ${name}! Pesanmu sudah tersimpan.`;
  status.style.color = "#8fae8b";
  form.reset();
});

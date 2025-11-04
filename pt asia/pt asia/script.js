// ============================
// SLIDER OTOMATIS + MANUAL
// ============================
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let current = 0;

if (slides.length > 0) {
  function showSlide(index) {
    slides.forEach((s, i) => {
      s.classList.toggle("active", i === index);
      dots[i].classList.toggle("active", i === index);
    });
  }

  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");

  if (nextBtn && prevBtn) {
    nextBtn.onclick = () => {
      current = (current + 1) % slides.length;
      showSlide(current);
    };

    prevBtn.onclick = () => {
      current = (current - 1 + slides.length) % slides.length;
      showSlide(current);
    };
  }

  // Ganti slide otomatis
  setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
  }, 6000);
}

// ============================
// ANIMASI ANGKA BERGERAK (COUNTER)
// ============================

function animateCounters() {
  const counters = document.querySelectorAll(".count");
  counters.forEach((counter) => {
    counter.innerText = "0"; // pastikan mulai dari 0
    const target = +counter.getAttribute("data-target");
    const speed = 200;

    const update = () => {
      const current = +counter.innerText;
      const increment = Math.ceil(target / speed);

      if (current < target) {
        counter.innerText = Math.min(current + increment, target);
        setTimeout(update, 25);
      } else {
        counter.innerText = target;
      }
    };

    update();
  });
}

// ============================
// SCROLL KE BAGIAN SAAT MENU DIKLIK + ANIMASI ANGKA
// ============================

const menuLinks = document.querySelectorAll("nav ul li a");
let counterPlayed = false;

menuLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");

    // Scroll halus ke bagian
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 70,
        behavior: "smooth",
      });

      // Jika menuju ke section #project, jalankan animasi angka
      if (targetId === "#project") {
        setTimeout(() => {
          animateCounters();
          counterPlayed = true;
        }, 600); // tunggu sampai scroll selesai
      }
    }
  });
});

// ============================
// SCROLL REVEAL ANIMATION
// ============================
const sections = document.querySelectorAll("section");

function revealOnScroll() {
  const trigger = window.innerHeight / 1.15;
  sections.forEach((sec) => {
    const top = sec.getBoundingClientRect().top;
    if (top < trigger) sec.classList.add("visible");
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Efek scroll reveal
window.addEventListener("scroll", revealElements);

function revealElements() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const revealTop = el.getBoundingClientRect().top;
    const revealPoint = 100; // jarak sebelum elemen muncul

    if (revealTop < windowHeight - revealPoint) {
      el.classList.add("active");
    } else {
      el.classList.remove("active");
    }
  });
}

// Jalankan saat pertama kali halaman dibuka
revealElements();

// ============================
// ANIMASI ANGKA SAAT DI SCROLL KE BAGIAN PROJECT
// ============================
function checkProjectSection() {
  const projectSection = document.querySelector("#project");
  if (!projectSection) return;

  const sectionTop = projectSection.getBoundingClientRect().top;
  const sectionVisible = window.innerHeight - 100;

  // Jika bagian project sudah terlihat di layar dan animasi belum dijalankan
  if (sectionTop < sectionVisible && !counterPlayed) {
    animateCounters();
    counterPlayed = true; // supaya animasi tidak diulang terus
  }
}

window.addEventListener("scroll", checkProjectSection);
window.addEventListener("load", checkProjectSection);

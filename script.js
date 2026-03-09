// ==========================
// UPGRADE STAGETRACK SOLUTIONS
// ==========================

// Ano automático
document.getElementById("year").textContent = new Date().getFullYear();

// ==========================
// MENU MOBILE
// ==========================
const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");

menuBtn?.addEventListener("click", () => {
  mobileNav.classList.toggle("open");
});

mobileNav?.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => mobileNav.classList.remove("open"));
});

// ==========================
// NAVBAR DINÂMICA (UPGRADE VISUAL)
// ==========================
const topbar = document.querySelector(".topbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    topbar.style.background = "rgba(255,255,255,.96)";
    topbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.08)";
  } else {
    topbar.style.background = "rgba(255,255,255,.88)";
    topbar.style.boxShadow = "none";
  }
});

// ==========================
// CONTATOS (SEUS DADOS)
// ==========================
const WHATS_NUMBER = "558199007275";
const EMAIL = "wellingtonascimento777@gmail.com";

const LINKEDIN = "https://www.linkedin.com/in/wellington-carneiro-80a664175/";
const INSTAGRAM = "https://www.instagram.com/stagetracksolutions/";
const GITHUB = "https://github.com/Wellingtonnas";

document.getElementById("emailText").textContent = EMAIL;
document.getElementById("whatsText").textContent = "+55 (81) 9900-7275";

const linkedinA = document.getElementById("linkedinLink");
linkedinA.href = LINKEDIN;
linkedinA.textContent = LINKEDIN.replace("https://", "");

document.getElementById("socialLinkedin").href = LINKEDIN;
document.getElementById("socialInsta").href = INSTAGRAM;
document.getElementById("socialGit").href = GITHUB;

function waLink(msg) {
  return `https://wa.me/${WHATS_NUMBER}?text=${encodeURIComponent(msg)}`;
}

document.getElementById("whatsBtn").href = waLink(
  "Olá! Vi o site da StageTrack Solutions e queria conversar sobre um sistema/orçamento/licitação/chatbot."
);

// ==========================
// SLIDER PREMIUM
// ==========================
const track = document.getElementById("track");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsEl = document.getElementById("dots");
const slides = Array.from(track.children);

let index = 0;

function renderDots() {
  dotsEl.innerHTML = "";
  slides.forEach((_, i) => {
    const d = document.createElement("button");
    d.className = "dot" + (i === index ? " active" : "");
    d.addEventListener("click", () => goTo(i));
    dotsEl.appendChild(d);
  });
}

function goTo(i) {
  index = (i + slides.length) % slides.length;
  track.style.transform = `translateX(-${index * 100}%)`;
  renderDots();
}

prevBtn?.addEventListener("click", () => goTo(index - 1));
nextBtn?.addEventListener("click", () => goTo(index + 1));

renderDots();

// Swipe Mobile
let startX = 0;
track.addEventListener("touchstart", e => startX = e.touches[0].clientX, { passive:true });

track.addEventListener("touchend", e => {
  const diff = e.changedTouches[0].clientX - startX;
  if (Math.abs(diff) > 40) {
    diff > 0 ? goTo(index - 1) : goTo(index + 1);
  }
}, { passive:true });

// ==========================
// FORM -> WHATSAPP
// ==========================
const form = document.getElementById("contactForm");

form.addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const txt =
`Olá! Meu nome é ${name}.
Email: ${email}

Mensagem:
${message}

(Enviado via site StageTrack Solutions)`;

  window.open(waLink(txt), "_blank");
});

// ==========================
// CONTADORES COM SCROLL (UPGRADE)
// ==========================
function animateCounter(el, target) {
  let current = 0;
  const step = Math.max(1, Math.floor(target / 40));
  const t = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(t);
    }
    el.textContent = current + "+";
  }, 25);
}

const stats = document.querySelector(".stats");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      animateCounter(document.getElementById("stat1"), 12);
      animateCounter(document.getElementById("stat2"), 30);
      animateCounter(document.getElementById("stat3"), 5);
      observer.disconnect();
    }
  });
}, { threshold: 0.5 });

observer.observe(stats);

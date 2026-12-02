const CONTACT_EMAIL = "hello@squarrot.com";

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Header border on scroll
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Reveal on scroll
const revealTargets = document.querySelectorAll(".section-head, .card, .why, .steps li, .model, .about-grid > *, .faq details, .contact-grid > *");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}

// Contact form: opens the visitor's mail client with a prefilled message
const form = document.getElementById("contact-form");
const note = document.getElementById("form-note");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll("[required]").forEach((field) => {
    const ok = field.value.trim() !== "" && field.checkValidity();
    field.classList.toggle("invalid", !ok);
    if (!ok) valid = false;
  });
  if (!valid) {
    note.textContent = "Please fill in your name, a valid email and a short message.";
    note.className = "form-note err";
    return;
  }
  const data = new FormData(form);
  const subject = `Embedded enquiry from ${data.get("name")}${data.get("company") ? ` (${data.get("company")})` : ""}`;
  const body = `${data.get("message")}\n\n—\n${data.get("name")}\n${data.get("email")}${data.get("company") ? `\n${data.get("company")}` : ""}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  note.textContent = "Your email app should open now. If it doesn't, email us directly at " + CONTACT_EMAIL + ".";
  note.className = "form-note ok";
});

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const words = ["web experiences", "useful applications", "creative solutions"];
let wordIndex = 0, charIndex = 0, deleting = false;
const typed = document.getElementById("typedText");
function typeEffect() {
  const word = words[wordIndex];
  typed.textContent = word.slice(0, charIndex);
  if (!deleting && charIndex < word.length) { charIndex++; setTimeout(typeEffect, 85); }
  else if (deleting && charIndex > 0) { charIndex--; setTimeout(typeEffect, 42); }
  else { deleting = !deleting; if (!deleting) wordIndex = (wordIndex + 1) % words.length; setTimeout(typeEffect, 750); }
}
typeEffect();
document.getElementById("year").textContent = new Date().getFullYear();

const modal = document.getElementById("authModal");
const openAuth = document.getElementById("openAuth");
const closeAuth = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); };
openAuth.addEventListener("click", () => { modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); });
document.getElementById("closeAuth").addEventListener("click", closeAuth);
document.getElementById("closeAuthBackdrop").addEventListener("click", closeAuth);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeAuth(); });

let authMode = "login";
const nameLabel = document.getElementById("nameLabel");
const authTitle = document.getElementById("authTitle");
const authSubmit = document.getElementById("authSubmit");
const formMessage = document.getElementById("formMessage");
document.querySelectorAll(".auth-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    authMode = tab.dataset.mode;
    document.querySelectorAll(".auth-tab").forEach(t => t.classList.toggle("selected", t === tab));
    nameLabel.classList.toggle("hidden", authMode === "login");
    document.getElementById("authName").required = authMode === "register";
    authTitle.innerHTML = authMode === "login" ? 'Welcome back<span class="gradient-text">.</span>' : 'Create account<span class="gradient-text">.</span>';
    authSubmit.textContent = authMode === "login" ? "Login" : "Create account";
    formMessage.textContent = "";
  });
});
document.getElementById("authForm").addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  if (password.length < 6) { formMessage.textContent = "Please use at least 6 characters."; return; }
  formMessage.textContent = authMode === "login"
    ? `Demo UI: login form validated for ${email}. No account was accessed.`
    : `Demo UI: registration form validated for ${email}. No account was created.`;
});

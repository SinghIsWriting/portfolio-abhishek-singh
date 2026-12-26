const menu = document.getElementById("hamburger");
const header = document.querySelector("header");
const links = header.querySelectorAll('a[href^="#"]:not(.logo)');
const sections = Array.from(links, (link) => document.querySelector(link.hash));
let activeLink = header.querySelector("[aria-current]");

menu.hidden = false;

function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
}

menu.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", menu.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) closeMenu();
});

header.addEventListener("focusout", (event) => {
  if (!header.contains(event.relatedTarget)) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});

function updateNavigation() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const offset = header.offsetHeight + 70;
  const current = atEnd ? sections.length - 1 :
    sections.findLastIndex((section) => section.getBoundingClientRect().top <= offset);
  if (links[current] === activeLink) return;
  activeLink.removeAttribute("aria-current");
  activeLink = links[Math.max(current, 0)];
  activeLink.setAttribute("aria-current", "location");
}

window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", () => {
  closeMenu();
  updateNavigation();
});
updateNavigation();

const form = document.getElementById("contact-form");
const statusMessage = document.getElementById("form-status");
const submit = form.querySelector("button");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submit.disabled) return;

  for (const field of form.querySelectorAll("[required]")) {
    if (!field.value.trim()) {
      field.value = "";
      field.reportValidity();
      return;
    }
  }

  submit.disabled = true;
  statusMessage.textContent = "Sending…";
  try {
    await window.emailjs.sendForm("service_r4t9m6c", "template_0jswlwb", form, {
      publicKey: "8CptoMN61Q6GKtlqC",
    });
    form.reset();
    statusMessage.textContent = "Message sent. Thanks for getting in touch!";
  } catch {
    statusMessage.textContent = "Couldn’t send your message. Please try again or email me directly.";
  } finally {
    submit.disabled = false;
  }
});
form.hidden = false;

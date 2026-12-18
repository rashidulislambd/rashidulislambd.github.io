"use strict";
/* ===== EDIT YOUR DETAILS HERE ===== */
const CONTACT_EMAIL = "rashidulislamr892@gmail.com";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* Mobile navigation */
const toggle = $(".nav-toggle");
const menu = $("#nav-menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
}
toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); toggle.focus(); }
});
document.addEventListener("click", (e) => { if (!e.target.closest(".nav")) setMenu(false); });

/* Scroll reveal and active menu link */
if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("visible"); reveal.unobserve(en.target); }
  }), { threshold: 0.05 });
  $$(".reveal").forEach((el) => reveal.observe(el));

  const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const id = { techlab: "brands", tech: "videos", process: "why", reviews: "pricing" }[en.target.id] || en.target.id;
    $$("a", menu).forEach((a) => a.hash === "#" + id
      ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main > section").forEach((s) => spy.observe(s));
} else {
  $$(".reveal").forEach((el) => el.classList.add("visible"));
}

/* Project preview */
const dialog = $("#project-dialog");
$$("[data-preview]").forEach((button) => button.addEventListener("click", () => {
  const card = button.closest(".project");
  $("#dialog-thumb").src = $("img", button).src;
  $("#dialog-thumb").alt = $("img", button).alt;
  $("#dialog-title").textContent = $("h3", card).textContent;
  $("#dialog-summary").textContent = $(".summary", card).textContent;
  const source = $(".project-link", card);
  const link = $("#dialog-link");
  link.hidden = false;
  link.href = source.href;
  link.textContent = source.textContent;
  dialog.showModal();
}));
$("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  const r = dialog.getBoundingClientRect();
  const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  if (e.target === dialog && outside) dialog.close();
});

/* Contact form: opens the visitor's email app; no server involved */
const form = $("#contact-form");
form.hidden = false;
let messageText = "";
["name", "message"].forEach((id) => $("#" + id).addEventListener("input", (e) => e.target.setCustomValidity("")));
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = [$("#name"), $("#message")];
  fields.forEach((f) => f.setCustomValidity(f.value.trim() ? "" : "Please fill in this field."));
  if (!form.reportValidity()) return;
  const [name, message] = fields.map((f) => f.value.trim());
  const service = $("#service").value;
  messageText = (service ? `Service: ${service}\n\n` : "") + `${message}\n\nFrom: ${name}`;
  const mail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Website message from " + name)}` +
    `&body=${encodeURIComponent(messageText.replace(/\r?\n/g, "\r\n"))}`;
  const retry = $("#mail-retry");
  retry.href = mail;
  $("#form-status").hidden = false;
  retry.click();
});
$("#copy-message").addEventListener("click", async (e) => {
  try {
    await navigator.clipboard.writeText(messageText);
    e.target.textContent = "message copied";
  } catch {
    e.target.textContent = "copy failed, select the text in the box above";
  }
});

/* Make sure every section shows even if it is never scrolled into view
   (for example in a full-page capture): load lazy images and reveal content after page load. */
window.addEventListener("load", () => {
  $$('img[loading="lazy"]').forEach((img) => { img.loading = "eager"; });
  setTimeout(() => $$(".reveal").forEach((el) => el.classList.add("visible")), 1500);
});

$("#year").textContent = new Date().getFullYear();

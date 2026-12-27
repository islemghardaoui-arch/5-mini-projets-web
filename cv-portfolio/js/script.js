"use strict";

// Sélection des éléments du DOM.
const themeButton = document.querySelector("#theme-toggle");
const backTopButton = document.querySelector("#back-to-top");
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

// Fonctionnalité 1 : activer/désactiver le thème sombre.
themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  const darkIsActive = document.body.classList.contains("dark");
  themeButton.textContent = darkIsActive ? "Mode clair" : "Mode sombre";
  themeButton.setAttribute("aria-pressed", String(darkIsActive));
});

// Fonctionnalité 2 : afficher le bouton retour en haut après défilement.
window.addEventListener("scroll", function () {
  backTopButton.style.display = window.scrollY > 300 ? "block" : "none";
});
backTopButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Animation simple des compétences au chargement.
document.querySelectorAll(".skill-track span").forEach(function (bar) {
  bar.style.width = bar.dataset.level + "%";
});

// Validation côté client du formulaire de contact.
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.querySelector("#nom").value.trim();
  const email = document.querySelector("#email").value.trim();
  const message = document.querySelector("#message").value.trim();

  if (name === "" || email === "" || message === "") {
    formMessage.textContent = "Veuillez remplir tous les champs.";
    formMessage.className = "form-message error";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formMessage.textContent = "Veuillez saisir une adresse e-mail valide.";
    formMessage.className = "form-message error";
    return;
  }
  formMessage.textContent = "Formulaire validé. Cette démonstration n'envoie pas réellement d'e-mail.";
  formMessage.className = "form-message success";
  contactForm.reset();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

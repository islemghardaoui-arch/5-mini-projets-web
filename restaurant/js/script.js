"use strict";

const menuToggle = document.querySelector("#menu-toggle");
const navList = document.querySelector("#nav-list");

// Menu hamburger : ouverture et fermeture sur petit écran.
menuToggle.addEventListener("click", function () {
  const isOpen = navList.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
});

// Fermer le menu après le choix d'un lien.
navList.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navList.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Validation du formulaire de réservation côté client.
const bookingForm = document.querySelector("#booking-form");
const bookingMessage = document.querySelector("#booking-message");
const dateField = document.querySelector("#booking-date");
dateField.min = new Date().toISOString().split("T")[0];

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.querySelector("#booking-name").value.trim();
  const date = dateField.value;
  const people = Number(document.querySelector("#booking-people").value);

  if (name === "" || date === "" || !Number.isInteger(people) || people < 1 || people > 20) {
    bookingMessage.textContent = "Vérifiez le nom, la date et le nombre de personnes (1 à 20).";
    bookingMessage.className = "error";
    return;
  }
  if (date < dateField.min) {
    bookingMessage.textContent = "La date doit être aujourd'hui ou une date ultérieure.";
    bookingMessage.className = "error";
    return;
  }
  bookingMessage.textContent = "Demande validée pour " + name + ", le " + date + ", pour " + people + " personne(s). Démonstration sans envoi serveur.";
  bookingMessage.className = "success";
  bookingForm.reset();
  dateField.min = new Date().toISOString().split("T")[0];
});

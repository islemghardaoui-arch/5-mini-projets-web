"use strict";

// Les unités et facteurs sont des données du convertisseur.
// Longueur et masse sont ramenées à une unité de base (mètre et kilogramme).
const units = {
  length: {
    m: { label: "Mètre (m)", factor: 1 },
    km: { label: "Kilomètre (km)", factor: 1000 },
    cm: { label: "Centimètre (cm)", factor: 0.01 },
    mm: { label: "Millimètre (mm)", factor: 0.001 }
  },
  mass: {
    kg: { label: "Kilogramme (kg)", factor: 1 },
    g: { label: "Gramme (g)", factor: 0.001 },
    mg: { label: "Milligramme (mg)", factor: 0.000001 },
    t: { label: "Tonne (t)", factor: 1000 }
  },
  temperature: {
    C: { label: "Celsius (°C)" },
    F: { label: "Fahrenheit (°F)" },
    K: { label: "Kelvin (K)" }
  }
};

const categorySelect = document.querySelector("#category");
const fromSelect = document.querySelector("#from-unit");
const toSelect = document.querySelector("#to-unit");
const valueInput = document.querySelector("#value");
const resultOutput = document.querySelector("#result");
const errorMessage = document.querySelector("#error-message");
const converterForm = document.querySelector("#converter-form");
const swapButton = document.querySelector("#swap-button");

function fillUnits() {
  const category = categorySelect.value;
  fromSelect.innerHTML = "";
  toSelect.innerHTML = "";

  Object.entries(units[category]).forEach(function ([key, unit]) {
    const optionFrom = document.createElement("option");
    optionFrom.value = key;
    optionFrom.textContent = unit.label;
    const optionTo = optionFrom.cloneNode(true);
    fromSelect.appendChild(optionFrom);
    toSelect.appendChild(optionTo);
  });
  if (toSelect.options.length > 1) toSelect.selectedIndex = 1;
  resultOutput.textContent = "Le résultat apparaîtra ici.";
  errorMessage.textContent = "";
}

function toBase(value, unit, category) {
  if (category === "temperature") {
    if (unit === "C") return value + 273.15;
    if (unit === "F") return (value - 32) * 5 / 9 + 273.15;
    return value;
  }
  return value * units[category][unit].factor;
}

function fromBase(value, unit, category) {
  if (category === "temperature") {
    if (unit === "C") return value - 273.15;
    if (unit === "F") return (value - 273.15) * 9 / 5 + 32;
    return value;
  }
  return value / units[category][unit].factor;
}

function convertValue() {
  const value = Number(valueInput.value);
  const category = categorySelect.value;
  const fromUnit = fromSelect.value;
  const toUnit = toSelect.value;

  if (valueInput.value.trim() === "" || !Number.isFinite(value)) {
    errorMessage.textContent = "Saisissez une valeur numérique valide.";
    resultOutput.textContent = "—";
    return;
  }
  if (category === "temperature" && value < -273.15 && (fromUnit === "C" || fromUnit === "F")) {
    errorMessage.textContent = "La valeur est inférieure au zéro absolu.";
    resultOutput.textContent = "—";
    return;
  }

  const baseValue = toBase(value, fromUnit, category);
  const convertedValue = fromBase(baseValue, toUnit, category);
  const rounded = Number(convertedValue.toFixed(4));
  const fromLabel = units[category][fromUnit].label;
  const toLabel = units[category][toUnit].label;
  resultOutput.textContent = value + " " + fromLabel + " = " + rounded + " " + toLabel;
  errorMessage.textContent = "";
}

categorySelect.addEventListener("change", fillUnits);
converterForm.addEventListener("submit", function (event) {
  event.preventDefault();
  convertValue();
});
swapButton.addEventListener("click", function () {
  const oldFrom = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = oldFrom;
  if (valueInput.value.trim() !== "") convertValue();
});

fillUnits();

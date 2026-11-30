// Suchleiste: Dropdown mit Vorschlägen + Auswertung des Formulars.

import "./searchBar.css";

// Alle bekannten Städte (klein geschrieben) – für die Prüfung beim Absenden
let knownCities = [];

// ---------- Dropdown mit Vorschlägen ----------
// input     = das Eingabefeld
// cityNames = Liste aller Städtenamen
// onSelect  = wird aufgerufen, wenn eine Stadt ausgewählt wird
export function autocomplete(input, cityNames, onSelect = () => {}) {
  const names = [...new Set(cityNames)]; // doppelte Namen entfernen
  knownCities = names.map((name) => name.toLowerCase());
  let activeIndex = -1;                  // markierter Eintrag (-1 = keiner)

  // Die Liste unter dem Eingabefeld
  const list = document.createElement("ul");
  list.className = "autocomplete-items";
  list.hidden = true;
  input.after(list);

  // 1. Beim Tippen: passende Städte suchen (max. 8)
  input.addEventListener("input", () => {
    const text = input.value.trim().toLowerCase();
    const matches = text
      ? names.filter((name) => name.toLowerCase().startsWith(text)).slice(0, 8)
      : [];
    showList(matches);
  });

  // 2. Tastatur: Pfeil hoch/runter markiert, Enter wählt aus
  input.addEventListener("keydown", (event) => {
    const items = list.querySelectorAll("li");
    if (list.hidden) return;

    if (event.key === "ArrowDown") {
      activeIndex = (activeIndex + 1) % items.length;
    } else if (event.key === "ArrowUp") {
      activeIndex = (activeIndex - 1 + items.length) % items.length;
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault(); // Formular noch nicht abschicken
      selectCity(items[activeIndex].textContent);
      return;
    } else {
      return;
    }

    event.preventDefault();
    items.forEach((item, i) => item.classList.toggle("active", i === activeIndex));
  });

  // 3. Klick irgendwo anders schließt die Liste
  document.addEventListener("click", (event) => {
    if (event.target !== input) hideList();
  });

  function showList(matches) {
    list.innerHTML = "";
    activeIndex = -1;

    for (const name of matches) {
      const item = document.createElement("li");
      item.textContent = name;
      item.addEventListener("click", () => selectCity(name));
      list.append(item);
    }

    list.hidden = matches.length === 0;
  }

  function selectCity(name) {
    input.value = name;
    hideList();
    onSelect(name);
  }

  function hideList() {
    list.hidden = true;
    activeIndex = -1;
  }
}

// ---------- Formular abschicken ----------
// Liest die Stadt aus und prüft sie (Validierung):
//   1. Ist das Feld leer?
//   2. Gibt es die Stadt in der Liste?
export function getValueFromForm(onSubmit = (city) => console.log(city)) {
  const form = document.getElementById("cityForm");
  const input = document.getElementById("myInput");
  const feedback = document.getElementById("searchFeedback");

  // Hinweis verschwindet, sobald man weitertippt
  input.addEventListener("input", () => {
    feedback.textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Seite nicht neu laden
    const city = input.value.trim();

    if (city === "") {
      feedback.textContent = "Bitte gib einen Städtenamen ein.";
      return;
    }

    if (!knownCities.includes(city.toLowerCase())) {
      feedback.textContent = "Stadt nicht gefunden. Bitte wähle einen Vorschlag aus der Liste.";
      return;
    }

    feedback.textContent = "";
    input.value = "";
    onSubmit(city);
  });
}

// Button: erzeugt einen Button mit Text und Klick-Funktion.
// Wird z. B. von der Slideshow und der Wetterkarte benutzt.
//
//   createButton("Weiter", () => console.log("geklickt"));

import "./button.css";

export function createButton(text, onClick, className = "btn") {
  const button = document.createElement("button");
  button.type = "button"; // sonst würde er ein Formular abschicken
  button.className = className;
  button.textContent = text;
  button.addEventListener("click", onClick);
  return button;
}

// Slideshow: zeigt immer eine Folie, wechselt alle 5 Sekunden automatisch.
// Mit den Pfeil-Buttons oder den Punkten kann man selbst blättern.
//
//   const slideshow = createSlideshow(document.getElementById("slideshow"));
//   slideshow.setSlides([{ title: "Berlin", value: "7 °C", text: "..." }]);

import "./slideshow.css";
import { createButton } from "./button.js";

export function createSlideshow(element) {
  let current = 0; // Nummer der sichtbaren Folie

  // Aufbau: Folien, zwei Pfeil-Buttons, Punkte
  const slidesBox = document.createElement("div");
  const dotsBox = document.createElement("div");
  dotsBox.className = "dots";

  const prev = createButton("‹", () => showSlide(current - 1), "slide-btn prev");
  const next = createButton("›", () => showSlide(current + 1), "slide-btn next");
  element.append(slidesBox, prev, next, dotsBox);

  setInterval(() => showSlide(current + 1), 5000);

  // Neue Folien einsetzen
  function setSlides(slides) {
    slidesBox.innerHTML = "";
    dotsBox.innerHTML = "";

    slides.forEach((slide, i) => {
      const div = document.createElement("div");
      div.className = "slide";
      div.append(createText("h3", slide.title));
      if (slide.value) div.append(createText("p", slide.value, "slide-value"));
      div.append(createText("p", slide.text));
      slidesBox.append(div);

      dotsBox.append(createButton("", () => showSlide(i), "dot"));
    });

    showSlide(0);
  }

  // Erzeugt ein Element mit Text. textContent ist sicherer als innerHTML,
  // weil der Text nie als HTML-Code ausgeführt wird.
  function createText(tag, text, className = "") {
    const element = document.createElement(tag);
    element.textContent = text;
    element.className = className;
    return element;
  }

  // Folie Nummer "index" zeigen, alle anderen ausblenden
  function showSlide(index) {
    const slides = slidesBox.children;
    const dots = dotsBox.children;
    if (slides.length === 0) return;

    // Nach der letzten Folie wieder bei der ersten anfangen (und umgekehrt)
    current = (index + slides.length) % slides.length;

    for (let i = 0; i < slides.length; i++) {
      slides[i].classList.toggle("active", i === current);
      dots[i].classList.toggle("active", i === current);
    }
  }

  return { setSlides };
}

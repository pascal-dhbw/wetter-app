// Hintergrund: wählt das Bild passend zu Tageszeit und Wetter.
// Mögliche Werte: "day-clear", "day-rain", "night-clear", "night-rain"
// (kommen aus WeatherData.backgroundKey() im Model).

import "./background.css";

export function setBackground(key) {
  // Ohne Wetterdaten entscheidet die Uhrzeit (6–20 Uhr = Tag)
  if (!key) {
    const hour = new Date().getHours();
    key = hour >= 6 && hour < 20 ? "day-clear" : "night-clear";
  }

  // Das CSS wählt anhand von data-bg das passende Bild
  document.body.dataset.bg = key;
}

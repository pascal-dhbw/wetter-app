// Wetter-Grid: sechs Kacheln (2x3) mit den Wetterwerten einer Stadt.

import "./weatherGrid.css";

// Die sechs Kacheln: id, Symbol und Überschrift
const tiles = [
  { id: "city", icon: "📍", label: "Stadt" },
  { id: "temperature", icon: "🌡️", label: "Temperatur" },
  { id: "humidity", icon: "💧", label: "Luftfeuchte" },
  { id: "wind", icon: "💨", label: "Wind" },
  { id: "precipitation", icon: "🌧️", label: "Niederschlag" },
  { id: "pressure", icon: "🧭", label: "Luftdruck" },
];

// Kacheln einmalig ins Grid schreiben (Werte zuerst leer: "–")
export function createWeatherGrid(element) {
  element.innerHTML = tiles
    .map((tile) => `
      <div class="tile">
        <span class="tile-icon">${tile.icon}</span>
        <h2>${tile.label}</h2>
        <p id="${tile.id}" class="tile-value">–</p>
      </div>`)
    .join("");
}

// Werte aus einem WeatherData-Objekt (model/weatherModel.js) eintragen
export function showWeather(weather) {
  setValue("city", weather.city);
  setValue("temperature", weather.temperatureText());
  setValue("humidity", weather.humidityText());
  setValue("wind", weather.windText());
  setValue("precipitation", weather.precipitationText());
  setValue("pressure", weather.pressureText());
}

// Alle Werte zurück auf "–" setzen
export function clearWeather() {
  for (const tile of tiles) {
    setValue(tile.id, "–");
  }
}

function setValue(id, text) {
  document.getElementById(id).textContent = text;
}

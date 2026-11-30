export function getValueFromForm(onSubmit) {
    const inputElement = document.getElementById("myInput");

    inputElement.addEventListener("input", () => {
        inputElement.setCustomValidity("");
    })
    document.getElementById("cityForm").addEventListener("submit", (event) => {event.preventDefault()
    const city = document.getElementById("myInput").value.trim();

   const isValid = onSubmit(city);
   if(isValid){inputElement.value = "" }
   else 
    { 
    inputElement.setCustomValidity("Bitte wählen Sie eine gültige Stadt aus der Dropdown-Liste.");
    inputElement.reportValidity();
    }
    }
    
// VIEW-Schnittstelle: Über diese Datei spricht der Controller mit der View.
// Die eigentlichen Bausteine liegen in components/ – hier werden sie nur
// zusammengesteckt. Die View holt selbst keine Daten.

import { initRouter, goToPage } from "./components/router.js";
import { createSlideshow } from "./components/slideshow.js";
import { createWeatherGrid, showWeather, clearWeather } from "./components/weatherGrid.js";
import { createWeatherMap } from "./components/weatherMap.js";
import { setBackground } from "./components/background.js";

// Diese Funktion nutzt der Controller direkt
export { getValueFromForm } from "./components/searchBar.js";

// Folien der Startseite, solange keine Wetterdaten da sind
const introSlides = [
  { title: "Stadt suchen", text: "Tippe oben einen Ortsnamen ein und wähle ihn aus der Liste." },
  { title: "Alles auf einen Blick", value: "6 Werte", text: "Ort, Temperatur, Luftfeuchte, Wind, Niederschlag, Luftdruck." },
  { title: "Interaktive Karte", text: "Regenradar und Unwetterwarnungen für ganz Deutschland." },
];

let slideshow;
let weatherMap;
let weatherBackground = null; // Hintergrund der zuletzt gesuchten Stadt

// Startet die View: Slideshow, Grid, Karte und Seitenwechsel
export function initView() {
  slideshow = createSlideshow(document.getElementById("slideshow"));
  slideshow.setSlides(introSlides);

  createWeatherGrid(document.getElementById("weatherGrid"));
  weatherMap = createWeatherMap(document.getElementById("weatherMap"));

  initRouter((page) => {
    // Wetterseite: Hintergrund nach Wetter, sonst nach Uhrzeit
    setBackground(page === "wetter" ? weatherBackground : null);

    // Die Karte muss ihre Größe neu messen, wenn sie sichtbar wird
    if (page === "karte") weatherMap.refresh();
  });
}

// Ladeanzeige, während der Controller Daten holt
export function showWeatherLoading(city) {
  goToPage("wetter");
  setStatus(`Lade Wetterdaten für ${city} …`);
}

// Zeigt ein WeatherData-Objekt (aus model/weatherModel.js) an
export function renderWeather(weather) {
  showWeather(weather);
  setStatus(weather.isDay ? "Tag" : "Nacht");

  weatherBackground = weather.backgroundKey();
  setBackground(weatherBackground);
  goToPage("wetter");
}

// Fehlermeldung, z. B. wenn es für die Stadt keine Daten gibt
export function showWeatherError(message) {
  goToPage("wetter");
  clearWeather();
  setStatus(message);
}

// Füllt die Slideshow der Startseite mit mehreren Städten
export function showWeatherSlides(weatherList) {
  slideshow.setSlides(
    weatherList.map((weather) => ({
      title: weather.city,
      value: weather.temperatureText(),
      text: `Wind ${weather.windText()}`,
    }))
  );
}

function setStatus(text) {
  document.getElementById("weatherStatus").textContent = text;
}

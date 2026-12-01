// CONTROLLER: Verbindet Server-Daten (SQLite & DWD-API), Model und View.

import { WeatherData } from "../model/weatherModel.js";
import { autocomplete } from "../view/autocomplete.js";
import {
  getValueFromForm,
  renderWeather,
  showWeatherLoading,
  showWeatherError,
} from "../view/weatherView.js";

/**
 * Startet den Controller im Browser, nachdem initView() das DOM aufgebaut hat.
 *
 * @param {{
 *   getCities: () => Promise<string[]>,
 *   getWeatherByCity: (payload: { data: string }) => Promise<object>
 * }} api
 */
export async function initController({ getCities, getWeatherByCity }) {
  try {
    // 1. Alle verfügbaren Städtenamen vom Server (SQLite) laden
    const cityNames = await getCities();

    // 2. Autocomplete-Dropdown für das Eingabefeld initialisieren
    const inputElement = document.getElementById("myInput");
    autocomplete(inputElement, cityNames);

    // 3. Formular-Submit abfangen und Wetterdaten inkl. Koordinaten laden
    getValueFromForm(async (city) => {
      showWeatherLoading(city);

      try {
        // Server Function aufrufen (holt Station-ID, Koordinaten, DWD-JSON & parst es)
        const weatherDto = await getWeatherByCity({ data: city });

        // Aus dem serialisierten JSON wieder eine echte WeatherData-Instanz bauen,
        // damit alle Formatierungs-Methoden (temperatureText(), backgroundKey(), ...) verfügbar sind
        const weather = new WeatherData(weatherDto);

        // Ergebnis in der View anzeigen (Grid, Status & Hintergrund-SVG)
        renderWeather(weather);
      } catch (error) {
        console.error("Fehler beim Laden der Wetterdaten:", error);
        showWeatherError(
          error instanceof Error
            ? error.message
            : `Keine Wetterdaten für "${city}" verfügbar.`
        );
      }
    });
  } catch (error) {
    console.error("Fehler beim Initialisieren des Controllers:", error);
    showWeatherError("Städteliste konnte nicht vom Server geladen werden.");
  }
}

import { fetchStationsCsv, parseStationsCsv, findStationIdByCity, cityNamesIncludesCity } from "../model/weatherService.js";
import { autocomplete } from "../view/autocomplete.js";
import { getValueFromForm } from "../view/weatherView.js";
import { fetchWeatherData } from "../model/dwd_api.js";
import { parseJSON } from "../model/weatherMapper.js";

document.addEventListener("DOMContentLoaded", async () => {
  // 1. CSV laden
  const csvText = await fetchStationsCsv();
  // 2. Text in Objekt-Array umwandeln
  const stations = parseStationsCsv(csvText);
  // 3. Array nur mit Städtenamen erzeugen
  const cityNames = [...new Set(stations.map(station => station.city))];

  // 4. Autocomplete starten:
  const inputElement = document.getElementById("myInput");
  autocomplete(inputElement, cityNames);

  // 5. Wert aus Form auslesen
  getValueFromForm((city) => {
    if (cityNamesIncludesCity(cityNames, city)) {
      const station = findStationIdByCity(city, stations);

      fetchWeatherData(station.station_id)
        .then((weather_data) => parseJSON(weather_data, station))
        .then((weather) => {
          console.log(weather);
        })
        .catch((error) => {
          console.error("Fehler beim Laden der Wetterdaten:", error);
        });

      return true;
    }
    return false;
  });
});


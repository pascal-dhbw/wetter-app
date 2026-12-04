import { WeatherData } from "./weatherModel.js";

/** 
* Teilt alle Werte durch 10, z.B. temp = 100 = 10°C
* Der DWD kodiert fehlende Sensorwerte mit dem Platzhalter 32767. (Maximalwert 16-Bit Integer)
* 
* @param {number} raw
*/
function normalizeValue(raw) 
{
    if(raw === null || raw === undefined || raw === 32767 || typeof raw !== "number") {
        return null;
    }

    return raw / 10;
}


/**
 * Extrahiert die aktuellen Wetterdaten aus der DWD-Vorhersageantwort
 * und überführt sie in ein einheitliches WeatherData-Objekt
 * 
 * @param {object} weather_data - Roh-JSON der DWD-API 
 * @param {{stationId: string, city: string, icao: string | null}} station
 * @param {{latitude: number | null, longitude: number | null} | null} coords 
 * @returns {WeatherData}
 */

export function parseJSON (weather_data, station, coords) 
{
    console.log(station.stationId, weather_data);
    const stationData = weather_data?.[station.stationId];

    if (!stationData || !stationData.forecast1) {
    throw new Error(`Keine aktuellen Vorhersagedaten für Station ${station.stationId} verfügbar.`);
}
    // Passenden Stunden-Index im Vorhersage-Array anhand des Start-Zeitstempels (start)
    // und der Schrittweite (timeStep in ms) für die aktuelle Uhrzeit bestimmen
    const now = Date.now();
    const f1 = stationData.forecast1;
    const rawIndex = Math.floor((now - f1.start) / f1.timeStep);
    const currentIndex = Math.max(0, Math.min(rawIndex, f1.temperature.length - 1));
    
    const stationId = station.stationId;
    const city = station.city;
    const icao = station.icao;
    const latitude = coords?.latitude ?? null;
    const longitude = coords?.longitude ?? null;
    const temperature = normalizeValue(f1.temperature[currentIndex]);
    const humidity = normalizeValue(f1.humidity?.[currentIndex]);
    
    // Fallback auf den Tageswert (days[0]), falls die Station keine stündlichen Wind und Niederschlagsdaten liefert
    const windSpeed = normalizeValue(f1.windSpeed?.[currentIndex]) ?? normalizeValue(stationData.days?.[0]?.windSpeed);
    const precipitation = normalizeValue(f1.precipitationTotal?.[currentIndex]) ?? normalizeValue(stationData.days?.[0]?.precipitation);
    
    const pressure = normalizeValue(f1.surfacePressure?.[currentIndex]);
    const isDay = f1.isDay?.[currentIndex] ?? true;
    const updatedAt = new Date(f1.start).toLocaleString("de-DE");
   
    return new WeatherData({
        stationId,
        city,
        icao,
        latitude,
        longitude,
        temperature,
        humidity,
        windSpeed,
        precipitation,
        pressure,
        isDay,
        updatedAt
    });

}
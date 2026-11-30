
/**
 * Ruft die erweiterten Vorhersagedaten für eine DWD-Wetterstation direkt
 * über die offene Warnwetter-API ab (wird serverseitig ausgeführt).
 * 
 * @param {string} stationId - Eindeutige DWD/WMO-Kennung der Station
 * @returns {Promise<object>} Rohes Vorhersage-JSON der DWD-API 
 */

export async function fetchWeatherData(stationId) {
  try {
    if (!stationId || typeof stationId !== "string") {
      throw new Error("Bitte eine gültige Station-ID übergeben.");
    }

    //Direkter Abruf vom DWD-Endpunkt (auf dem Server ohne CORS-Einschränkungen)
  const response = await fetch(`https://app-prod-ws.warnwetter.de/v30/stationOverviewExtended?stationIds=${stationId}`);
  
    if (!response.ok) {
      throw new Error(`HTTP-Fehler! Status: ${response.status}`);
    }
    const data = await response.json();
    // Gibt den Status und das formatierte JSON im Terminal aus
    console.log(`Status-Code: ${response.status}`);
    return data;

  } catch (error) {
    console.error("Fehler: ", error.message);
    if (error.cause) {
      console.error("Ursache (Details):", error.cause);
    }
    throw error;
  }
}






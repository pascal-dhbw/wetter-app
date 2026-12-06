const show = (value, unit, digits = 1) =>
  value === null ? "–" : `${value.toFixed(digits)} ${unit}`;

// Die sechs Variablen der GUI: Stadt, Celsius, Luftfeuchte, Wind,
// Niederschlag, Luftdruck (= 2x3 Grid)
export class WeatherData {
  constructor({ stationId, city, icao, latitude, longitude, temperature, humidity, windSpeed,
                precipitation, pressure, isDay, updatedAt }) {
    this.stationId = stationId;
    this.city = city;                   // Stadt
    this.icao = icao;                   // ICAO  
    this.latitude = latitude;           // Breitengrad
    this.longitude = longitude;         // Längengrad
    this.temperature = temperature;     // Celsius, °C
    this.humidity = humidity;           // Luftfeuchte, %
    this.windSpeed = windSpeed;         // Wind, km/h
    this.precipitation = precipitation; // Niederschlag, mm
    this.pressure = pressure;           // Luftdruck, hPa
    this.isDay = isDay;                 // true = Tag, false = Nacht
    this.updatedAt = updatedAt;         // Formatierter Zeitstempel (String)
  }

  // Aufbereitete Texte für die Kacheln der View
  temperatureText()   { return show(this.temperature, "°C"); }
  humidityText()      { return show(this.humidity, "%", 0); }
  windText()          { return show(this.windSpeed, "km/h"); }
  precipitationText() { return show(this.precipitation, "mm"); }
  pressureText()      { return show(this.pressure, "hPa", 0); }

  // Schlüssel für das Hintergrundbild (Tageszeit + Wetter),
  // z. B. "night-rain" -> die View wählt dazu das passende Bild.
  backgroundKey() {
    const time = this.isDay ? "day" : "night";
    let sky = this.precipitation > 0 ? "rain" : "clear";
    if(this.temperatur !== null && this.temperature <= 0) sky = "snow";
    return `${time}-${sky}`;
  }

  
}







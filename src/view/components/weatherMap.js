// Wetterkarte: interaktive Deutschlandkarte mit dem npm-Paket "leaflet".
// Grundkarte: OpenStreetMap. Darüber eine Wetter-Ebene vom DWD:
// Regenradar oder Unwetterwarnungen – umschaltbar mit Buttons.

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./weatherMap.css";
import { createButton } from "./button.js";

const DWD_MAP_SERVER = "https://maps.dwd.de/geoserver/dwd/wms";

// Wetter-Ebenen, die man auswählen kann
const weatherLayers = [
  { name: "Regenradar", layer: "dwd:Niederschlagsradar" },
  { name: "Unwetterwarnungen", layer: "dwd:Warnungen_Landkreise" },
];

export function createWeatherMap(element) {
  // Aufbau: Button-Leiste oben, Karte darunter
  const toolbar = document.createElement("div");
  toolbar.className = "map-toolbar";
  const mapBox = document.createElement("div");
  mapBox.className = "map";
  element.append(toolbar, mapBox);

  // Karte erstellen: Mittelpunkt Deutschland, Zoomstufe 6
  const map = L.map(mapBox).setView([51.2, 10.4], 6);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "© OpenStreetMap",
  }).addTo(map);

  // Für jede Wetter-Ebene: Kartenebene + Button
  let activeLayer = null;

  for (const item of weatherLayers) {
    const layer = L.tileLayer.wms(DWD_MAP_SERVER, {
      layers: item.layer,
      format: "image/png",
      transparent: true,
      opacity: 0.7,
      attribution: "© DWD",
    });

    const button = createButton(item.name, () => showLayer(layer, button), "btn btn-toggle");
    toolbar.append(button);

    // Die erste Ebene (Regenradar) ist am Anfang eingeschaltet
    if (!activeLayer) showLayer(layer, button);
  }

  // Eine Ebene einblenden, die vorherige ausblenden
  function showLayer(layer, button) {
    if (activeLayer) map.removeLayer(activeLayer);
    layer.addTo(map);
    activeLayer = layer;

    toolbar.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
  }

  // Wenn die Karte vorher unsichtbar war, muss sie ihre Größe neu messen
  function refresh() {
    map.invalidateSize();
  }

  return { refresh };
}

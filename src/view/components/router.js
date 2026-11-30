// Router: zeigt je nach Adresse die passende Seite.
//   #/        -> Startseite
//   #/wetter  -> Wetteransicht
//   #/karte   -> Wetterkarte

const pages = ["start", "wetter", "karte"];

// Name der aktuellen Seite, z. B. "#/karte" -> "karte"
export function currentPage() {
  const name = location.hash.replace("#/", "");
  return pages.includes(name) ? name : "start";
}

// Zu einer Seite wechseln, z. B. goToPage("wetter")
export function goToPage(page) {
  location.hash = page === "start" ? "#/" : `#/${page}`;
}

// Startet den Router. onChange wird bei jedem Seitenwechsel aufgerufen.
export function initRouter(onChange) {
  function showCurrentPage() {
    const page = currentPage();

    // Nur die aktuelle Seite anzeigen und ihren Menüpunkt markieren
    for (const name of pages) {
      document.getElementById(`page-${name}`).hidden = name !== page;
      document.getElementById(`nav-${name}`).classList.toggle("active", name === page);
    }

    window.scrollTo(0, 0);
    onChange(page);
  }

  window.addEventListener("hashchange", showCurrentPage);
  showCurrentPage();
}

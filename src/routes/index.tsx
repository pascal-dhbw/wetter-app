import { useEffect } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { getCitiesServerFn, getWeatherByCityServerFn } from '../server/weather'
import '../view/base.css'
import '../view/main.css'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  useEffect(() => {
    let cancelled = false

    async function startApp() {
      const [{ initView }, { initController }] = await Promise.all([
        import('../view/weatherView.js'),
        import('../controller/app.js'),
      ])

      if (cancelled) return

      initView()
      await initController({
        getCities: getCitiesServerFn,
        getWeatherByCity: getWeatherByCityServerFn,
      })
    }

    startApp()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <>
      <div className="background"></div>

      <header className="topbar">
        <a className="brand" href="#/">⛅ Wetter-App</a>

        <nav className="nav">
          <a href="#/" id="nav-start">Start</a>
          <a href="#/wetter" id="nav-wetter">Wetter</a>
          <a href="#/karte" id="nav-karte">Karte</a>
        </nav>

        <form id="cityForm" className="search" autoComplete="off">
          <div className="autocomplete">
            <input id="myInput" type="text" placeholder="Städtename eingeben …" />
          </div>
          <button type="submit" className="btn">Suchen</button>
          <p id="searchFeedback" className="search-feedback"></p>
        </form>
      </header>

      <main>
        <section id="page-start" className="page page-start">
          <div className="hero">
            <p className="eyebrow">Daten vom Deutschen Wetterdienst</p>
            <h1>Das Wetter in deiner Stadt</h1>
            <p className="lead">
              Gib oben einen Städtenamen ein und sieh Temperatur, Luftfeuchte,
              Wind, Niederschlag und Luftdruck. Auf der Karte siehst du
              Regenradar und Unwetterwarnungen für ganz Deutschland.
            </p>
            <a className="btn btn-large" href="#/karte">Zur Wetterkarte</a>
          </div>

          <div id="slideshow" className="slideshow"></div>
        </section>

        <section id="page-wetter" className="page" hidden>
          <h1>Aktuelles Wetter</h1>
          <p id="weatherStatus" className="status">Noch keine Stadt gewählt. Nutze die Suche oben.</p>

          <div id="weatherGrid" className="weather-grid"></div>
        </section>

        <section id="page-karte" className="page" hidden>
          <h1>Wetterkarte</h1>
          <p className="status">Verschieben und zoomen mit Maus oder Finger. Oben wählst du die Ebene.</p>

          <div id="weatherMap"></div>
        </section>
      </main>

      <footer className="footer">Wetterdaten: Deutscher Wetterdienst <br/>© Pascal Lieb, Layth Alaboud, Sophia Studinger, Jimmy Duong</footer>
    </>
  )
}

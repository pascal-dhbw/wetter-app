/* Skript um Textdatei mit Wetterstationskennung einmalig
in SQLite Datenbank zu importieren
*/

import fs from 'node:fs';
import { db } from './index.ts';
import { stations } from './schema.ts';

// Datei stations1.csv auslesen, in welcher alle Wetterstationen stehen
const text = fs.readFileSync('data/stations1.csv', 'utf-8');
let lines = text.split(/\r?\n/).slice(1);

lines = lines.filter(line => line.trim() !== '');

const parsedStations = [];
lines.forEach(line => {
    const [rawId, rawIcao, rawCity, rawLatitude, rawLongitude] = line.split(';');
    if(!rawId || rawId.trim() === '' || !rawCity || rawCity.trim() === '') return;

    const station = {
        stationId: rawId.trim(),
        icao: rawIcao?.trim() === '----' ? null : rawIcao?.trim(),
        city: rawCity.trim(),
        latitude: parseFloat(rawLatitude?.trim()),
        longitude: parseFloat(rawLongitude?.trim())
    };

    parsedStations.push(station);


});

async function seed(){
await db.insert(stations).values(parsedStations).onConflictDoNothing();
console.log(parsedStations.length + ' Stationen importiert!');
}

seed();
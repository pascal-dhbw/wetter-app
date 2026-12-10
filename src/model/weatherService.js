import { db } from '../db/index.ts';
import { stations } from '../db/schema.ts';
import { like, eq, and, between } from 'drizzle-orm';

/**
 * 
 * @param {string} city - Der ausgewählte Stadtname (z.B. "FREIBURG")
 * @returns {Promise<string | null>} - Die gefunde stationId oder null
 */
export async function findStationIdByCity(city) {

// Station-ID anhand des exakten Stadtnamens aus SQLite abrufen

try
{
  const matches = await db.select({stationId: stations.stationId })
  .from(stations)
  .where(like(stations.city, city.trim()))
  .limit(1);
  
  return matches[0]?.stationId ?? null;
}

catch(err) {console.error("Fehler: ",err.message);
  return null;
}
}
/**
 * 
 * @returns {Promise<string[]>} - Liste aller Städte
 */
export async function getAllCities() 
{
  const matches = await db.selectDistinct({city: stations.city})
  .from(stations)
  .where(
    and(
      between(stations.latitude, 47.2, 55.1),
      between(stations.longitude, 5.8, 15.1)
    )
  );

  return matches.map((row) => row.city);
}

export async function findCoordinatesById(id) 
{

  const matches = await db.select({latitude: stations.latitude, longitude: stations.longitude})
  .from(stations)
  .where(eq(stations.stationId, id));

  return matches[0] ?? null 
}



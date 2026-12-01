import { createServerFn } from '@tanstack/react-start'
import { getAllCities, findStationIdByCity, findCoordinatesById } from '../model/weatherService.js'
import { fetchWeatherData } from '../model/dwd_api.js'
import { parseJSON } from '../model/weatherMapper.js'

export const getCitiesServerFn = createServerFn({method: 'GET' }).handler(
    async () => {
        return await getAllCities()
    }
)

export const getWeatherByCityServerFn = createServerFn({method: 'GET'})
.validator((city: string) => {
    if(!city || typeof city !== 'string' || !city.trim()) {
        throw new Error('Bitte einen gültigen Städtenamen übergeben.')

    }
    return city.trim();
})
.handler(async ({data: city}) => {
const stationId = await findStationIdByCity(city);
if (!stationId) {
      throw new Error(`Keine Wetterstation für "${city}" gefunden.`)
    }
const coords = await findCoordinatesById(stationId);
const rawJSON = await fetchWeatherData(stationId);
const weatherData = parseJSON(rawJSON, {stationId, city, icao: null }, coords,)

return { ...weatherData }


})
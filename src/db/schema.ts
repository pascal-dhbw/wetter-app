import { sqliteTable, integer, text, real } from 'drizzle-orm/sqlite-core'

export const stations = sqliteTable('stations', {
  id: integer({ mode: 'number' }).primaryKey({
    autoIncrement: true,
  }),
  city: text().notNull(),
  stationId: text('station_id').notNull().unique(),
  icao: text(),
  latitude: real(),
  longitude: real()
})
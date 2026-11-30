import 'server-only'
import { createClient, type Client, type InValue } from '@libsql/client'
import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { env } from './env'

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE,
    token_hash TEXT NOT NULL,
    service_slug TEXT NOT NULL,
    service_name TEXT NOT NULL,
    date TEXT NOT NULL,
    start_min INTEGER NOT NULL,
    end_min INTEGER NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    location TEXT NOT NULL DEFAULT 'estudio',
    address TEXT,
    event_type TEXT,
    people INTEGER NOT NULL DEFAULT 1,
    notes TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    admin_notes TEXT,
    source TEXT NOT NULL DEFAULT 'web',
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    cancelled_at TEXT,
    cancelled_by TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_bookings_date ON bookings(date, status)`,
  `CREATE INDEX IF NOT EXISTS idx_bookings_created ON bookings(created_at)`,
  `CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS blocks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    start_min INTEGER,
    end_min INTEGER,
    reason TEXT,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_blocks_date ON blocks(date)`,
  `CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  )`,
  `CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT,
    rating INTEGER NOT NULL,
    text TEXT NOT NULL,
    service TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_reviews_status ON reviews(status)`,
]

type G = typeof globalThis & { __wbDb?: Client; __wbDbReady?: Promise<void> }
const g = globalThis as G

function client(): Client {
  if (g.__wbDb) return g.__wbDb
  const url = env.databaseUrl
  if (url.startsWith('file:')) {
    const file = url.slice('file:'.length)
    mkdirSync(path.dirname(path.resolve(file)), { recursive: true })
  }
  g.__wbDb = createClient({ url, authToken: env.databaseAuthToken })
  return g.__wbDb
}

/** Devuelve el cliente con el esquema ya migrado. */
export async function db(): Promise<Client> {
  const c = client()
  g.__wbDbReady ??= (async () => {
    if (env.databaseUrl.startsWith('file:')) {
      await c.execute('PRAGMA journal_mode = WAL')
      await c.execute('PRAGMA busy_timeout = 5000')
    }
    await c.batch(SCHEMA, 'write')
  })().catch((e) => {
    g.__wbDbReady = undefined
    throw e
  })
  await g.__wbDbReady
  return c
}

export type Row = Record<string, InValue>
export type { InValue }

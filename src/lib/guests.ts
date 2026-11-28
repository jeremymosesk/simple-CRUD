// src/lib/guests.ts
// Shared guest link model, short-code generator, and Neon PostgreSQL helpers.

import { randomBytes } from 'node:crypto';
import { getDb } from './db';

export interface GuestRecord {
  id: number | string;
  code: string;
  greeting: string;
  name: string;
  guest_quota: number;
  notes?: string;
  created_at: string;
}

const BASE62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

/**
 * Generates a 12-character URL-safe base62 code similar to Viding's `/u/mNs5ix2pdEuM`.
 */
export function generateGuestCode(length = 12): string {
  const bytes = randomBytes(length);
  let result = '';
  for (let i = 0; i < length; i++) {
    result += BASE62[bytes[i] % BASE62.length];
  }
  return result;
}

// In-memory fallback store if DATABASE_URL is absent or unreachable during local dev
const fallbackGuests: GuestRecord[] = [
  {
    id: 'demo-1',
    code: 'mNs5ix2pdEuM',
    greeting: 'Halo',
    name: 'Jeremy & Partner',
    guest_quota: 2,
    notes: 'Contoh tamu undangan',
    created_at: new Date().toISOString(),
  },
];

let tableReady = false;

export async function ensureGuestsTable(): Promise<void> {
  if (tableReady) return;
  const sql = getDb();
  await sql`
    CREATE TABLE IF NOT EXISTS guests (
      id          SERIAL PRIMARY KEY,
      code        VARCHAR(32) UNIQUE NOT NULL,
      greeting    TEXT        NOT NULL DEFAULT 'Halo',
      name        TEXT        NOT NULL,
      guest_quota INTEGER     NOT NULL DEFAULT 2,
      notes       TEXT        NOT NULL DEFAULT '',
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  tableReady = true;
}

export async function listGuests(): Promise<GuestRecord[]> {
  try {
    await ensureGuestsTable();
    const sql = getDb();
    const rows = await sql`
      SELECT id, code, greeting, name, guest_quota, notes, created_at
      FROM guests
      ORDER BY created_at DESC
    `;
    return rows as unknown as GuestRecord[];
  } catch (err) {
    console.error('PostgreSQL listGuests fallback:', err);
    return [...fallbackGuests];
  }
}

export async function findGuestByCode(code: string): Promise<GuestRecord | null> {
  const cleanCode = code.trim();
  if (!cleanCode) return null;

  try {
    await ensureGuestsTable();
    const sql = getDb();
    const rows = await sql`
      SELECT id, code, greeting, name, guest_quota, notes, created_at
      FROM guests
      WHERE code = ${cleanCode}
      LIMIT 1
    `;
    if (rows.length > 0) {
      return rows[0] as unknown as GuestRecord;
    }
    return fallbackGuests.find((g) => g.code === cleanCode) ?? null;
  } catch (err) {
    console.error('PostgreSQL findGuestByCode fallback:', err);
    return fallbackGuests.find((g) => g.code === cleanCode) ?? null;
  }
}

export interface CreateGuestInput {
  greeting?: string;
  name: string;
  guest_quota?: number;
  notes?: string;
}

export async function createGuest(input: CreateGuestInput): Promise<GuestRecord> {
  const name = input.name.trim();
  const greeting = (input.greeting || 'Halo').trim() || 'Halo';
  const guest_quota = Math.max(1, Math.min(10, Number(input.guest_quota) || 2));
  const notes = (input.notes || '').trim();
  const code = generateGuestCode(12);

  try {
    await ensureGuestsTable();
    const sql = getDb();
    const [row] = await sql`
      INSERT INTO guests (code, greeting, name, guest_quota, notes)
      VALUES (${code}, ${greeting}, ${name}, ${guest_quota}, ${notes})
      RETURNING id, code, greeting, name, guest_quota, notes, created_at
    `;
    return row as unknown as GuestRecord;
  } catch (err) {
    console.error('PostgreSQL createGuest fallback:', err);
    const record: GuestRecord = {
      id: `mem-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      code,
      greeting,
      name,
      guest_quota,
      notes,
      created_at: new Date().toISOString(),
    };
    fallbackGuests.unshift(record);
    return record;
  }
}

export async function deleteGuestById(id: string): Promise<boolean> {
  try {
    await ensureGuestsTable();
    const sql = getDb();
    const numericId = Number(id);
    if (!Number.isNaN(numericId) && Number.isInteger(numericId)) {
      const deleted = await sql`
        DELETE FROM guests WHERE id = ${numericId} RETURNING id
      `;
      if (deleted.length > 0) return true;
    }
    const deletedByCode = await sql`
      DELETE FROM guests WHERE code = ${id} RETURNING id
    `;
    if (deletedByCode.length > 0) return true;
  } catch (err) {
    console.error('PostgreSQL deleteGuestById fallback:', err);
  }

  const idx = fallbackGuests.findIndex((g) => String(g.id) === id || g.code === id);
  if (idx !== -1) {
    fallbackGuests.splice(idx, 1);
    return true;
  }
  return false;
}

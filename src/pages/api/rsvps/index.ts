// src/pages/api/rsvps/index.ts
// GET  /api/rsvps  – list all rsvps and wishes from PostgreSQL
// POST /api/rsvps  – insert new rsvp & wish into PostgreSQL

import type { APIRoute } from 'astro';
import { getDb } from '../../../lib/db';

export interface RSVPItem {
  id: number | string;
  name: string;
  attendance: 'hadir' | 'tidak_hadir';
  guests_count: number;
  message: string;
  guest_code?: string | null;
  created_at: string;
}

// Ensure the rsvps table exists in PostgreSQL
let tableReady = false;
async function ensureTable() {
  if (tableReady) return;
  const sql = getDb();
  await sql`
    CREATE TABLE IF NOT EXISTS rsvps (
      id           SERIAL PRIMARY KEY,
      name         TEXT         NOT NULL,
      attendance   TEXT         NOT NULL,
      guests_count INTEGER      NOT NULL DEFAULT 1,
      message      TEXT         NOT NULL,
      guest_code   TEXT,
      created_at   TIMESTAMPTZ  NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    ALTER TABLE rsvps ADD COLUMN IF NOT EXISTS guest_code TEXT
  `;
  tableReady = true;
}

// In-memory fallback in case DB URL is missing during development
let inMemoryRSVPs: RSVPItem[] = [];

export const GET: APIRoute = async () => {
  try {
    await ensureTable();
    const sql = getDb();
    const rows = await sql`
      SELECT id, name, attendance, guests_count, message, guest_code, created_at
      FROM rsvps
      ORDER BY created_at DESC
    `;
    return new Response(JSON.stringify(rows), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('PostgreSQL GET /api/rsvps error:', err);
    return new Response(JSON.stringify(inMemoryRSVPs), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const name = (body.name || '').trim();
    const message = (body.message || '').trim();
    const guestCode = typeof body.guest_code === 'string' && body.guest_code.trim()
      ? body.guest_code.trim()
      : null;
    const attendance: 'hadir' | 'tidak_hadir' =
      body.attendance === 'tidak_hadir' ? 'tidak_hadir' : 'hadir';
    const guests_count =
      attendance === 'hadir' ? Math.max(1, Math.min(10, Number(body.guests_count) || 1)) : 0;

    if (!name) {
      return new Response(
        JSON.stringify({ error: 'Nama tamu wajib diisi' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (!message) {
      return new Response(
        JSON.stringify({ error: 'Ucapan dan doa restu wajib diisi' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    try {
      await ensureTable();
      const sql = getDb();
      const [row] = await sql`
        INSERT INTO rsvps (name, attendance, guests_count, message, guest_code)
        VALUES (${name}, ${attendance}, ${guests_count}, ${message}, ${guestCode})
        RETURNING id, name, attendance, guests_count, message, guest_code, created_at
      `;
      return new Response(JSON.stringify(row), {
        status: 201,
        headers: { 'Content-Type': 'application/json' },
      });
    } catch (dbErr) {
      console.error('PostgreSQL INSERT /api/rsvps error:', dbErr);
      // Fallback
      const fallbackItem: RSVPItem = {
        id: Date.now().toString(),
        name,
        attendance,
        guests_count,
        message,
        guest_code: guestCode,
        created_at: new Date().toISOString(),
      };
      inMemoryRSVPs.unshift(fallbackItem);
      return new Response(JSON.stringify(fallbackItem), {
        status: 201,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  } catch (err) {
    console.error('RSVP POST handler error:', err);
    return new Response(
      JSON.stringify({ error: 'Terjadi kesalahan sistem saat menyimpan RSVP' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

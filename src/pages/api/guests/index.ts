// src/pages/api/guests/index.ts
// GET  /api/guests – list generated guest invitations
// POST /api/guests – generate one or multiple short-code guest URLs (/u/<code12>)

import type { APIRoute } from 'astro';
import { createGuest, listGuests } from '../../../lib/guests';

const jsonHeaders = { 'Content-Type': 'application/json' };

export const GET: APIRoute = async () => {
  const guests = await listGuests();
  return new Response(JSON.stringify(guests), { status: 200, headers: jsonHeaders });
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const greeting = typeof body.greeting === 'string' ? body.greeting.trim() : 'Halo';
    const guestQuota = Number(body.guest_quota) || 2;
    const notes = typeof body.notes === 'string' ? body.notes.trim() : '';

    // Support bulk creation via `names: string[]` or single creation via `name: string`
    if (Array.isArray(body.names)) {
      const cleanNames = body.names
        .map((n: unknown) => (typeof n === 'string' ? n.trim() : ''))
        .filter((n: string) => n.length > 0)
        .slice(0, 100);

      if (cleanNames.length === 0) {
        return new Response(JSON.stringify({ error: 'Daftar nama tamu tidak boleh kosong.' }), {
          status: 400,
          headers: jsonHeaders,
        });
      }

      const created = [];
      for (const guestName of cleanNames) {
        created.push(
          await createGuest({
            greeting,
            name: guestName,
            guest_quota: guestQuota,
            notes,
          })
        );
      }

      return new Response(JSON.stringify(created), { status: 201, headers: jsonHeaders });
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    if (!name) {
      return new Response(JSON.stringify({ error: 'Nama tamu wajib diisi.' }), {
        status: 400,
        headers: jsonHeaders,
      });
    }

    const created = await createGuest({
      greeting,
      name,
      guest_quota: guestQuota,
      notes,
    });

    return new Response(JSON.stringify(created), { status: 201, headers: jsonHeaders });
  } catch (err) {
    console.error('POST /api/guests error:', err);
    return new Response(JSON.stringify({ error: 'Gagal membuat tautan tamu.' }), {
      status: 500,
      headers: jsonHeaders,
    });
  }
};

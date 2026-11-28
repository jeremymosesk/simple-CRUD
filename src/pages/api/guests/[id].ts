// src/pages/api/guests/[id].ts
// DELETE /api/guests/:id – remove a generated guest invitation

import type { APIRoute } from 'astro';
import { deleteGuestById } from '../../../lib/guests';

const jsonHeaders = { 'Content-Type': 'application/json' };

export const DELETE: APIRoute = async ({ params }) => {
  const id = params.id;
  if (!id) {
    return new Response(JSON.stringify({ error: 'ID tamu tidak valid.' }), {
      status: 400,
      headers: jsonHeaders,
    });
  }

  const deleted = await deleteGuestById(id);
  if (!deleted) {
    return new Response(JSON.stringify({ error: 'Tamu tidak ditemukan.' }), {
      status: 404,
      headers: jsonHeaders,
    });
  }

  return new Response(JSON.stringify({ success: true }), { status: 200, headers: jsonHeaders });
};

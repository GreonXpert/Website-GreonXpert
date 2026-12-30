// POST /api/revalidate — the admin's backend calls this after a save, so the next
// visit is built with the new content instead of waiting up to 60 seconds.
import { createHash, timingSafeEqual } from 'node:crypto';
import { revalidatePath } from 'next/cache';

export const runtime = 'nodejs';

const digest = (s) => createHash('sha256').update(s).digest();

export async function POST(request) {
  const secret = process.env.WEBSITE_REVALIDATE_SECRET;
  if (!secret) return new Response(null, { status: 404 });
  if (!timingSafeEqual(digest(request.headers.get('x-revalidate-secret') || ''), digest(secret))) return new Response(null, { status: 401 });
  revalidatePath('/', 'layout');
  return Response.json({ ok: true });
}

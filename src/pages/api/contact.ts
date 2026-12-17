import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { handleContact, type ContactResult } from '../../lib/contact';

export const prerender = false;

const MAX_BYTES = 30_000; // 5,000 characters of message, in any script, plus the other fields

const reply = ({ status, body }: ContactResult) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const badRequest = (status: number) => reply({ status, body: { ok: false, error: 'request' } });

export const POST: APIRoute = async ({ request }) => {
  // A plain form post means the page script did not run, so the spam check cannot have run either.
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return new Response(null, { status: 303, headers: { Location: '/contact?error=1' } });
  }
  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > MAX_BYTES) return badRequest(413);

  let input: unknown;
  try {
    input = JSON.parse(raw);
  } catch {
    return badRequest(400);
  }
  if (typeof input !== 'object' || input === null || Array.isArray(input)) return badRequest(400);

  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  return reply(await handleContact(input as Record<string, unknown>, ip, env));
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });

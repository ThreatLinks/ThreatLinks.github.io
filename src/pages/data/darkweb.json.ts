import type { APIRoute } from 'astro';
import { darkweb } from '../../lib/intel';

export const GET: APIRoute = () =>
  new Response(JSON.stringify(darkweb, null, 2), {
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });

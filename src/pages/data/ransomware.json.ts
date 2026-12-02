import type { APIRoute } from 'astro';
import { ransomware } from '../../lib/intel';

export const GET: APIRoute = () =>
  new Response(JSON.stringify(ransomware, null, 2), {
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });

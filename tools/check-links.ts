/**
 * Opens every catalog link and lists the ones that fail. Run with `pnpm links`.
 * 401, 403 and 429 are reported apart: they usually mean bot protection on a live site,
 * so check those in a browser before removing anything.
 */
import { readFileSync } from 'node:fs';
import { catalogSchema } from '../src/schemas/catalog.ts';

const catalog = catalogSchema.parse(
  JSON.parse(readFileSync(new URL('../data/catalog.json', import.meta.url), 'utf8')),
);
const BLOCKED = new Set([401, 403, 429]);

async function status(url: string): Promise<number | string> {
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(20_000),
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; threatlinks-linkcheck)' },
    });
    await res.body?.cancel();
    return res.status;
  } catch (e) {
    return e instanceof Error ? e.name : 'error';
  }
}

const results: { id: string; url: string; status: number | string }[] = [];
const queue = [...catalog.resources];
await Promise.all(
  Array.from({ length: 12 }, async () => {
    for (let r = queue.shift(); r; r = queue.shift()) {
      results.push({ id: r.id, url: r.url, status: await status(r.url) });
    }
  }),
);

const dead = results.filter(
  (r) => typeof r.status !== 'number' || (r.status >= 400 && !BLOCKED.has(r.status)),
);
const blocked = results.filter((r) => typeof r.status === 'number' && BLOCKED.has(r.status));
for (const r of blocked) console.log(`blocked ${r.status}  ${r.id}  ${r.url}`);
for (const r of dead) console.log(`FAILED  ${r.status}  ${r.id}  ${r.url}`);
console.log(
  `${results.length} links: ${dead.length} failed, ${blocked.length} blocked by bot protection`,
);
process.exitCode = dead.length ? 1 : 0;

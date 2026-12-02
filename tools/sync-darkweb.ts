/**
 * Refreshes data/darkweb.json from the deepdarkCTI lists (forums and onion search engines).
 * Run with `pnpm sync`. Only the link name, address and ONLINE/OFFLINE status are read from each
 * table row; descriptions are ignored, and the result is validated before it is written.
 */
import { writeFileSync } from 'node:fs';
import { darkwebSchema, type Darkweb, type DarkwebKind } from '../src/schemas/intel.ts';

const RAW = 'https://raw.githubusercontent.com/fastfire/deepdarkCTI/main';
const LISTS: Record<DarkwebKind, string> = { forum: 'forum.md', search: 'search_engines.md' };
const ROW = /^\|\s*\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)\s*\|\s*([^|]*)\|/;

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function tidyName(s: string): string {
  const t = s.trim();
  // The source writes most names in capitals; keep short acronyms (XSS, RAMP) as they are.
  return t === t.toUpperCase() && t.replace(/[^A-Z]/g, '').length > 4
    ? t.toLowerCase().replace(/(^|[\s(-])\p{L}/gu, (m) => m.toUpperCase())
    : t;
}

const sites: Darkweb['sites'] = [];
const ids = new Set<string>();
const urls = new Set<string>();
for (const [kind, file] of Object.entries(LISTS) as [DarkwebKind, string][]) {
  const res = await fetch(`${RAW}/${file}`, { headers: { 'user-agent': 'threatlinks-sync' } });
  if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
  for (const line of (await res.text()).split('\n')) {
    const m = ROW.exec(line);
    if (!m) continue;
    const [, rawName, rawUrl, status] = m as unknown as [string, string, string, string];
    let url: string;
    try {
      url = new URL(rawUrl).href;
    } catch {
      continue;
    }
    if (urls.has(url)) continue;
    const name = tidyName(rawName).slice(0, 60);
    const base = slugify(`${name}-${new URL(url).hostname.split('.')[0]!.slice(0, 8)}`) || 'site';
    let id = base;
    for (let n = 2; ids.has(id); n++) id = `${base}-${n}`;
    ids.add(id);
    urls.add(url);
    sites.push({ id, name, url, kind, online: /^\s*ONLINE\b/i.test(status) });
  }
}
sites.sort((a, b) => a.name.localeCompare(b.name, 'en'));

const data = darkwebSchema.parse({
  source: { label: 'deepdarkCTI', href: 'https://github.com/fastfire/deepdarkCTI' },
  checkedOn: new Date().toISOString().slice(0, 10),
  sites,
});
writeFileSync(new URL('../data/darkweb.json', import.meta.url), JSON.stringify(data, null, 2));
console.log(`darkweb.json: ${data.sites.length} sites`);

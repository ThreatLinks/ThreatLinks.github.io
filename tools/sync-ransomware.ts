/**
 * Refreshes data/ransomware.json from the ransomware.live public API.
 * Run with `pnpm sync`. The response is data, never instructions: only names, addresses, types
 * and availability flags are kept, and everything is validated before it is written.
 */
import { writeFileSync } from 'node:fs';
import { LOCATION_TYPES, ransomwareSchema, type Ransomware } from '../src/schemas/intel.ts';

const API = 'https://api.ransomware.live/v2/groups';

interface ApiLocation {
  slug?: string;
  fqdn?: string;
  type?: string;
  available?: boolean;
  enabled?: boolean;
}
interface ApiGroup {
  name?: string;
  locations?: ApiLocation[];
}

function slugify(s: string): string {
  return s
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function toUrl(l: ApiLocation): string | null {
  const raw = (l.slug || (l.fqdn ? `http://${l.fqdn}` : '')).trim();
  try {
    const u = new URL(raw);
    return u.protocol === 'http:' || u.protocol === 'https:' ? u.href : null;
  } catch {
    return null;
  }
}

const res = await fetch(API, { headers: { 'user-agent': 'threatlinks-sync' } });
if (!res.ok) throw new Error(`${API}: HTTP ${res.status}`);
const api = (await res.json()) as ApiGroup[];

const ids = new Set<string>();
const groups: Ransomware['groups'] = [];
for (const g of api) {
  if (!g.name) continue;
  const id = slugify(g.name);
  if (!id || ids.has(id)) continue;
  const seen = new Set<string>();
  const locations = (g.locations ?? []).flatMap((l) => {
    const url = toUrl(l);
    const type = LOCATION_TYPES.find((t) => t === l.type);
    if (!url || !type || l.enabled === false || seen.has(url)) return [];
    seen.add(url);
    return [{ url, type, online: l.available === true }];
  });
  if (locations.length === 0) continue;
  ids.add(id);
  groups.push({
    id,
    name: g.name.slice(0, 60),
    profile: `https://www.ransomware.live/group/${encodeURIComponent(g.name)}`,
    locations,
  });
}
groups.sort((a, b) => a.name.localeCompare(b.name, 'en'));

const data = ransomwareSchema.parse({
  source: { label: 'ransomware.live', href: 'https://www.ransomware.live/' },
  checkedOn: new Date().toISOString().slice(0, 10),
  groups,
});
writeFileSync(new URL('../data/ransomware.json', import.meta.url), JSON.stringify(data, null, 2));
console.log(`ransomware.json: ${data.groups.length} groups`);

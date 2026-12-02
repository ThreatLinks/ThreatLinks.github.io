import ransomwareRaw from '../../data/ransomware.json';
import darkwebRaw from '../../data/darkweb.json';
import {
  darkwebSchema,
  ransomwareSchema,
  type Darkweb,
  type DarkwebKind,
  type Ransomware,
  type RansomwareGroup,
} from '../schemas/intel';

/** Parsed once at build time, like the catalog. */
export const ransomware: Ransomware = ransomwareSchema.parse(ransomwareRaw);
export const darkweb: Darkweb = darkwebSchema.parse(darkwebRaw);

export function darkwebOf(kind: DarkwebKind): Darkweb['sites'] {
  return darkweb.sites.filter((s) => s.kind === kind);
}

/** Groups under their first letter (A to Z, then "#" for anything else), in name order. */
export function groupsByLetter(r: Ransomware): { letter: string; groups: RansomwareGroup[] }[] {
  const map = new Map<string, RansomwareGroup[]>();
  const sorted = [...r.groups].sort((a, b) =>
    a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }),
  );
  for (const g of sorted) {
    const first = g.name
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .charAt(0)
      .toUpperCase();
    const letter = /[A-Z]/.test(first) ? first : '#';
    map.set(letter, [...(map.get(letter) ?? []), g]);
  }
  return [...map.entries()]
    .sort(([a], [b]) => (a === '#' ? -1 : b === '#' ? 1 : a.localeCompare(b)))
    .map(([letter, groups]) => ({ letter, groups }));
}

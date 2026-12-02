import { describe, expect, it } from 'vitest';
import { darkweb, groupsByLetter, ransomware } from '../src/lib/intel';
import {
  defang,
  exposure,
  matchesIntel,
  network,
  readIntelState,
  writeIntelState,
  type IntelFilterable,
} from '../src/lib/intel-filter';

const ONION = 'http://abcdefghijklmnopqrstuvwxyz234567abcdefghijklmnopqrstuv.onion';

describe('snapshots', () => {
  it('parse and are not empty', () => {
    expect(ransomware.groups.length).toBeGreaterThan(0);
    expect(darkweb.sites.length).toBeGreaterThan(0);
  });
  it('have unique ids', () => {
    const ids = darkweb.sites.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('put every group under one letter', () => {
    const n = groupsByLetter(ransomware).reduce((a, s) => a + s.groups.length, 0);
    expect(n).toBe(ransomware.groups.length);
    expect(groupsByLetter(ransomware)[0]!.letter).toMatch(/^[#A]$/);
  });
});

describe('defang', () => {
  it('defangs scheme and host only', () => {
    expect(defang(`${ONION}/leaks?id=1`)).toBe(
      `hxxp://${ONION.slice(7).replace('.onion', '[.]onion')}/leaks?id=1`,
    );
    expect(defang('https://forum.example.com/')).toBe('hxxps://forum[.]example[.]com');
  });
});

describe('exposure', () => {
  it('ranks onion above adversary clear web above research sites', () => {
    expect(exposure(ONION, false)).toBe(3);
    expect(exposure('https://forum.example.com/', true)).toBe(2);
    expect(exposure('https://ahmia.fi/', false)).toBe(1);
  });
  it('tells the network', () => {
    expect(network(ONION)).toBe('onion');
    expect(network('https://exploit.in/')).toBe('clearnet');
  });
});

describe('matchesIntel', () => {
  const row: IntelFilterable = {
    name: 'LockBit',
    addresses: `${ONION}/`,
    online: false,
    networks: ['onion'],
  };
  const none = { onlineOnly: false, network: null, query: '' };
  it('filters by status and network', () => {
    expect(matchesIntel(row, none)).toBe(true);
    expect(matchesIntel(row, { ...none, onlineOnly: true })).toBe(false);
    expect(matchesIntel(row, { ...none, network: 'clearnet' })).toBe(false);
  });
  it('finds a row by a pasted defanged address', () => {
    expect(matchesIntel(row, { ...none, query: defang(ONION) })).toBe(true);
    expect(matchesIntel(row, { ...none, query: 'lockbit' })).toBe(true);
  });
  it('round-trips url state', () => {
    const s = { onlineOnly: true, network: 'onion' as const, query: 'akira' };
    expect(readIntelState(new URLSearchParams(writeIntelState(s)))).toEqual(s);
    expect(readIntelState(new URLSearchParams('rede=i2p'))).toEqual(none);
  });
});

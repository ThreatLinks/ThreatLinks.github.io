/** Pure helpers for the ransomware and dark web pages; they also run in the browser. */
import { normalize } from './filter';

export const NETWORKS = ['onion', 'clearnet'] as const;
export type Network = (typeof NETWORKS)[number];

export function isOnion(url: string): boolean {
  return new URL(url).hostname.endsWith('.onion');
}

export function network(url: string): Network {
  return isOnion(url) ? 'onion' : 'clearnet';
}

/**
 * How careful a visit has to be, from 1 to 3. 1: a public research or search site. 2: a site run
 * by or for criminals on the regular web (isolated browser, throwaway account). 3: an onion
 * service (Tor inside a disposable VM).
 */
export type Exposure = 1 | 2 | 3;

export function exposure(url: string, adversary: boolean): Exposure {
  if (isOnion(url)) return 3;
  return adversary ? 2 : 1;
}

/**
 * Defangs an address the way CTI reports do, so it cannot be opened by accident:
 * http://abc.onion/x becomes hxxp://abc[.]onion/x. Only the scheme and the host are touched.
 */
export function defang(url: string): string {
  const u = new URL(url);
  const scheme = u.protocol.replace(/^http/, 'hxxp').replace(/:$/, '');
  const host = u.host.replaceAll('.', '[.]');
  const rest = `${u.pathname === '/' ? '' : u.pathname}${u.search}${u.hash}`;
  return `${scheme}://${host}${rest}`;
}

export interface IntelFilterState {
  onlineOnly: boolean;
  network: Network | null;
  query: string;
}

export interface IntelFilterable {
  name: string;
  /** Every address of the row, space-separated, so a pasted onion matches. */
  addresses: string;
  online: boolean;
  networks: Network[];
}

export function matchesIntel(r: IntelFilterable, f: IntelFilterState): boolean {
  if (f.onlineOnly && !r.online) return false;
  if (f.network && !r.networks.includes(f.network)) return false;
  const q = normalize(f.query)
    .replace(/\[\.\]/g, '.')
    .replace(/^hxxp/, 'http');
  if (q && !normalize(`${r.name} ${r.addresses}`).includes(q)) return false;
  return true;
}

export function readIntelState(params: URLSearchParams): IntelFilterState {
  const net = params.get('rede');
  return {
    onlineOnly: params.get('status') === 'online',
    network: (NETWORKS as readonly string[]).includes(net ?? '') ? (net as Network) : null,
    query: params.get('q') ?? '',
  };
}

export function writeIntelState(f: IntelFilterState): string {
  const p = new URLSearchParams();
  if (f.onlineOnly) p.set('status', 'online');
  if (f.network) p.set('rede', f.network);
  if (f.query.trim()) p.set('q', f.query.trim());
  const s = p.toString();
  return s ? `?${s}` : '';
}

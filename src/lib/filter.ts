import { COSTS, INPUTS } from '../schemas/constants';
import type { Cost, Input } from '../schemas/catalog';

export interface FilterState {
  /** Only tools that accept this indicator type. */
  input: Input | null;
  cost: Cost | null;
  /** Only resources usable without an account. */
  noAccount: boolean;
  query: string;
}

export interface Filterable {
  name: string;
  summary: string;
  cost: Cost;
  account: boolean;
  inputs: readonly Input[];
}

export function normalize(s: string): string {
  return s
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

export function matches(r: Filterable, f: FilterState): boolean {
  if (f.input && !r.inputs.includes(f.input)) return false;
  if (f.cost && r.cost !== f.cost) return false;
  if (f.noAccount && r.account) return false;
  const q = normalize(f.query);
  if (q && !normalize(`${r.name} ${r.summary}`).includes(q)) return false;
  return true;
}

export function readState(params: URLSearchParams): FilterState {
  const cost = params.get('custo');
  const input = params.get('tenho');
  return {
    input: (INPUTS as readonly string[]).includes(input ?? '') ? (input as Input) : null,
    cost: (COSTS as readonly string[]).includes(cost ?? '') ? (cost as Cost) : null,
    noAccount: params.get('conta') === 'nao',
    query: params.get('q') ?? '',
  };
}

export function writeState(f: FilterState): string {
  const p = new URLSearchParams();
  if (f.input) p.set('tenho', f.input);
  if (f.cost) p.set('custo', f.cost);
  if (f.noAccount) p.set('conta', 'nao');
  if (f.query.trim()) p.set('q', f.query.trim());
  const s = p.toString();
  return s ? `?${s}` : '';
}

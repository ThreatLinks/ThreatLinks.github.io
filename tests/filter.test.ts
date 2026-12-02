import { describe, expect, it } from 'vitest';
import { matches, readState, writeState, type Filterable } from '../src/lib/filter';

const r: Filterable = {
  name: 'Shodan',
  summary: 'Buscador de dispositivos e serviços',
  cost: 'freemium',
  account: true,
  inputs: ['ip', 'domain'],
};
const none = { input: null, cost: null, noAccount: false, query: '' };

describe('matches', () => {
  it('passes with no filters', () => expect(matches(r, none)).toBe(true));
  it('checks cost', () => {
    expect(matches(r, { ...none, cost: 'freemium' })).toBe(true);
    expect(matches(r, { ...none, cost: 'free' })).toBe(false);
  });
  it('keeps only tools that accept the indicator type', () => {
    expect(matches(r, { ...none, input: 'ip' })).toBe(true);
    expect(matches(r, { ...none, input: 'wallet' })).toBe(false);
  });
  it('hides tools that need an account', () =>
    expect(matches(r, { ...none, noAccount: true })).toBe(false));
  it('ignores accents and case in the query', () => {
    expect(matches(r, { ...none, query: 'SERVICOS' })).toBe(true);
    expect(matches(r, { ...none, query: 'censys' })).toBe(false);
  });
});

describe('url state', () => {
  it('round-trips', () => {
    const s = { input: 'hash' as const, cost: 'free' as const, noAccount: true, query: 'sandbox' };
    expect(readState(new URLSearchParams(writeState(s)))).toEqual(s);
  });
  it('drops invalid values', () => {
    expect(readState(new URLSearchParams('custo=cheap&conta=talvez&tenho=cpf'))).toEqual(none);
  });
});

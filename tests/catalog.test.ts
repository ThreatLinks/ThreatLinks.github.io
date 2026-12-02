import { describe, expect, it } from 'vitest';
import { catalog, resourcesIn } from '../src/lib/catalog';
import { catalogSchema } from '../src/schemas/catalog';

describe('catalog', () => {
  it('parses and every category has resources', () => {
    for (const c of catalog.categories)
      expect(resourcesIn(catalog, c.id).length).toBeGreaterThan(0);
  });

  it('rejects plain http, unknown categories and duplicate urls', () => {
    const base = catalog.resources[0]!;
    const bad = (r: object) =>
      catalogSchema.safeParse({ categories: catalog.categories, resources: [base, r] }).success;
    expect(bad({ ...base, id: 'x', url: 'http://example.com/' })).toBe(false);
    expect(bad({ ...base, id: 'x', url: 'https://example.com/', category: 'nope' })).toBe(false);
    expect(bad({ ...base, id: 'x' })).toBe(false);
  });
});

describe('csv export', () => {
  it('quotes fields and neutralizes formulas', async () => {
    const { toCsv } = await import('../src/lib/csv');
    expect(toCsv([['a,b', 'say "hi"', '=cmd()']])).toBe('"a,b","say ""hi""",\'=cmd()\r\n');
  });
});

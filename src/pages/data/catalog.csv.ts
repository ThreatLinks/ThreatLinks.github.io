import type { APIRoute } from 'astro';
import { catalog } from '../../lib/catalog';
import { toCsv } from '../../lib/csv';

/** One row per tool, with the English summary, for spreadsheets and SIEM lookups. */
export const GET: APIRoute = () => {
  const code = new Map(catalog.categories.map((c) => [c.id, c.code]));
  const rows = catalog.resources.map((r) => [
    r.name,
    r.url,
    code.get(r.category) ?? r.category,
    r.format,
    r.cost,
    r.account ? 'yes' : 'no',
    r.inputs.join(' '),
    r.summary.en,
  ]);
  const head = ['name', 'url', 'discipline', 'format', 'cost', 'account', 'inputs', 'summary'];
  return new Response(toCsv([head, ...rows]), {
    headers: { 'content-type': 'text/csv; charset=utf-8' },
  });
};

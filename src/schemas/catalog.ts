import { z } from 'zod';
import { COSTS, FORMATS, INPUTS, LANGS } from './constants';

export { COSTS, FORMATS, INPUTS, LANGS };

const localized = (min: number, max: number) =>
  z.object({ pt: z.string().min(min).max(max), en: z.string().min(min).max(max) });

export const costSchema = z.enum(COSTS);

export const categorySchema = z.object({
  id: z.string().regex(/^[a-z-]+$/),
  /** Short intelligence-discipline code shown as the section's marking, e.g. FININT. */
  code: z.string().regex(/^[A-Z0-9&-]{2,8}$/),
  title: localized(3, 60),
  summary: localized(20, 240),
});

export const resourceSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(2).max(60),
  url: z.url({ protocol: /^https$/ }),
  category: z.string(),
  format: z.enum(FORMATS),
  summary: localized(20, 200),
  cost: costSchema,
  /** True when the useful part needs a free or paid account. */
  account: z.boolean(),
  /** Indicator types the tool accepts as a starting point; empty for reading material. */
  inputs: z.array(z.enum(INPUTS)),
});

export const catalogSchema = z
  .object({
    /** When every link was last opened and its cost and access confirmed. */
    checkedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    categories: z.array(categorySchema).min(1),
    resources: z.array(resourceSchema).min(1),
  })
  .superRefine((c, ctx) => {
    const cats = new Set(c.categories.map((x) => x.id));
    const ids = new Set<string>();
    const urls = new Set<string>();
    for (const r of c.resources) {
      if (!cats.has(r.category)) {
        ctx.addIssue({ code: 'custom', message: `${r.id}: unknown category "${r.category}"` });
      }
      if (ids.has(r.id)) ctx.addIssue({ code: 'custom', message: `duplicate id "${r.id}"` });
      if (urls.has(r.url)) ctx.addIssue({ code: 'custom', message: `duplicate url "${r.url}"` });
      ids.add(r.id);
      urls.add(r.url);
    }
  });

export type Lang = (typeof LANGS)[number];
export type Format = (typeof FORMATS)[number];
export type Input = (typeof INPUTS)[number];
export type Cost = z.infer<typeof costSchema>;
export type Category = z.infer<typeof categorySchema>;
export type Resource = z.infer<typeof resourceSchema>;
export type Catalog = z.infer<typeof catalogSchema>;

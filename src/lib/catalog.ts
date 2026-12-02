import raw from '../../data/catalog.json';
import { catalogSchema, type Catalog, type Category, type Resource } from '../schemas/catalog';

/** Parsed once at build time; a malformed catalog fails the build with the Zod message. */
export const catalog: Catalog = catalogSchema.parse(raw);

export function resourcesIn(c: Catalog, category: Category['id']): Resource[] {
  return c.resources.filter((r) => r.category === category);
}

import { z } from 'zod';

/**
 * Snapshots of adversary infrastructure (ransomware leak sites, dark web forums). They are written
 * by tools/sync-*.ts from public trackers and never fetched at runtime.
 */

const sourceSchema = z.object({ label: z.string().min(2), href: z.url({ protocol: /^https$/ }) });
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

/** http(s) only; onion services are http by convention, so https is not required here. */
const address = z.url({ protocol: /^https?$/ });

export const LOCATION_TYPES = ['DLS', 'Chat', 'Files'] as const;

export const ransomwareSchema = z.object({
  source: sourceSchema,
  checkedOn: day,
  groups: z
    .array(
      z.object({
        id: z.string().regex(/^[a-z0-9-]+$/),
        name: z.string().min(1).max(60),
        profile: z.url({ protocol: /^https$/ }),
        locations: z
          .array(
            z.object({
              url: address,
              type: z.enum(LOCATION_TYPES),
              online: z.boolean(),
            }),
          )
          .min(1),
      }),
    )
    .min(1),
});

export const DARKWEB_KINDS = ['forum', 'search'] as const;

export const darkwebSchema = z.object({
  source: sourceSchema,
  checkedOn: day,
  sites: z
    .array(
      z.object({
        id: z.string().regex(/^[a-z0-9-]+$/),
        name: z.string().min(1).max(60),
        url: address,
        kind: z.enum(DARKWEB_KINDS),
        online: z.boolean(),
      }),
    )
    .min(1),
});

export type LocationType = (typeof LOCATION_TYPES)[number];
export type DarkwebKind = (typeof DARKWEB_KINDS)[number];
export type Ransomware = z.infer<typeof ransomwareSchema>;
export type RansomwareGroup = Ransomware['groups'][number];
export type Darkweb = z.infer<typeof darkwebSchema>;
export type DarkwebSite = Darkweb['sites'][number];

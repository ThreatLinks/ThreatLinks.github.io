/** Plain value lists, kept free of Zod so browser code can import them cheaply. */
export const COSTS = ['free', 'freemium', 'paid'] as const;
export const LANGS = ['pt', 'en'] as const;
export const FORMATS = [
  'tracker',
  'database',
  'search',
  'scanner',
  'sandbox',
  'lookup',
  'explorer',
  'framework',
  'platform',
  'tool',
  'feed',
  'blog',
  'library',
  'guide',
] as const;

/** What an analyst has in hand and wants to pivot from. */
export const INPUTS = [
  'ip',
  'domain',
  'url',
  'hash',
  'file',
  'email',
  'username',
  'phone',
  'wallet',
  'cve',
] as const;

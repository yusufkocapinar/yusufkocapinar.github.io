/** Hâller: tek akıştaki her içerik bir ya da birkaç hâle etiketlenir. */
export const HALLER = ['medya', 'biyomuhendislik', 'kalem', 'raf'] as const;
export type Hal = (typeof HALLER)[number];

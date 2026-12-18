/**
 * Text normalization shared by the search engine and list filters.
 * Handles French/Latin diacritics, apostrophes and light Arabic normalization
 * so searches are forgiving: "Bejaia" finds "Bejaia", "oued" finds "El Oued".
 */
export function normalize(value: string | number | null | undefined): string {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Latin diacritics
    .replace(/[\u064B-\u065F\u0670]/g, '') // Arabic diacritics
    .replace(/[\u0622\u0623\u0625]/g, '\u0627') // alef variants -> alef
    .replace(/\u0649/g, '\u064A') // alef maksura -> ya
    .replace(/\u0640/g, '') // tatweel
    .toLowerCase()
    .replace(/['`´]/g, ' ')
    .replace(/[-–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Token list used for word-boundary matching. */
export function tokens(value: string): string[] {
  return normalize(value).split(' ').filter(Boolean);
}

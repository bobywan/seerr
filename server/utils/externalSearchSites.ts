export interface ExternalSearchSite {
  name: string;
  // Contains {query}, replaced in the UI by the encoded title
  url: string;
}

const DEFAULT_SITES =
  'Loadix=https://loadix.cc/search?q={query};Movix=https://movix.cash/search?q={query}';

// EXTERNAL_SEARCH_SITES="Name=https://site/search?q={query};Other=https://..."
export const parseExternalSearchSites = (
  value = DEFAULT_SITES
): ExternalSearchSite[] =>
  value
    .split(';')
    .map((entry) => {
      const separator = entry.indexOf('=');
      return {
        name: entry.slice(0, separator).trim(),
        url: entry.slice(separator + 1).trim(),
      };
    })
    // Only http(s) links, so the variable cannot inject a javascript: href
    .filter(
      ({ name, url }) =>
        name && !name.includes('/') && /^https?:\/\//i.test(url)
    );

export const getExternalSearchSites = () =>
  parseExternalSearchSites(process.env.EXTERNAL_SEARCH_SITES || undefined);

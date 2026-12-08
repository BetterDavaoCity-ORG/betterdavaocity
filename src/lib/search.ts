/**
 * The search results page for a query, or null when the query is blank.
 * Every search form (header, hero, results page) submits through this, so
 * they trim and encode queries the same way.
 */
export function searchResultsPath(query: unknown): string | null {
  const q = typeof query === 'string' ? query.trim() : '';
  return q ? `/services?q=${encodeURIComponent(q)}` : null;
}

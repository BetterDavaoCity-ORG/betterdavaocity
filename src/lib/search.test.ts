import { describe, expect, it } from 'vitest';
import { searchResultsPath } from './search';

describe('searchResultsPath', () => {
  it('returns null for blank or non-string queries', () => {
    expect(searchResultsPath('')).toBeNull();
    expect(searchResultsPath('   ')).toBeNull();
    expect(searchResultsPath(undefined)).toBeNull();
    expect(searchResultsPath(42)).toBeNull();
  });

  it('trims and encodes the query', () => {
    expect(searchResultsPath('  business permit ')).toBe(
      '/services?q=business%20permit'
    );
    expect(searchResultsPath('PWD & senior')).toBe(
      '/services?q=PWD%20%26%20senior'
    );
  });
});

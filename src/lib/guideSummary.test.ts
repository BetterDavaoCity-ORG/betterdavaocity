import { describe, expect, it } from 'vitest';
import { getGuideSummary } from './guideSummary';

describe('getGuideSummary', () => {
  it('returns null without a usable summary', () => {
    expect(getGuideSummary(undefined)).toBeNull();
    expect(getGuideSummary({})).toBeNull();
    expect(getGuideSummary({ summary: { facts: [] } })).toBeNull();
    expect(getGuideSummary({ summary: { facts: 'Hours' } })).toBeNull();
  });

  it('returns the summary when it has facts', () => {
    const summary = {
      facts: [{ label: 'Hours', value: 'Monday to Friday' }],
      source: { label: 'City page', url: 'https://davaocity.gov.ph/' },
    };
    expect(getGuideSummary({ summary })).toBe(summary);
  });
});

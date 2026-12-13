import { afterEach, describe, expect, it, vi } from 'vitest';
import { extractDescription, interpolate } from './markdownLoader';

describe('interpolate', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('uses the companion JSON value first', () => {
    vi.stubEnv('VITE_MAYOR', 'from env');
    expect(interpolate('Mayor: {MAYOR}', { MAYOR: 'from json' })).toBe(
      'Mayor: from json'
    );
  });

  it('falls back to the VITE_ environment variable', () => {
    vi.stubEnv('VITE_GOVERNMENT_NAME', 'City Government of Davao');
    expect(interpolate('{GOVERNMENT_NAME}')).toBe('City Government of Davao');
  });

  it('leaves unknown tokens and non-token braces unchanged', () => {
    expect(interpolate('{NO_SUCH_TOKEN} and {lowercase}')).toBe(
      '{NO_SUCH_TOKEN} and {lowercase}'
    );
  });

  it('stringifies non-string values', () => {
    expect(interpolate('{COUNT} offices', { COUNT: 53 })).toBe('53 offices');
  });
});

describe('extractDescription', () => {
  it('skips headings, lists, tables, HTML and rules', () => {
    const body = [
      '## Who can apply',
      '- a list item',
      '| a | table |',
      '<div>html</div>',
      '---',
      'The first real paragraph.',
      'Second paragraph.',
    ].join('\n\n');
    expect(extractDescription(body)).toBe('The first real paragraph.');
  });

  it('strips inline Markdown and joins wrapped lines', () => {
    const body =
      '\n\nGet a **business permit** from the\n[Business Bureau](https://davaocity.gov.ph/) using `BPLS`, _in person_.';
    expect(extractDescription(body)).toBe(
      'Get a business permit from the Business Bureau using BPLS, in person.'
    );
  });

  it('reads through blockquotes and returns undefined with no prose', () => {
    expect(extractDescription('> Quoted note.')).toBe('Quoted note.');
    expect(extractDescription('## Only a heading\n\n- and a list')).toBe(
      undefined
    );
  });
});

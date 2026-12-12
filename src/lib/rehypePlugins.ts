import type { Options } from 'react-markdown';

export type RehypePlugins = NonNullable<Options['rehypePlugins']>;

// Any tag, closing tag, comment or doctype. Matching too much only costs a
// download; missing one shows raw HTML as text.
const HAS_HTML = /<(?:[a-z]|!|\/)/i;

/**
 * HTML inside Markdown needs rehype-raw, which brings a full HTML parser
 * (about 45KB gzipped). Only a few pages use HTML, so the parser is fetched
 * only for those. Import rehype-raw nowhere else: one static import puts the
 * parser in the shared Markdown chunk and every page downloads it again.
 */
export async function loadRehypePlugins(
  markdown: string
): Promise<RehypePlugins> {
  if (!HAS_HTML.test(markdown)) return [];
  try {
    const { default: rehypeRaw } = await import('rehype-raw');
    return [rehypeRaw];
  } catch (error) {
    // Still show the page's text if the HTML parser fails to load
    console.error(error);
    return [];
  }
}

/**
 * Utility to load markdown content dynamically based on slug
 */

/**
 * Replaces {PLACEHOLDER} tokens using JSON data first, then VITE_ env vars.
 */
export function interpolate(
  content: string,
  data: Record<string, unknown> = {}
): string {
  return content.replace(/\{([A-Z0-9_]+)\}/g, (match, key) => {
    if (key in data) return String(data[key]);
    const value = import.meta.env[`VITE_${key}`];
    return value !== undefined ? String(value) : match;
  });
}

// Blocks that are not prose: headings, lists, tables, images, HTML
// (comments included), rules and code fences.
const NON_PARAGRAPH = /^(#|[-*+]\s|\d+[.)]\s|\||!\[|<|---|\*\*\*|```|~~~)/;

/** Inline Markdown reduced to its text, for meta tags and plain intros. */
function stripInlineMarkdown(text: string): string {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/(\*\*|__)(.+?)\1/g, '$2')
    .replace(/(^|[^\w*])[*_](?!\s)(.+?)(?<!\s)[*_](?![\w*])/g, '$1$2');
}

/** The first prose paragraph of `body`, as plain text. */
export function extractDescription(body: string): string | undefined {
  for (const block of body.split(/\n\s*\n/)) {
    const text = block.replace(/^>\s?/gm, '').trim();
    if (!text || NON_PARAGRAPH.test(text)) continue;
    return stripInlineMarkdown(text).replace(/\s+/g, ' ').trim();
  }
  return undefined;
}

export interface MarkdownContent {
  content: string;
  title?: string;
  description?: string;
  data?: Record<string, unknown>;
}

/**
 * Loads markdown content from the appropriate content directory.
 * Also attempts to load a companion JSON file (same slug) for template
 * variable substitution and structured data.
 * @param documentSlug - The document slug (filename without .md extension)
 * @param categorySlug - The category slug (parent directory)
 * @param categoryType - Whether this is a 'service' or 'government' document
 */
export async function loadMarkdownContent(
  documentSlug: string,
  categorySlug: string,
  categoryType: 'service' | 'government'
): Promise<MarkdownContent> {
  try {
    const dir = categoryType === 'government' ? 'government' : 'services';

    // Fetch the Markdown and its optional companion JSON (template data)
    // at the same time instead of one after the other: on a slow phone
    // connection each request is a round trip. Only the JSON may be missing.
    const [jsonResult, module] = await Promise.all([
      import(`../../content/${dir}/${categorySlug}/${documentSlug}.json`).then(
        jsonModule => jsonModule.default as Record<string, unknown>,
        () => undefined
      ),
      import(`../../content/${dir}/${categorySlug}/${documentSlug}.md?raw`),
    ]);
    const data: Record<string, unknown> = jsonResult ?? {};

    const content = interpolate(module.default, data);

    const titleMatch = content.match(/^#\s+(.+)$/m);
    const title = titleMatch ? titleMatch[1] : undefined;

    const description = titleMatch
      ? extractDescription(
          content.slice((titleMatch.index ?? 0) + titleMatch[0].length)
        )
      : undefined;

    return { content, title, description, data };
  } catch (error) {
    console.error(
      `Failed to load markdown content for document: ${documentSlug}`,
      error
    );
    throw new Error(`Document not found: ${documentSlug}`);
  }
}

/**
 * Typography theme configuration for markdown content
 */

export interface TypographyTheme {
  name: string;
  components: {
    h1?: string;
    h2?: string;
    h3?: string;
    h4?: string;
    h5?: string;
    h6?: string;
    p?: string;
    small?: string;
    ul?: string;
    ol?: string;
    li?: string;
    'li.ordered'?: string; // Special styling for ordered list items
    blockquote?: string;
    code?: string;
    pre?: string;
    a?: string;
    strong?: string;
    em?: string;
    hr?: string;
    table?: string;
    thead?: string;
    tbody?: string;
    tr?: string;
    th?: string;
    td?: string;
  };
}

// Default theme with Tailwind classes
export const defaultTheme: TypographyTheme = {
  name: 'default',
  components: {
    h1: 'text-3xl md:text-5xl font-extrabold text-navy-900 mb-4 mt-0 leading-[1.08] tracking-[-0.025em] text-balance',
    h2: 'text-2xl md:text-3xl font-bold text-navy-900 mb-3 mt-12 pt-4 border-t-[3px] border-navy-900 leading-snug tracking-[-0.01em]',
    h3: 'text-xl font-bold text-navy-900 mb-2 mt-8 leading-snug',
    h4: 'text-lg font-semibold text-navy-900 mb-2 mt-5',
    h5: 'text-base font-semibold text-navy-900 mb-2 mt-4',
    h6: 'text-base font-semibold text-navy-800 mb-2 mt-4',
    p: 'text-base md:text-lg text-navy-800 mb-4 leading-relaxed',
    small: 'text-sm text-navy-600 mb-3',
    ul: 'list-none mb-6 space-y-2 pl-0',
    ol: 'list-none mb-6 pl-0',
    li: 'text-base md:text-lg text-navy-800 leading-relaxed',
    'li.ordered': 'text-base md:text-lg text-navy-800 leading-relaxed',
    blockquote:
      'border border-navy-900 bg-primary-50 px-5 py-4 mb-6 text-navy-800 text-base leading-relaxed [&>p:last-child]:mb-0',
    code: 'bg-navy-50 text-navy-900 px-1.5 py-0.5 rounded-sm text-sm font-mono border border-navy-200',
    pre: 'bg-navy-950 text-navy-100 p-4 rounded-sm overflow-x-auto mb-6 font-mono text-sm leading-relaxed',
    a: 'text-primary-700 hover:text-primary-900 underline decoration-primary-300 underline-offset-4 hover:decoration-primary-700 font-semibold transition-colors duration-200',
    strong: 'font-bold text-navy-900',
    em: 'italic text-navy-800',
    hr: 'hidden',
    table: 'w-full border-collapse border border-navy-900 min-w-max',
    thead: 'bg-navy-50 border-b border-navy-900',
    tbody: '',
    tr: 'border-b border-navy-200 last:border-b-0 hover:bg-primary-50 transition-colors [&:hover_td:first-child]:bg-primary-50',
    th: 'slug text-left py-3 px-4 text-navy-700 border-r border-navy-200',
    td: 'py-3 px-4 text-navy-800 border-r border-navy-200 text-base align-top',
  },
};

// Available themes
export const typographyThemes: Record<string, TypographyTheme> = {
  default: defaultTheme,
};

/**
 * Get a typography theme by name
 */
export function getTypographyTheme(
  themeName: string = 'default'
): TypographyTheme {
  return typographyThemes[themeName] || defaultTheme;
}

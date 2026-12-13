/**
 * Table component with view toggle functionality
 */

import {
  type ReactNode,
  type HTMLAttributes,
  useState,
  useMemo,
  useEffect,
  useRef,
} from 'react';
import { Table, List } from 'lucide-react';
import { type TypographyTheme } from './typographyThemes';

type ReactElement = {
  props?: { children?: ReactNode; className?: string };
  key?: string;
};

const extractTextFromChildren = (children: ReactNode): string[] => {
  const texts: string[] = [];

  const processNode = (node: ReactNode): void => {
    if (typeof node === 'string') {
      const trimmed = node.trim();
      if (trimmed) texts.push(trimmed);
    } else if (typeof node === 'number') {
      texts.push(node.toString());
    } else if (Array.isArray(node)) {
      node.forEach(processNode);
    } else if (node && typeof node === 'object' && 'props' in node) {
      const nodeProps = node as ReactElement;
      if (nodeProps.props?.children) {
        processNode(nodeProps.props.children);
      }
    }
  };

  processNode(children);
  return texts;
};

const extractCellNodes = (rowChildren: ReactNode): ReactNode[] => {
  if (!Array.isArray(rowChildren)) return [];
  return rowChildren
    .filter(child => child && typeof child === 'object' && 'props' in child)
    .map(child => (child as ReactElement).props?.children ?? null);
};

const extractBodyRowNodes = (bodyChildren: ReactNode): ReactNode[][] => {
  const rows: ReactNode[][] = [];

  const processTr = (node: ReactNode): void => {
    if (Array.isArray(node)) {
      node.forEach(processTr);
    } else if (node && typeof node === 'object' && 'props' in node) {
      const el = node as ReactElement;
      if (el.key?.includes('tr') || el.props?.className?.includes('tr')) {
        const cells = extractCellNodes(el.props?.children);
        if (cells.length > 0) rows.push(cells);
      } else if (el.props?.children) {
        processTr(el.props.children);
      }
    }
  };

  processTr(bodyChildren);
  return rows;
};

// Matches Tailwind v4's sm breakpoint (40rem) even when the reader has a
// larger browser default font size. Uses min-width (not Level 4 range syntax)
// because JS matchMedia strings are not downleveled for Safari < 16.4.
const WIDE_QUERY = '(min-width: 40rem)';

// Custom Table Component with view toggle
export const TableWithToggle = ({
  children,
  theme,
  ...props
}: {
  children: ReactNode;
  theme: TypographyTheme;
} & HTMLAttributes<HTMLTableElement>) => {
  // Phones (below the sm breakpoint) start in list view, decided before the
  // first paint so the table never flashes wide and then switches. Until the
  // reader explicitly picks a view, follow rotation / breakpoint changes;
  // once they choose, keep their choice.
  const userChose = useRef(false);
  const [viewMode, setViewMode] = useState<'table' | 'list'>(() =>
    window.matchMedia(WIDE_QUERY).matches ? 'table' : 'list'
  );

  useEffect(() => {
    const media = window.matchMedia(WIDE_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (!userChose.current) {
        setViewMode(event.matches ? 'table' : 'list');
      }
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const chooseView = (mode: 'table' | 'list') => {
    userChose.current = true;
    setViewMode(mode);
  };

  // Extract headers once so both the list view and the scrollable table
  // region's accessible name can identify each table on multi-table pages.
  const tableData = useMemo(() => {
    const headers: string[] = [];
    const rows: ReactNode[][] = [];

    const processTableElement = (element: ReactNode): void => {
      if (
        typeof element === 'object' &&
        element !== null &&
        'props' in element
      ) {
        const el = element as ReactElement;

        if (
          el.key?.includes('thead') ||
          el.props?.className?.includes('thead')
        ) {
          headers.push(...extractTextFromChildren(el.props?.children));
        } else if (
          el.key?.includes('tbody') ||
          el.props?.className?.includes('tbody')
        ) {
          if (viewMode === 'list') {
            rows.push(...extractBodyRowNodes(el.props?.children));
          }
        } else if (el.props?.children) {
          if (Array.isArray(el.props.children)) {
            el.props.children.forEach(processTableElement);
          } else {
            processTableElement(el.props.children);
          }
        }
      }
    };

    if (Array.isArray(children)) {
      children.forEach(processTableElement);
    } else {
      processTableElement(children);
    }

    return { headers, rows };
  }, [children, viewMode]);

  // Only make the wrapper a focusable landmark when the table actually
  // overflows sideways, so tables that fit add no redundant Tab stop or
  // landmark noise (WCAG 2.1.1).
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    if (viewMode !== 'table') {
      setCanScroll(false);
      return;
    }
    const el = scrollRef.current;
    if (!el) return;
    const measure = () => {
      setCanScroll(el.scrollWidth > el.clientWidth + 1);
    };
    measure();
    const observer =
      'ResizeObserver' in window ? new ResizeObserver(measure) : null;
    if (observer) {
      observer.observe(el);
      const tableEl = el.firstElementChild;
      if (tableEl) observer.observe(tableEl);
    }
    window.addEventListener('resize', measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [viewMode, children]);

  const regionLabel =
    tableData.headers.length > 0
      ? `Table: ${tableData.headers.join(', ')}, scrolls sideways`
      : 'Table, scrolls sideways';

  return (
    <div className="-mx-5 sm:mx-0 mb-6">
      {/* View toggle: one segmented control, flat and ruled. */}
      <div className="flex justify-end mb-3 px-5 sm:px-0">
        <div
          role="group"
          aria-label="Show this table as"
          className="inline-flex rounded-sm border border-navy-900 overflow-hidden [&>button+button]:border-l [&>button+button]:border-navy-900"
        >
          <button
            type="button"
            onClick={() => chooseView('table')}
            aria-pressed={viewMode === 'table'}
            className={`inline-flex items-center gap-2 min-h-10 px-3 text-sm font-semibold transition-colors ${
              viewMode === 'table'
                ? 'bg-navy-900 text-white'
                : 'bg-white text-navy-900 hover:bg-primary-50'
            }`}
          >
            <Table size={16} aria-hidden="true" />
            Table
          </button>
          <button
            type="button"
            onClick={() => chooseView('list')}
            aria-pressed={viewMode === 'list'}
            className={`inline-flex items-center gap-2 min-h-10 px-3 text-sm font-semibold transition-colors ${
              viewMode === 'list'
                ? 'bg-navy-900 text-white'
                : 'bg-white text-navy-900 hover:bg-primary-50'
            }`}
          >
            <List size={16} aria-hidden="true" />
            List
          </button>
        </div>
      </div>

      {viewMode === 'table' ? (
        // Focusable only when the table actually overflows sideways
        <div
          ref={scrollRef}
          className="overflow-x-auto"
          role={canScroll ? 'region' : undefined}
          aria-label={canScroll ? regionLabel : undefined}
          tabIndex={canScroll ? 0 : undefined}
        >
          <table
            className={`${theme.components.table} sticky-table`}
            style={
              {
                '--first-col-width': '12rem',
              } as React.CSSProperties
            }
            {...props}
          >
            {children}
          </table>
        </div>
      ) : (
        <div className="divide-y divide-navy-200 border-y border-navy-900">
          {tableData?.rows && tableData.rows.length > 0 ? (
            tableData.rows.map((row, index) => (
              <div key={index} className="py-4 px-5 sm:px-0">
                <dl className="grid gap-3">
                  {tableData.headers.map((header, headerIndex) => (
                    <div
                      key={headerIndex}
                      className="flex flex-col sm:flex-row sm:items-baseline"
                    >
                      <dt className="slug text-navy-500 mb-1 sm:mb-0 sm:w-1/3 sm:pr-4">
                        {header}
                      </dt>
                      <dd className="text-navy-800 text-base sm:w-2/3 [&_li]:!text-base [&_p]:!text-base [&_p]:!mb-0">
                        {row[headerIndex] ?? ''}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))
          ) : (
            <p className="py-4 px-5 sm:px-0 text-base text-navy-800">
              This table can't be shown as a list. Switch back to the table
              view.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

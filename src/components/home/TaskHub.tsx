import { useId, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { HOTLINE_CATEGORIES } from '../../data/hotlines';
import SheetBand from '../ui/SheetBand';
import { getTaskVerbs } from '../../data/yamlLoader';
import { threadClass } from '../../lib/threads';
import { cn } from '../../lib/utils';
import { preloadGuideProps } from '../../lib/preloadGuide';

// The Report verb has one guide, so its panel would leave a hole under the
// shared height. The city's reports line fills it with something useful.
const REPORTS_HOTLINE = HOTLINE_CATEGORIES.flatMap(c => c.hotlines).find(
  h => h.id === 'reports'
);

/**
 * "I want to…": the task sheet beside the lead. Verbs are tabs in a 3 × 2
 * grid; the panel shows one verb's guides in full.
 * Every task is one tap from its guide. Tabs follow the WAI-ARIA tabs
 * pattern (arrow keys move between verbs, Home/End jump to the ends).
 */
export default function TaskHub() {
  const verbs = useMemo(() => getTaskVerbs(), []);
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  if (verbs.length === 0) return null;

  const tabId = (i: number) => `${baseId}-tab-${i}`;
  const panelId = (i: number) => `${baseId}-panel-${i}`;
  const current = verbs[active];

  const focusTab = (i: number) => {
    const next = (i + verbs.length) % verbs.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => focusTab(i + 1),
      ArrowRight: () => focusTab(i + 1),
      ArrowUp: () => focusTab(i - 1),
      ArrowLeft: () => focusTab(i - 1),
      Home: () => focusTab(0),
      End: () => focusTab(verbs.length - 1),
    };
    const action = keys[e.key];
    if (action) {
      e.preventDefault();
      action();
    }
  };

  const count = current.tasks.length;

  return (
    <section
      id="tasks"
      aria-labelledby={`${baseId}-title`}
      className="flex flex-col rounded-sm border border-navy-200 bg-white px-5 pb-5 pt-2 sm:px-6 sm:pb-6"
    >
      <SheetBand
        id={`${baseId}-title`}
        title="I want to…"
        slug={`${count} ${count === 1 ? 'guide' : 'guides'}`}
        className="border-t-0"
      />

      <div
        role="tablist"
        aria-label="What you want to do"
        className="grid grid-cols-3 border border-navy-900 rounded-sm overflow-hidden"
      >
        {verbs.map((verb, i) => {
          const selected = i === active;
          return (
            <button
              key={verb.id}
              ref={el => {
                tabRefs.current[i] = el;
              }}
              id={tabId(i)}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId(i)}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={e => onKeyDown(e, i)}
              className={cn(
                'min-h-12 px-2 sm:px-3 py-2 text-sm sm:text-base font-semibold leading-tight text-center transition-colors',
                'border-navy-200 [&:not(:nth-child(3n+1))]:border-l [&:nth-child(n+4)]:border-t',
                selected
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-navy-900 hover:bg-primary-50'
              )}
            >
              {verb.label}
            </button>
          );
        })}
      </div>

      {/* Every verb's panel is laid out in the same grid cell and only the
          active one is visible, so the panel always takes the height of the
          tallest verb and the lead does not jump when a tab changes. Hidden
          panels use visibility, which also takes them out of the tab order
          and the accessibility tree. */}
      <div className="grid flex-1">
        {verbs.map((verb, i) => (
          <div
            key={verb.id}
            id={panelId(i)}
            role="tabpanel"
            aria-labelledby={tabId(i)}
            className={cn('[grid-area:1/1]', i !== active && 'invisible')}
          >
            <ul>
              {verb.tasks.map(task => (
                <li key={task.href} className="border-b border-navy-200">
                  <Link
                    to={task.href}
                    {...preloadGuideProps(task.href)}
                    className="group grid grid-cols-[0.625rem_1fr_auto] items-center gap-x-3.5 gap-y-1 min-h-16 py-3.5"
                  >
                    <span
                      className={cn('size-2.5', threadClass(task.categorySlug))}
                      aria-hidden="true"
                    />
                    <span className="font-semibold text-base sm:text-lg leading-snug text-navy-900 group-hover:text-primary-700 group-hover:underline underline-offset-4">
                      {task.label}
                    </span>
                    <ArrowRight
                      className="h-5 w-5 text-primary-600 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    {task.description && (
                      <span className="col-start-2 hidden sm:block text-sm leading-snug text-navy-700">
                        {task.description}
                      </span>
                    )}
                    <span className="col-start-2 slug text-navy-500">
                      {task.categoryName}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {verb.id === 'report' && REPORTS_HOTLINE && (
              <div className="pt-4">
                <p className="text-sm leading-snug text-navy-700">
                  Or call or text {REPORTS_HOTLINE.label}:
                </p>
                <ul className="mt-1 flex flex-wrap gap-x-7">
                  {REPORTS_HOTLINE.numbers.map(n => (
                    <li key={n.tel}>
                      <a
                        href={`tel:${n.tel}`}
                        className="group inline-flex min-h-11 items-center gap-2 font-mono text-base font-medium tabular-nums text-navy-900 underline-offset-4 hover:text-primary-700 hover:underline"
                      >
                        <Phone
                          className="h-4 w-4 shrink-0 text-hotline"
                          aria-hidden="true"
                        />
                        <span className="underline decoration-navy-200 underline-offset-4 group-hover:decoration-primary-700">
                          {n.number}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <Link
          to="/services"
          className="inline-flex items-center min-h-12 font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900 hover:decoration-2"
        >
          See all services
        </Link>
        <Link
          to="/hotlines"
          className="inline-flex items-center gap-2 min-h-12 font-semibold text-hotline-deep hover:underline underline-offset-4"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call a hotline
        </Link>
      </div>
    </section>
  );
}

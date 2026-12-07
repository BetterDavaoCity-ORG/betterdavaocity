import { useId, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import SheetBand from '../ui/SheetBand';
import { getTaskVerbs } from '../../data/yamlLoader';
import { threadClass } from '../../lib/threads';
import { cn } from '../../lib/utils';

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
  const panelId = `${baseId}-panel`;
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
      className="flex flex-col bg-white border border-navy-900 border-t-0 lg:border-l-0 -mx-5 sm:mx-0 max-sm:border-x-0"
    >
      <SheetBand
        id={`${baseId}-title`}
        title="I want to…"
        slug={`${count} ${count === 1 ? 'guide' : 'guides'}`}
      />

      <div
        role="tablist"
        aria-label="What you want to do"
        className="grid grid-cols-3 border-b border-navy-900"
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
              aria-controls={panelId}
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

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(active)}
        className="flex-1"
      >
        <ul>
          {current.tasks.map(task => (
            <li key={task.href} className="border-b border-navy-100">
              <Link
                to={task.href}
                className="group grid grid-cols-[0.625rem_1fr_auto] items-center gap-x-3.5 gap-y-1 min-h-16 px-4 sm:px-5 py-3.5 hover:bg-primary-50"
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
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-4 border-t border-navy-900">
        <Link
          to="/services"
          className="inline-flex items-center min-h-12 px-4 sm:px-5 font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900"
        >
          See all services
        </Link>
        <Link
          to="/hotlines"
          className="inline-flex items-center gap-2 min-h-12 px-4 sm:px-5 font-semibold text-hotline-deep hover:underline underline-offset-4"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call a hotline
        </Link>
      </div>
    </section>
  );
}

import { useId, useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';

export interface DistrictArea {
  district: string;
  areas: { name: string; barangays: string[] }[];
}

interface Match {
  barangay: string;
  area: string;
  district: string;
}

const MAX_RESULTS = 8;

/** Lowercase, strip accents and punctuation, and drop a leading
 * "barangay"/"brgy" so "Brgy. Sto Nino" finds "Sto. Niño". */
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/^\s*(barangay|brgy)\s+/, '')
    .trim();
}

/** Poblacion barangays are numbered ("1-A"); show them as "Barangay 1-A". */
const displayName = (barangay: string) =>
  /^\d/.test(barangay) ? `Barangay ${barangay}` : barangay;

export default function BarangayFinder({
  districtAreas,
  anchorFor,
}: {
  districtAreas: DistrictArea[];
  anchorFor: (district: string) => string;
}) {
  const inputId = useId();
  const statusId = useId();
  const [query, setQuery] = useState('');

  const index = useMemo(
    () =>
      districtAreas.flatMap(({ district, areas }) =>
        areas.flatMap(({ name, barangays }) =>
          barangays.map(barangay => ({
            barangay,
            area: name,
            district,
            key: normalize(`${displayName(barangay)} ${barangay}`),
            areaKey: normalize(name),
          }))
        )
      ),
    [districtAreas]
  );

  const q = normalize(query);
  const matches: Match[] = useMemo(() => {
    if (!q) return [];
    // Barangay names that start with the query rank first, then names that
    // contain it, then whole administrative districts ("Toril").
    const starts = index.filter(
      e => e.key.startsWith(q) || e.key.includes(` ${q}`)
    );
    const contains = index.filter(
      e => !starts.includes(e) && e.key.includes(q)
    );
    const byArea = index.filter(
      e =>
        !starts.includes(e) && !contains.includes(e) && e.areaKey.startsWith(q)
    );
    return [...starts, ...contains, ...byArea];
  }, [index, q]);

  const shown = matches.slice(0, MAX_RESULTS);
  const typed = query.trim();
  // Echo at most 40 characters of what was typed, so a pasted paragraph
  // cannot push the message off the screen.
  const echo = typed.length > 40 ? `${typed.slice(0, 40)}…` : typed;
  // Just "Brgy." or "Barangay": the resident is still typing, so wait.
  const stillTyping = /^(barangay|brgy)\.?$/i.test(typed);
  const status =
    !typed || stillTyping
      ? ''
      : matches.length === 0
        ? `No barangay matches “${echo}”. Check the spelling, or pick a district above.`
        : matches.length > MAX_RESULTS
          ? `${matches.length} matches. Showing the first ${MAX_RESULTS}; type more of the name to narrow it down.`
          : `${matches.length} ${matches.length === 1 ? 'match' : 'matches'}.`;

  return (
    <div className="mt-6">
      <label
        htmlFor={inputId}
        className="block text-lg font-bold text-navy-900 mb-2"
      >
        Not sure? Type your barangay
      </label>
      <div className="relative max-w-md">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-[1.125rem] w-[1.125rem] -translate-y-1/2 text-navy-500"
          aria-hidden="true"
        />
        <input
          id={inputId}
          type="search"
          autoComplete="off"
          spellCheck={false}
          aria-describedby={statusId}
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="e.g. Mintal or 23-C"
          className="h-12 w-full rounded-sm border border-navy-900 bg-white pl-10 pr-4 text-base text-navy-900 placeholder:text-navy-500 focus:outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-500"
        />
      </div>

      <p
        id={statusId}
        role="status"
        className={
          status ? 'mt-2 max-w-md text-sm text-navy-700 break-words' : 'sr-only'
        }
      >
        {status}
      </p>

      {shown.length > 0 && (
        <ul className="mt-2 max-w-md divide-y divide-navy-200 border border-navy-900 bg-white">
          {shown.map(m => (
            <li key={`${m.area}-${m.barangay}`}>
              <a
                href={`#${anchorFor(m.district)}`}
                className="flex min-h-12 items-center justify-between gap-3 px-4 py-2.5 hover:bg-primary-50"
              >
                <span className="min-w-0">
                  <span className="block font-semibold text-navy-900">
                    {displayName(m.barangay)}
                  </span>
                  <span className="block text-sm text-navy-700">
                    {m.area} area
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 font-bold text-primary-700">
                  {m.district}
                  <ArrowRight className="h-[1em] w-[1em]" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

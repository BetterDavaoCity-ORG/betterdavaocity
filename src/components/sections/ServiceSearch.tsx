import { useEffect, useId, useState } from 'react';
import { Search } from 'lucide-react';
import { threadClass } from '../../lib/threads';
import {
  useServiceSearch,
  type SearchItem,
} from '../../hooks/useServiceSearch';

function highlight(text: string, query: string) {
  if (!query.trim()) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-primary-100 text-navy-900 px-0.5">
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  );
}

function SearchResultItem({
  id,
  item,
  query,
  active,
  onSelect,
  onHover,
}: {
  id: string;
  item: SearchItem;
  query: string;
  active: boolean;
  onSelect: (item: SearchItem) => void;
  onHover: () => void;
}) {
  return (
    <li
      id={id}
      role="option"
      aria-selected={active}
      onMouseDown={e => {
        e.preventDefault();
        onSelect(item);
      }}
      onMouseEnter={onHover}
      className={`cursor-pointer px-4 py-3 text-base flex items-center gap-3 border-t border-navy-100 first:border-t-0 transition-colors ${
        active ? 'bg-primary-50' : ''
      }`}
    >
      <span
        className={`size-2.5 shrink-0 ${
          item.type === 'service'
            ? threadClass(item.categorySlug)
            : 'bg-navy-400'
        }`}
        aria-hidden="true"
      />
      <div className="flex flex-col flex-1 gap-0.5 leading-tight">
        <span className="text-navy-900 font-semibold">
          {highlight(item.name, query)}
        </span>
        <span className="slug text-navy-500">{item.categoryName}</span>
      </div>
      <span className="slug text-primary-700">{item.type}</span>
    </li>
  );
}

/** Search on the lead sheet: a flat white field joined to a navy button. */
export function ServiceSearch() {
  const {
    query,
    setQuery,
    showDropdown,
    setShowDropdown,
    results,
    inputRef,
    dropdownRef,
    handleSearch,
    handleSelect,
  } = useServiceSearch();
  const [activeIndex, setActiveIndex] = useState(-1);
  const baseId = useId();
  const inputId = `${baseId}-input`;
  const listId = `${baseId}-results`;
  const optionId = (i: number) => `${baseId}-option-${i}`;

  const isOpen = showDropdown && results.length > 0;

  // Read out how many matches appeared (debounced so typing doesn't queue an
  // announcement on every keystroke), and show a visible note right away when
  // nothing matches (an empty dropdown otherwise looks like the field did nothing).
  const typed = showDropdown && query.trim() !== '';
  const noMatch = typed && results.length === 0;
  const noMatchText =
    'No service or office matches that yet. Try another word, such as “permit” or “clearance”.';
  const status = !typed
    ? ''
    : noMatch
      ? noMatchText
      : `Showing ${results.length} ${results.length === 1 ? 'match' : 'matches'}. Use the up and down arrows to choose.`;

  const [announced, setAnnounced] = useState('');
  useEffect(() => {
    if (!status) {
      setAnnounced('');
      return;
    }
    const timer = window.setTimeout(() => setAnnounced(status), 500);
    return () => window.clearTimeout(timer);
  }, [status]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' && results.length > 0) {
      e.preventDefault();
      setShowDropdown(true);
      setActiveIndex(i => (i + 1) % results.length);
    } else if (e.key === 'ArrowUp' && results.length > 0) {
      e.preventDefault();
      setShowDropdown(true);
      setActiveIndex(i => (i <= 0 ? results.length - 1 : i - 1));
    } else if (e.key === 'Enter' && isOpen && activeIndex >= 0) {
      e.preventDefault();
      handleSelect(results[activeIndex]);
      setActiveIndex(-1);
    } else if (e.key === 'Escape') {
      setShowDropdown(false);
      setActiveIndex(-1);
    }
  };

  return (
    <div>
      <label htmlFor={inputId} className="block font-bold text-base mb-2">
        Search services and offices
      </label>

      <div className="relative">
        <form onSubmit={handleSearch} role="search" className="flex">
          <div className="relative flex-1 min-w-0">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 h-[1.125rem] w-[1.125rem] text-navy-500 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id={inputId}
              ref={inputRef}
              type="search"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={isOpen}
              aria-controls={listId}
              aria-activedescendant={
                isOpen && activeIndex >= 0 ? optionId(activeIndex) : undefined
              }
              autoComplete="off"
              value={query}
              onChange={e => {
                setQuery(e.target.value);
                setShowDropdown(true);
                setActiveIndex(-1);
              }}
              onFocus={() => setShowDropdown(true)}
              onKeyDown={onKeyDown}
              placeholder="e.g. permit, scholarship"
              className="w-full h-13 bg-white rounded-l-sm border border-r-0 border-navy-900 pl-10 pr-3 text-base text-navy-900 placeholder:text-navy-500 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
            />
          </div>
          <button
            type="submit"
            className="shrink-0 h-13 px-5 sm:px-7 rounded-r-sm bg-navy-900 text-white font-bold transition-[box-shadow,background-color] hover:bg-navy-800 hover:shadow-[inset_0_-3px_0_var(--color-accent-500)]"
          >
            Search
          </button>
        </form>

        <p role="status" className="sr-only">
          {announced}
        </p>
        {noMatch && (
          <p className="mt-2 text-base text-navy-800">{noMatchText}</p>
        )}

        <div
          ref={dropdownRef}
          className={
            isOpen
              ? 'absolute top-full left-0 right-0 mt-1 bg-white text-navy-900 border border-navy-900 rounded-sm z-50 overflow-hidden'
              : 'hidden'
          }
        >
          <ul
            id={listId}
            role="listbox"
            aria-label="Matching services and offices"
          >
            {isOpen &&
              results.map((item, i) => (
                <SearchResultItem
                  key={item.id}
                  id={optionId(i)}
                  item={item}
                  query={query}
                  active={i === activeIndex}
                  onSelect={handleSelect}
                  onHover={() => setActiveIndex(i)}
                />
              ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

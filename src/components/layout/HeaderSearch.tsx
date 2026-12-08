import { useId } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { cn } from '../../lib/utils';
import { searchResultsPath } from '../../lib/search';

/**
 * A compact search field for the header. It sends the query to the search
 * results page, which lists every matching guide.
 */
export default function HeaderSearch({
  className,
  onSearch,
  autoFocus,
}: {
  className?: string;
  /** Focus the field on mount, for when a button has just opened it. */
  autoFocus?: boolean;
  /** Called after a search is sent, e.g. to close the mobile menu. */
  onSearch?: () => void;
}) {
  const navigate = useNavigate();
  const inputId = useId();

  return (
    <form
      role="search"
      onSubmit={e => {
        e.preventDefault();
        const path = searchResultsPath(new FormData(e.currentTarget).get('q'));
        if (!path) return;
        navigate(path);
        e.currentTarget.reset();
        onSearch?.();
      }}
      className={cn(
        'flex h-11 rounded-sm border border-navy-900 bg-white overflow-hidden',
        className
      )}
    >
      <label htmlFor={inputId} className="sr-only">
        Search the guide
      </label>
      <input
        id={inputId}
        name="q"
        type="search"
        autoComplete="off"
        autoFocus={autoFocus}
        placeholder="Search"
        className="flex-1 min-w-0 px-3 text-base text-navy-900 placeholder:text-navy-500 focus:outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-500"
      />
      <button
        type="submit"
        className="shrink-0 inline-flex items-center justify-center w-11 bg-navy-900 text-white hover:bg-navy-800"
      >
        <Search className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
        <span className="sr-only">Search</span>
      </button>
    </form>
  );
}

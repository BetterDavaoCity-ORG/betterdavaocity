import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getAllServicePages,
  getOffices,
  normalizeForSearch,
  officeHref,
  officeSearchText,
} from '../data/yamlLoader';
import { searchResultsPath } from '../lib/search';

export interface SearchItem {
  id: string;
  name: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  type: 'service' | 'office';
  /** Where selecting the item goes. */
  href: string;
  /** Normalised text matched against the query. */
  searchText: string;
}

function buildSearchItems(): SearchItem[] {
  const items: SearchItem[] = [];

  // Only written guides: a listed page without Markdown would open
  // "Document Not Found", which the Services list already avoids.
  for (const page of getAllServicePages()) {
    if (!page.hasGuide) continue;
    items.push({
      id: `service-${page.categorySlug}-${page.slug}`,
      name: page.name,
      slug: page.slug,
      categorySlug: page.categorySlug,
      categoryName: page.categoryName,
      type: 'service',
      href: `/services/${page.categorySlug}/${page.slug}`,
      searchText: normalizeForSearch(`${page.name} ${page.categoryName}`),
    });
  }

  // Every office is searchable. One without its own page opens the
  // directory filtered to it, which still shows its phone numbers.
  for (const office of getOffices().pages) {
    items.push({
      id: `office-${office.slug}`,
      name: office.name,
      slug: office.slug,
      categorySlug: 'departments',
      categoryName: 'Departments and offices',
      type: 'office',
      href:
        officeHref(office) ??
        `/government/departments?q=${encodeURIComponent(office.name)}`,
      searchText: officeSearchText(office),
    });
  }

  return items;
}

export function useServiceSearch() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  // The data is bundled, so the list is built once, synchronously.
  const [allSearchItems] = useState(buildSearchItems);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {}, []);
  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const needle = normalizeForSearch(query.trim());
  const results = needle
    ? allSearchItems.filter(s => s.searchText.includes(needle)).slice(0, 8)
    : [];

  // Enter goes where the dropdown's matches are: the services list, or the
  // office directory when only offices match.
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const path = searchResultsPath(query);
    if (!path) return;
    setShowDropdown(false);
    const matching = allSearchItems.filter(s => s.searchText.includes(needle));
    const onlyOffices =
      matching.length > 0 && matching.every(s => s.type === 'office');
    navigate(
      onlyOffices
        ? path.replace(/^\/services/, '/government/departments')
        : path
    );
  };

  const handleSelect = (item: SearchItem) => {
    setShowDropdown(false);
    setQuery('');
    navigate(item.href);
  };

  return {
    query,
    setQuery,
    showDropdown,
    setShowDropdown,
    results,
    inputRef,
    dropdownRef,
    handleSearch,
    handleSelect,
  };
}

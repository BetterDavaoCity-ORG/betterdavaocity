import React, { useEffect, useRef, useState } from 'react';
import { X, Menu, ChevronDown, Phone, ArrowRight, Search } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from '../../hooks/useTranslation';
import { mainNavigation } from '../../data/navigation';
import { NAVBAR_HOTLINES as HOTLINES } from '../../data/hotlines';
import InfoStrip from './InfoStrip';
import TextSizeControl from './TextSizeControl';
import HeaderSearch from './HeaderSearch';

const MOBILE_LINK =
  'flex items-center min-h-11 px-4 text-base font-semibold text-navy-900 border-b border-navy-100 hover:bg-primary-50 hover:text-primary-600';

/** "Davao City Reports" reads as "Reports" in the tight mobile grid. */
const shortLabel = (label: string) => label.replace(/^Davao City\s+/i, '');

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuTopOffset, setMenuTopOffset] = useState(0);
  const navRef = useRef<HTMLElement>(null);
  // A desktop dropdown closed with Escape stays closed until the pointer or
  // focus leaves it, even though it is still hovered or focused.
  const [dismissedMenu, setDismissedMenu] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const { t } = useTranslation();

  // Close the menus whenever the page changes, including with Back.
  useEffect(() => {
    setIsOpen(false);
    setActiveMenu(null);
    setSearchOpen(false);
  }, [pathname]);

  // Escape closes the open mobile menu or search row and returns focus to
  // the button that opened it.
  useEffect(() => {
    if (!isOpen && !searchOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      // Let Escape clear a non-empty type="search" field natively before a
      // second press closes the menu or search row.
      if (
        event.target instanceof HTMLInputElement &&
        event.target.type === 'search' &&
        event.target.value !== ''
      ) {
        return;
      }
      if (isOpen) {
        setIsOpen(false);
        setActiveMenu(null);
        menuButtonRef.current?.focus();
      } else {
        setSearchOpen(false);
        searchButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, searchOpen]);

  const navLabel = (label: string) =>
    t(`navbar.${label.replace(' ', '').toLowerCase()}`, label);

  const closeMenu = () => {
    setIsOpen(false);
    setActiveMenu(null);
  };

  // Keep --nav-top in sync while the mobile menu is open (e.g., if the
  // reader toggles A++ inside the menu, rotates the phone, or scrolls up).
  useEffect(() => {
    if (!isOpen) return;
    const syncOffset = () => {
      const nav = navRef.current;
      const top = nav
        ? Math.max(0, Math.ceil(nav.getBoundingClientRect().top))
        : 0;
      setMenuTopOffset(top);
    };
    syncOffset();
    window.addEventListener('scroll', syncOffset, { passive: true });
    window.addEventListener('resize', syncOffset);
    const hotlineBar = navRef.current?.previousElementSibling;
    const observer =
      hotlineBar && 'ResizeObserver' in window
        ? new ResizeObserver(syncOffset)
        : null;
    if (hotlineBar && observer) observer.observe(hotlineBar);
    return () => {
      window.removeEventListener('scroll', syncOffset);
      window.removeEventListener('resize', syncOffset);
      observer?.disconnect();
    };
  }, [isOpen]);

  const toggleMenu = () => {
    if (isOpen) {
      closeMenu();
      return;
    }
    // Pin the sticky nav at the top before opening the menu so the viewport
    // height cap matches the space below it (not behind the hotline bar).
    const nav = navRef.current;
    if (nav && window.scrollY < nav.offsetTop) {
      window.scrollTo({ top: nav.offsetTop });
    }
    const remainingTop = nav
      ? Math.max(0, Math.ceil(nav.getBoundingClientRect().top))
      : 0;
    setMenuTopOffset(remainingTop);
    setIsOpen(true);
  };

  const toggleSubmenu = (label: string) =>
    setActiveMenu(activeMenu === label ? null : label);

  const featured = HOTLINES.filter(h => h.featured);
  const others = HOTLINES.filter(h => !h.featured);

  return (
    <>
      {/* ── Emergency hotlines: always visible, every breakpoint ── */}
      <div className="bg-navy-950 text-white" data-hotline-bar>
        {/* Mobile: the red 911 button, the three city numbers, then a link
            to every hotline. */}
        <div className="@container sm:hidden px-3 pt-2 pb-1">
          {featured.map(h => (
            <a
              key={h.number.tel}
              href={`tel:${h.number.tel}`}
              className="flex items-center justify-center gap-2 min-h-11 bg-hotline text-white rounded-sm font-extrabold text-base hover:bg-hotline-deep transition-colors press"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              Call {h.number.number} · Emergency
            </a>
          ))}
          {/* Three columns while they fit; at large text sizes the numbers
              stack one per line instead of breaking mid-number. */}
          <ul className="grid grid-cols-1 @[19rem]:grid-cols-3 gap-x-2 mt-1">
            {others.map(h => (
              <li key={h.number.tel}>
                <a
                  href={`tel:${h.number.tel}`}
                  aria-label={`Call ${h.label}, ${h.number.number}`}
                  className="flex items-center justify-between gap-3 @[19rem]:flex-col @[19rem]:justify-center @[19rem]:gap-0 min-h-11 py-1 text-center text-xs leading-tight hover:underline"
                >
                  <span className="font-bold">{shortLabel(h.label)}</span>
                  <span className="slug whitespace-nowrap tracking-normal">
                    {h.number.number}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <Link
            to="/hotlines"
            className="flex items-center justify-center min-h-9 text-xs font-semibold underline underline-offset-2 hover:no-underline"
          >
            View all hotlines
            <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Desktop: one centered row */}
        <div className="hidden sm:flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 px-4 py-1.5 text-xs">
          <Phone className="h-3.5 w-3.5 mr-1 shrink-0" aria-hidden="true" />
          <span className="slug font-semibold mr-2">Hotlines</span>
          {HOTLINES.map(h =>
            h.featured ? (
              <a
                key={h.number.tel}
                href={`tel:${h.number.tel}`}
                aria-label={`Call ${h.number.number}, ${h.label}`}
                className="inline-flex items-center gap-1.5 bg-hotline text-white font-extrabold px-3 py-1 rounded-sm hover:bg-hotline-deep transition-colors mx-1 press"
              >
                {h.number.number} Emergency
              </a>
            ) : (
              // Entries are spaced, not separated by pipes, so a wrapped row
              // never ends on a dangling separator.
              <a
                key={h.number.tel}
                href={`tel:${h.number.tel}`}
                className="px-2.5 py-1.5 whitespace-nowrap hover:underline"
              >
                <span className="font-bold">{shortLabel(h.label)}</span>{' '}
                <span className="slug">{h.number.number}</span>
              </a>
            )
          )}
          <Link
            to="/hotlines"
            className="inline-flex items-center font-semibold px-2.5 py-1.5 underline underline-offset-2 hover:no-underline"
          >
            View all
            <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <nav
        ref={navRef}
        className="bg-white border-b border-navy-900 sticky top-0 z-50"
        aria-label="Main"
      >
        <div className="site-container">
          <div className="flex items-center gap-3 lg:gap-4 xl:gap-6 h-16 lg:h-19">
            {/* Below lg the logo gets whatever the Menu button leaves. When
                that is too narrow for the full logo (a small phone at A++),
                the same image is cropped to its eagle mark, which fills the
                left 331 of its 801 units, so only one file is downloaded.
                The tagline beside it shows where there is room: from sm
                until the desktop nav takes the row at lg, then again at 2xl. */}
            <div className="max-lg:@container flex-1 lg:flex-none min-w-0 flex items-center gap-3">
              <Link
                to="/"
                aria-label={`${import.meta.env.VITE_WEBSITE_URL || 'BetterDavaoCity.org'}, home`}
                className="flex w-fit max-w-full sm:shrink-0 items-center rounded-md"
              >
                <img
                  src="/BetterDavaoCity-logo-stacked.svg"
                  alt=""
                  width="801"
                  height="311"
                  className="h-14 lg:h-16 w-auto @max-[9.5rem]:h-12 @max-[9.5rem]:w-[calc(3rem*331/311)] @max-[9.5rem]:object-cover @max-[9.5rem]:object-left"
                />
              </Link>
              <p className="hidden sm:block lg:hidden 2xl:block max-w-48 min-w-0 pl-3 border-l border-navy-200 font-mono text-[0.625rem] leading-snug font-medium uppercase tracking-[0.08em] text-navy-700">
                The volunteer-run portal of Davao City, Philippines
              </p>
            </div>

            {/* Desktop navigation */}
            <ul className="hidden lg:flex items-center gap-1">
              {mainNavigation.map(item => (
                <li
                  key={item.label}
                  className="relative group"
                  onKeyDown={event => {
                    if (
                      event.key !== 'Escape' ||
                      !item.children ||
                      dismissedMenu === item.label
                    ) {
                      return;
                    }
                    event.preventDefault();
                    setDismissedMenu(item.label);
                    event.currentTarget.querySelector('a')?.focus();
                  }}
                  onMouseLeave={() => setDismissedMenu(null)}
                  onBlur={event => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setDismissedMenu(null);
                    }
                  }}
                >
                  <NavLink
                    to={item.href}
                    aria-haspopup={item.children ? 'true' : undefined}
                    className={({ isActive }) =>
                      `flex items-center px-2 xl:px-3.5 py-2.5 text-base font-semibold transition-colors ${
                        isActive
                          ? 'text-navy-900 shadow-[inset_0_-3px_0_var(--color-accent-500)]'
                          : 'text-navy-700 hover:text-primary-600 hover:shadow-[inset_0_-3px_0_var(--color-navy-200)]'
                      }`
                    }
                  >
                    {navLabel(item.label)}
                    {item.children && (
                      <ChevronDown
                        className="ml-1 h-4 w-4 text-navy-500 transition-transform duration-200 motion-reduce:transition-none group-hover:rotate-180 group-focus-within:rotate-180"
                        aria-hidden="true"
                      />
                    )}
                  </NavLink>
                  {item.children && (
                    <div
                      className={`absolute left-0 mt-px w-72 rounded-sm bg-white border border-navy-900 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-opacity duration-150 z-50 overflow-hidden ${dismissedMenu === item.label ? 'invisible! opacity-0!' : ''}`}
                    >
                      <ul className="py-2">
                        {item.children.map(child => (
                          <li key={child.label}>
                            <Link
                              to={child.href}
                              className="flex items-center min-h-11 px-5 text-sm text-navy-800 border-t border-navy-100 first:border-t-0 hover:bg-primary-50 hover:text-primary-700 focus-visible:bg-primary-50"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {/* From lg to xl the nav and text-size control leave no room for
                the field at larger text sizes (the header overflowed), so
                there the field opens in its own row under the header. */}
            <HeaderSearch className="hidden xl:flex flex-1 min-w-[9rem] max-w-[20rem] ml-auto" />

            <div className="hidden lg:flex items-center gap-3 xl:gap-5 ml-auto xl:ml-0">
              <button
                type="button"
                ref={searchButtonRef}
                onClick={() => setSearchOpen(open => !open)}
                aria-expanded={searchOpen}
                aria-controls="header-search-row"
                className="xl:hidden shrink-0 inline-flex items-center justify-center size-11 rounded-sm border border-navy-900 text-navy-900 hover:bg-primary-50"
              >
                {searchOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Search className="h-5 w-5" aria-hidden="true" />
                )}
                <span className="sr-only">
                  {searchOpen ? 'Close search' : 'Search the guide'}
                </span>
              </button>
              <TextSizeControl />
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              ref={menuButtonRef}
              onClick={toggleMenu}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="lg:hidden ml-auto shrink-0 inline-flex items-center gap-2 h-11 px-3.5 rounded-sm border border-navy-900 font-semibold text-navy-900 hover:bg-primary-50"
            >
              {isOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
              {isOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {/* lg–xl search row, opened by the search button above */}
        {searchOpen && (
          <div
            id="header-search-row"
            className="hidden lg:block xl:hidden border-t border-navy-200 bg-white"
          >
            <div className="site-container py-3">
              <HeaderSearch
                className="max-w-xl ml-auto"
                autoFocus
                onSearch={() => setSearchOpen(false)}
              />
            </div>
          </div>
        )}

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          style={
            menuTopOffset > 0
              ? ({ '--nav-top': `${menuTopOffset}px` } as React.CSSProperties)
              : undefined
          }
          className={`lg:hidden mobile-menu-scroll overflow-y-auto overscroll-contain ${isOpen ? 'block' : 'hidden'}`}
        >
          <div className="site-container pt-3 pb-4 border-t border-navy-900 bg-white">
            <HeaderSearch className="mb-2" onSearch={closeMenu} />
            {mainNavigation.map(item =>
              item.children ? (
                <div key={item.label}>
                  <button
                    type="button"
                    onClick={() => toggleSubmenu(item.label)}
                    aria-expanded={activeMenu === item.label}
                    aria-controls={`mobile-submenu-${item.label}`}
                    className={`w-full justify-between ${MOBILE_LINK}`}
                  >
                    {navLabel(item.label)}
                    <ChevronDown
                      className={`h-5 w-5 transition-transform motion-reduce:transition-none ${
                        activeMenu === item.label ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {activeMenu === item.label && (
                    <ul
                      id={`mobile-submenu-${item.label}`}
                      className="pl-4 py-1 bg-navy-50"
                    >
                      <li>
                        <Link
                          to={item.href}
                          onClick={closeMenu}
                          className="flex items-center min-h-11 px-4 text-sm font-semibold text-primary-700 hover:bg-primary-50"
                        >
                          All {navLabel(item.label).toLowerCase()}
                        </Link>
                      </li>
                      {item.children.map(child => (
                        <li key={child.label}>
                          <Link
                            to={child.href}
                            onClick={closeMenu}
                            className="flex items-center min-h-11 px-4 text-sm text-navy-800 hover:bg-primary-50 hover:text-primary-600"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={closeMenu}
                  className={MOBILE_LINK}
                >
                  {navLabel(item.label)}
                </Link>
              )
            )}
            <div className="flex items-center gap-3 px-4 pt-3">
              <span className="text-sm font-semibold text-navy-900">
                Text size
              </span>
              <TextSizeControl />
            </div>
          </div>
        </div>
      </nav>

      <InfoStrip />
    </>
  );
};

export default Navbar;

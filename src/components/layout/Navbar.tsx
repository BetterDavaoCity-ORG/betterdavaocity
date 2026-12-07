import React, { useState } from 'react';
import { X, Menu, ChevronDown, Phone, ArrowRight, Search } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { mainNavigation } from '../../data/navigation';
import { NAVBAR_HOTLINES as HOTLINES } from '../../data/hotlines';
import InfoStrip from './InfoStrip';
import TextSizeControl from './TextSizeControl';
import Wordmark from './Wordmark';
import HeaderSearch from './HeaderSearch';

const MOBILE_LINK =
  'flex items-center min-h-11 px-4 text-base font-semibold text-navy-900 border-b border-navy-100 hover:bg-primary-50 hover:text-primary-600';

/** "Davao City Reports" reads as "Reports" in the tight mobile grid. */
const shortLabel = (label: string) => label.replace(/^Davao City\s+/i, '');

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const { t } = useTranslation('common');

  const navLabel = (label: string) =>
    t(`navbar.${label.replace(' ', '').toLowerCase()}`, label);

  const closeMenu = () => {
    setIsOpen(false);
    setActiveMenu(null);
  };

  const toggleMenu = () => (isOpen ? closeMenu() : setIsOpen(true));

  const toggleSubmenu = (label: string) =>
    setActiveMenu(activeMenu === label ? null : label);

  const featured = HOTLINES.filter(h => h.featured);
  const others = HOTLINES.filter(h => !h.featured);

  return (
    <>
      {/* ── Emergency hotlines: always visible, every breakpoint ── */}
      <div className="bg-hotline text-white" data-hotline-bar>
        {/* Mobile: one big 911 button, three city numbers, then all */}
        <div className="sm:hidden px-3 pt-2 pb-1">
          {featured.map(h => (
            <a
              key={h.number.tel}
              href={`tel:${h.number.tel}`}
              className="flex items-center justify-center gap-2 min-h-11 bg-white text-hotline-deep rounded-sm font-extrabold text-base hover:bg-red-50 transition-colors"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              Call {h.number.number} · Emergency
            </a>
          ))}
          <ul className="grid grid-cols-3 gap-x-2 mt-1">
            {others.map(h => (
              <li key={h.number.tel}>
                <a
                  href={`tel:${h.number.tel}`}
                  aria-label={`Call ${h.label}, ${h.number.number}`}
                  className="flex flex-col items-center justify-center min-h-11 py-1 text-center text-xs leading-tight hover:underline"
                >
                  <span className="font-bold">{shortLabel(h.label)}</span>
                  <span className="slug">{h.number.number}</span>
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
        <div className="hidden sm:flex flex-wrap items-center justify-center gap-x-1 gap-y-0.5 px-4 py-1.5 text-xs">
          <Phone className="h-3.5 w-3.5 mr-1 shrink-0" aria-hidden="true" />
          <span className="slug font-semibold mr-2">Hotlines</span>
          {HOTLINES.map(h =>
            h.featured ? (
              <a
                key={h.number.tel}
                href={`tel:${h.number.tel}`}
                aria-label={`Call ${h.number.number}, ${h.label}`}
                className="inline-flex items-center gap-1.5 bg-white text-hotline-deep font-extrabold px-3 py-1 rounded-sm hover:bg-red-50 transition-colors mx-1"
              >
                {h.number.number} Emergency
              </a>
            ) : (
              // Number and its separator stay together; the row wraps
              // between entries on tablets instead of running off-screen.
              <span
                key={h.number.tel}
                className="inline-flex items-center whitespace-nowrap"
              >
                <a
                  href={`tel:${h.number.tel}`}
                  className="px-2.5 py-1.5 hover:underline"
                >
                  <span className="font-bold">{shortLabel(h.label)}</span>{' '}
                  <span className="slug">{h.number.number}</span>
                </a>
                <span className="text-red-200 select-none" aria-hidden="true">
                  |
                </span>
              </span>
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
        className="bg-white border-b border-navy-900 sticky top-0 z-50"
        aria-label="Main"
      >
        <div className="site-container">
          <div className="flex items-center gap-3 lg:gap-4 xl:gap-6 h-16 lg:h-19">
            {/* Below lg the logo gets whatever the Menu button leaves. On a
                small phone at A++ that is too little for even "BetterDavao",
                so the name hides visually (still read out) and the eagle
                stays, instead of the name sliding under the Menu button. */}
            <div className="max-lg:@container flex-1 lg:flex-none min-w-0">
              <Link
                to="/"
                className="flex w-fit max-w-full items-center gap-2 rounded-md"
              >
                <img
                  src="/logo-masthead.png"
                  alt=""
                  width="160"
                  height="160"
                  className="h-10 w-10 lg:h-12 lg:w-12 shrink-0"
                />
                <span className="min-w-0 break-words font-extrabold tracking-tight text-navy-900 text-base lg:text-lg xl:text-xl leading-tight @max-[8.75rem]:sr-only">
                  <Wordmark name={import.meta.env.VITE_WEBSITE_URL} />
                </span>
              </Link>
            </div>

            {/* Desktop navigation */}
            <ul className="hidden lg:flex items-center gap-1">
              {mainNavigation.map(item => (
                <li key={item.label} className="relative group">
                  <NavLink
                    to={item.href}
                    aria-haspopup={item.children ? 'true' : undefined}
                    className={({ isActive }) =>
                      `flex items-center px-2 xl:px-3.5 py-2.5 text-base font-semibold transition-colors ${
                        isActive
                          ? 'text-navy-900 shadow-[inset_0_-3px_0_var(--color-accent-500)]'
                          : 'text-navy-700 hover:text-primary-600'
                      }`
                    }
                  >
                    {navLabel(item.label)}
                    {item.children && (
                      <ChevronDown
                        className="ml-1 h-4 w-4 text-navy-500 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                        aria-hidden="true"
                      />
                    )}
                  </NavLink>
                  {item.children && (
                    <div className="absolute left-0 mt-px w-72 rounded-sm bg-white border border-navy-900 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-opacity duration-150 z-50 overflow-hidden">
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
          className={`lg:hidden ${isOpen ? 'block' : 'hidden'}`}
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
                      className={`h-5 w-5 transition-transform ${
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

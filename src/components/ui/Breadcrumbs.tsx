import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Home } from 'lucide-react';
import { cn } from '../../lib/utils';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
  className?: string;
  /** Below sm, show only a link back to the parent page. The full trail
   * stays for screen readers. For pages whose title is long (guides),
   * so the trail does not repeat the h1 on a phone. */
  collapseOnPhone?: boolean;
}

const capitalize = (label: string) =>
  label.charAt(0).toUpperCase() + label.slice(1);

/**
 * Breadcrumb trail. Items flow inline and wrap like text, so a long page
 * title on a phone wraps onto the next line instead of squeezing the trail
 * into narrow columns.
 */
const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  className = '',
  collapseOnPhone = false,
}) => {
  const location = useLocation();

  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const segments = location.pathname.split('/').filter(Boolean);
    const crumbs: BreadcrumbItem[] = [{ label: 'Home', href: '/' }];
    let path = '';
    segments.forEach((segment, index) => {
      path += `/${segment}`;
      crumbs.push({
        label: segment
          .split('-')
          .map(word => capitalize(word))
          .join(' '),
        href: index === segments.length - 1 ? undefined : path,
      });
    });
    return crumbs;
  };

  const crumbs = items || generateBreadcrumbs();
  // The crumb kept on screen on phones: the last link before the current page.
  const parentIndex = collapseOnPhone
    ? crumbs.reduce(
        (last, c, i) => (c.href && i < crumbs.length - 1 ? i : last),
        -1
      )
    : -1;

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="text-sm leading-relaxed text-gray-700">
        {crumbs.map((item, index) => {
          const isLast = index === crumbs.length - 1;
          const isParent = index === parentIndex;
          return (
            <li
              key={index}
              className={cn(
                'inline',
                parentIndex >= 0 &&
                  !isParent &&
                  'max-sm:sr-only max-sm:focus-within:not-sr-only'
              )}
            >
              {isParent && (
                <ArrowLeft
                  className="sm:hidden inline h-4 w-4 mr-1 -mt-0.5 align-middle"
                  aria-hidden="true"
                />
              )}
              {index === 0 && (
                <Home
                  className="inline h-4 w-4 mr-1 -mt-0.5 align-middle"
                  aria-hidden="true"
                />
              )}
              {item.href && !isLast ? (
                <Link
                  to={item.href}
                  className="underline decoration-gray-300 underline-offset-2 hover:text-primary-600 hover:decoration-primary-600"
                >
                  {capitalize(item.label)}
                </Link>
              ) : (
                <span className="font-medium text-gray-900" aria-current="page">
                  {capitalize(item.label)}
                </span>
              )}
              {!isLast && (
                <ChevronRight
                  className={cn(
                    'inline h-4 w-4 mx-1 -mt-0.5 align-middle text-gray-600',
                    isParent && 'max-sm:hidden'
                  )}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;

import { Fragment } from 'react';

/** The site name ("BetterDavaoCity.org") with one line-break chance, before
 * its last capital, so on a narrow phone or at A++ it wraps to
 * "BetterDavao / City.org" instead of being cut off or pushing the page
 * sideways. Reads as one word on screen and to screen readers. Renders
 * nothing if the name is unset, rather than crashing the page. */
export default function Wordmark({ name = '' }: { name?: string }) {
  const breakAt = name.search(/[A-Z][^A-Z]*$/);
  const parts =
    breakAt > 0 ? [name.slice(0, breakAt), name.slice(breakAt)] : [name];
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <wbr />}
          {part}
        </Fragment>
      ))}
    </>
  );
}

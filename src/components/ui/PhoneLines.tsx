import { Phone } from 'lucide-react';
import type { PhoneLine } from '../../data/yamlLoader';
import { cn } from '../../lib/utils';

interface PhoneLinesProps {
  phones: PhoneLine[];
  /**
   * Who the lines reach, e.g. the office name. Read by screen readers in each
   * link's name, so a links list does not show dozens of "(082) 241-1000".
   */
  label?: string;
  className?: string;
}

/**
 * A list of office phone lines. Each number is a tel: link tall enough to tap
 * (44px with its padding), followed by its local or note.
 */
export default function PhoneLines({
  phones,
  label,
  className,
}: PhoneLinesProps) {
  if (phones.length === 0) return null;
  return (
    <ul className={cn('text-sm text-navy-700', className)}>
      {phones.map((line, i) => (
        // The same trunk line can repeat with a different local.
        <li key={`${line.tel}-${i}`} className="flex items-start gap-1.5">
          {/* Lines up with the number: the link's 0.75rem padding plus
              half the gap between the 1.25rem line and the 1em icon. */}
          <Phone
            className="h-[1em] w-[1em] mt-[0.94rem] shrink-0 text-hotline"
            aria-hidden="true"
          />
          <span>
            {/* The number and its comma never wrap apart, even at A++ on
                a narrow phone; the note wraps after them. */}
            <span className="whitespace-nowrap">
              {/* py-3 on 1.25rem text makes a 44px tap target. */}
              <a
                href={`tel:${line.tel}`}
                aria-label={
                  label
                    ? `Call ${label}: ${line.display}${line.note ? `, ${line.note}` : ''}`
                    : undefined
                }
                className="relative z-10 inline-block py-3 font-mono font-medium tabular-nums text-navy-900 underline decoration-navy-200 underline-offset-4 hover:text-primary-700 hover:decoration-primary-700"
              >
                {line.display}
              </a>
              {line.note && ','}
            </span>
            {line.note && ` ${line.note}`}
          </span>
        </li>
      ))}
    </ul>
  );
}

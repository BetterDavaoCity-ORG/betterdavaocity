/**
 * Optional "at a glance" block, read from the `summary` key of a companion
 * JSON:
 * - a service guide's (content/services/{category}/{slug}.json);
 * - an office page's (content/government/departments/{slug}.json), where
 *   OfficePage puts the directory's phone and head first. An office JSON may
 *   also list `services` ({ category, slug }) for the guides done there.
 * Use only facts already sourced in the page itself.
 */
import type { PhoneLine } from '../data/yamlLoader';

export interface GuideSummaryData {
  facts: {
    label: string;
    value: string;
    verified?: boolean;
    /** Shown as tappable phone lines in place of `value`. */
    phones?: PhoneLine[];
    /** Makes `value` a link: mailto:, tel: or https:// (opens a new tab). */
    href?: string;
    /**
     * Several answers to one label (e.g. two emails), one line each, in
     * place of `value` (leave it ""). Each line takes its own `href` and
     * `verified`.
     */
    lines?: { value: string; href?: string; verified?: boolean }[];
    /**
     * A place name to search in Google Maps, shown as an "Open in Google
     * Maps" link under `value`. Use a name that lands on one pin (check it
     * by hand), e.g. "Davao City Hall", not the full street address. When no
     * name lands on one pin, use the place's full link instead
     * (https://www.google.com/maps/place/…, without the part after "?"); it
     * opens that place as is.
     */
    map?: string;
  }[];
  source?: { label: string; url: string };
  action?: { label: string; url: string };
}

/** Reads `summary` from a guide's companion JSON, if it has a usable one. */
export function getGuideSummary(
  data: Record<string, unknown> | undefined
): GuideSummaryData | null {
  const summary = data?.summary as GuideSummaryData | undefined;
  return summary && Array.isArray(summary.facts) && summary.facts.length > 0
    ? summary
    : null;
}

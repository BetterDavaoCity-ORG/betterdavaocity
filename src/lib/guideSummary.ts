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

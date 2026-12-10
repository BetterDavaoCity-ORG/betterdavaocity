/**
 * Topic swatch colours. Each service topic keeps one colour, shown as a
 * small square beside the topic's label, so a resident can follow it from
 * the home page to the guide. Seven are sampled from "Davao's Golden Time
 * of 2021"; slate, moss and rust were added so no two topics share one.
 * Values are Tailwind classes backed by `--color-thread-*` tokens in
 * src/index.css. A new category without an entry falls back to indigo.
 */
const THREADS: Record<string, string> = {
  'health-services': 'bg-thread-red',
  education: 'bg-thread-amber',
  business: 'bg-thread-indigo',
  'social-welfare': 'bg-thread-teal',
  // Durian husk: Davao is the Durian Capital of the Philippines.
  'agriculture-fisheries': 'bg-thread-husk',
  'infrastructure-public-works': 'bg-thread-black',
  'garbage-waste-disposal': 'bg-thread-slate',
  environment: 'bg-thread-moss',
  'disaster-preparedness': 'bg-thread-rust',
  'housing-land-use': 'bg-thread-orchid',
};

export function threadClass(categorySlug: string): string {
  return THREADS[categorySlug] ?? 'bg-thread-indigo';
}

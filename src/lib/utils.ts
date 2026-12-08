import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export const getRandomNumber = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Guide titles end in " — Davao City" so search results name the city. On
 * the page itself the suffix repeats what the whole site is about, so the
 * visible heading and breadcrumb drop it; <title> and meta keep it.
 */
export function stripCitySuffix(title: string): string {
  return title.replace(/\s+[—–-]\s+Davao City\s*$/, '');
}

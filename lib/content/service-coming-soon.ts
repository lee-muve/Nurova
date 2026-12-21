/**
 * “Service Coming Soon”: switched on in the dashboard, it replaces a service
 * page (an assessment or support service) with one card saying the service
 * isn’t available yet, and a button to get in touch. Each page has its own
 * copy, so the wording fits that service.
 */
import { ROUTES } from '@/constants';

export interface ServiceComingSoon {
  /** Show the coming-soon card instead of the page. */
  enabled: boolean;
  /** The coral label above the card, usually the service’s name. */
  label: string;
  title: string;
  body: string;
  cta: string;
  href: string;
}

/** A page’s coming-soon card, switched off unless `enabled`. */
export const comingSoon = (label: string, body: string, enabled = false): ServiceComingSoon => ({
  enabled,
  label,
  title: 'Service Coming Soon',
  // Blank lines in the page's plain-text hero copy become paragraphs.
  body: body
    .split(/\n\s*\n/)
    .map((p) => `<p>${p.trim()}</p>`)
    .join(''),
  cta: 'Log a Query',
  href: ROUTES.contact,
});

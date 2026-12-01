import { business, mapAddress } from '../content/business.ts';
import { mapSearchUrl } from './maps.ts';
import { site } from './site.ts';
import { absoluteUrl } from './paths.ts';

/**
 * MedicalClinic JSON-LD derived from public site configuration and clinic details.
 * Uses PostalAddress, openingHoursSpecification, medicalSpecialty and priceRange.
 */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const { address } = business;
  const openingHoursSpecification = business.hours
    .filter((entry) => entry.opens && entry.closes)
    .map((entry) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.opens,
      closes: entry.closes,
    }));

  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: site.name,
    description: site.description || business.introduction,
    medicalSpecialty: 'Dermatologic',
    priceRange: business.priceRange,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    ...(address ? {
      address: {
        '@type': 'PostalAddress',
        streetAddress: address.streetAddress,
        addressLocality: address.addressLocality,
        ...(address.addressRegion ? { addressRegion: address.addressRegion } : {}),
        ...(address.postalCode ? { postalCode: address.postalCode } : {}),
        addressCountry: address.addressCountry,
      },
      hasMap: mapSearchUrl(mapAddress),
    } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

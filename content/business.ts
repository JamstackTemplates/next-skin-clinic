import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';

// Jamstacks setup rewrites these literals. Name, search description and time zone come from site.config.json.
export const headline: string = "Calm, clinical care for skin that needs a plan.";
export const introduction = "Every course begins with a consultation with a clinician, and a written plan you can take home and think over.";
export const publicEmail = "hello@porcelainskinclinic.co.uk";
export const publicPhone: string = "020 7946 0532";
export const postalAddress = "First floor, 9 Bentinck Mews\nMarylebone\nLondon\nW1U 2AP\nGB";
export const openingSchedule = "Tu-We 09:30–19:00; Th 09:30–20:00; Fr 09:30–18:00; Sa 09:00–16:00";

const landmark: string = "Two minutes' walk from Wigmore Hall; nearest Tube Bond Street.";
const [streetAddress, addressLocality, addressRegion, postalCode, addressCountry] = postalAddress.split('\n');
const localityLine = [addressLocality, addressRegion].filter(Boolean).join(', ');
const address = streetAddress ? {
  streetAddress,
  addressLocality,
  addressRegion,
  postalCode,
  addressCountry,
  localityLine,
  formatted: [streetAddress, [localityLine, postalCode].filter(Boolean).join(' ')].filter(Boolean).join(', '),
} : null;

export const mapAddress = address ? [address.formatted, address.addressCountry].filter(Boolean).join(', ') : '';

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export interface Clinician {
  /** Stable URL-safe identifier. */
  id: string;
  /** Two-letter porcelain roundel monogram. */
  monogram: string;
  /** Full name and title. */
  name: string;
  /** Clinical role at the clinic. */
  role: string;
  /** Clinical focus and training summary. */
  focus: string;
}

export interface PostalAddress {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
  localityLine: string;
  /** Single-line formatted address for display. */
  formatted: string;
}

export interface Business {
  headline: string;
  introduction: string;
  /** Public contact email, never a private notification destination. */
  email: string;
  /** Public telephone number (fictitious Ofcom drama range). */
  phone: string;
  /** Clinic postal address (fictitious). */
  address: PostalAddress | null;
  /** Plain-language walking directions and nearest Tube. */
  landmark: string;
  /** Price band for structured data. */
  priceRange: string;
  /** Same-day weekly opening hours, or an empty schedule. */
  hours: readonly OpeningHours[];
  /** Clinic practitioners. */
  clinicians: readonly Clinician[];
  /** Contact copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** No booking, payment or delivery promises. */
    introduction: string;
    /** Suggestions for the message, not additional form inputs. */
    usefulToInclude: readonly string[];
    /** Privacy reminder shown beside the suggestions. */
    privacyNote: string;
  };
}

export const business: Business = {
  headline,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  address,
  landmark,
  priceRange: '££',
  hours: parseOpeningHours(openingSchedule),
  clinicians: [
    {
      id: 'imogen-hale',
      monogram: 'IH',
      name: 'Dr Imogen Hale',
      role: 'Medical director · GP with a special interest in skin',
      focus:
        'Leads skin consultations, medical microneedling, medium-depth peels and IPL light plans, with a focus on acne, rosacea-prone redness and skin-of-colour safety.',
    },
    {
      id: 'tomasz-wren',
      monogram: 'TW',
      name: 'Tomasz Wren',
      role: 'Clinical nurse specialist in skin',
      focus:
        'Leads mandelic and glycolic peel courses, barrier-repair protocols, LED light therapy and mid-course clinical photography reviews.',
    },
  ],
  enquiries: {
    title: 'Enquire about a consultation.',
    introduction:
      "Send us a note and a clinician will reply within two working days to suggest a consultation time. Nothing is booked until we've confirmed it with you.",
    usefulToInclude: [
      "your main skin concern and how long you've had it",
      'any treatments or prescription skincare you’ve used',
      "whether you're pregnant or breastfeeding",
      'days and times that usually suit you',
      'the treatment you’re asking about, if any',
    ],
    privacyNote:
      "Please don't send photos or detailed medical history by email; we'll go through that together at consultation.",
  },
};

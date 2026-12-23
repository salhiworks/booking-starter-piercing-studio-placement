/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the studio',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the piercer',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the studio',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'the studio’s local time',
  /** One booking, singular and plural, and with its article. */
  booking: 'appointment',
  bookings: 'appointments',
  aBooking: 'an appointment',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Appointment', title: 'Choose your appointment' },
    time: { label: 'Day and time', title: 'Pick a day, then a time' },
    details: { label: 'Your details', title: 'Who should we expect?' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Price',
  /** Said under a price that is not free. */
  payNote: 'Paid at the studio, not online.',
  /** Said under a starting price ("from …"). */
  fromNote: 'Jewelry is priced on its own. You see the total before we start.',
  freeNote: 'No charge',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: 'The name on your photo ID, if you have one with you.',
  phoneHint: 'Only used if we need to reach you about this appointment.',
  notesLabel: 'Which place, which side',
  notesHint: '“Conch, left ear” is plenty. Please leave out health and card details.',

  /** Buttons. */
  confirmButton: 'Confirm my appointment',
  requestButton: 'Send my request',
  againButton: 'Book another appointment',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while the studio checks the calendar',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the studio',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  if (pending) return 'Until it’s confirmed, this is a request, not a confirmed time.';
  if (/parent|first lobes/i.test(serviceName)) return 'A parent or guardian comes too and stays in the room. Bring photo ID for the adult.';
  if (/styling|plan/i.test(serviceName)) return 'Wear what you usually wear in your ears. Tie long hair back if you can.';
  if (/change|check/i.test(serviceName)) return 'Leave the jewelry in until you get here. Bring the new piece if you already have one.';
  return 'Eat something first and bring photo ID. Tie long hair back if you can.';
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'card',
  picker: 'rows',
};

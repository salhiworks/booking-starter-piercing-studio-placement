import type { Preset } from '@profitstudio/booking-engine';

/**
 * Halo & Helix's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one appointment for one person with one piercer, at one station. The price is for the
 * piercing; the jewelry is chosen and priced at the tray (the page says so). The buffer is the time to clean
 * the station and set out new sterile packs. Every service is offered at every free time.
 */
export const sitePreset = {
  id: 'piercing-studio',
  label: 'Piercing Studio',
  terminology: { customer: 'client', customers: 'clients', booking: 'appointment', bookings: 'appointments' },
  previewBusiness: {
    name: 'Sample Piercing Studio',
    currency: 'USD',
    locale: 'en-US',
    contact: { email: 'hello@example.com', phone: '(718) 555-0162', address: '100 Example Street' },
  },
  policies: {
    slotIntervalMinutes: 15,
    minNoticeMinutes: 120,
    maxAdvanceDays: 60,
    autoConfirm: true,
    requirePhone: false,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  // Closed on Mondays and Tuesdays.
  workingHours: [
    { weekday: 3, start: '12:00', end: '20:00' },
    { weekday: 4, start: '12:00', end: '20:00' },
    { weekday: 5, start: '12:00', end: '20:00' },
    { weekday: 6, start: '11:00', end: '19:00' },
    { weekday: 7, start: '12:00', end: '18:00' },
  ],
  services: [
    {
      name: 'Single Piercing',
      description: 'One place, marked, checked in the mirror and pierced. Good for: a helix, a conch, one more lobe',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 4500,
      priceFrom: true,
    },
    {
      name: 'Pair of Piercings',
      description: 'Two places in one sitting, on one ear or both. Good for: both lobes, or a stack of two',
      durationMinutes: 30,
      bufferAfterMinutes: 10,
      priceCents: 8000,
      priceFrom: true,
    },
    {
      name: 'Ear Styling Session',
      description: 'We look at the whole ear, try jewelry against it and draw you a plan with an order to do it in. No piercing that day. Good for: three places or more',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 6000,
      priceFrom: false,
    },
    {
      name: 'Nostril or Septum',
      description: 'One nose piercing, marked from the front and from both sides. Good for: a first stud or a first ring',
      durationMinutes: 30,
      bufferAfterMinutes: 10,
      priceCents: 5500,
      priceFrom: true,
    },
    {
      name: 'Jewelry Change & Check',
      description: 'We look at how it sits, clean it and swap the piece, or fit a shorter post. Good for: a post that got too long',
      durationMinutes: 15,
      bufferAfterMinutes: 5,
      priceCents: 1500,
      priceFrom: false,
    },
    {
      name: 'First Lobes (with a parent)',
      description: 'Both lobes, slowly, with a parent or guardian in the room the whole time. Good for: someone who has asked for this themselves',
      durationMinutes: 30,
      bufferAfterMinutes: 15,
      priceCents: 7500,
      priceFrom: false,
    },
  ],
} satisfies Preset;

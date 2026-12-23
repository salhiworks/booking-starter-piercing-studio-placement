import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'piercing-studio-placement',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@haloandhelix.example',
  referencePrefix: 'HH',
  sampleNotes: ['Place: Conch, left ear.', 'Places: Lobe and Upper lobe. A friend is coming to watch.', 'I would like to see the small rings first.'],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Marisol Vega', email: 'marisol@example.com', phone: '(718) 555-0111' },
    { name: 'Teddy Okonkwo', email: 'teddy@example.com', phone: '(917) 555-0124' },
    { name: 'June Halloran', email: 'june@example.com', phone: '(347) 555-0137' },
    { name: 'Asha Menon', email: 'asha@example.com', phone: '(646) 555-0143' },
    { name: 'Casey Lindqvist', email: 'casey@example.com', phone: '(718) 555-0158' },
    { name: 'Noor Haddad', email: 'noor@example.com', phone: '(929) 555-0165' },
    { name: 'Dominic Ferro', email: 'dominic@example.com', phone: '(347) 555-0172' },
    { name: 'Wren Abara', email: 'wren@example.com', phone: '(917) 555-0179' },
    { name: 'Hana Sugimoto', email: 'hana@example.com', phone: '(646) 555-0186' },
    { name: 'Eli Brandt', email: 'eli@example.com', phone: '(718) 555-0193' },
  ],
};

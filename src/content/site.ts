import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to slant them. A full stop at the end becomes the coloured dot.';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Halo & Helix', maxLength: 28, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'The dots, the buttons and the aftercare panel. Text on it is chosen for you.', default: '#5b34d6' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The big ear. A visitor touches a place to see its name, the jewelry in it and the appointment to book.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'Headline', help: EMPHASIS, default: 'Pick a *place*.', maxLength: 80, required: true },
        { type: 'longText', id: 'hero.intro', label: 'Line under the headline', default: 'Nine places on one ear. Touch a dot and see what it is called.', maxLength: 140 },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book a time', maxLength: 28, required: true },
        { type: 'text', id: 'hero.one', label: 'Service for one place', help: 'The name of the service, as it is on the Services page.', default: 'Single Piercing', maxLength: 60 },
        { type: 'text', id: 'hero.two', label: 'Service for two places', help: 'The same, for two places picked on the ear.', default: 'Pair of Piercings', maxLength: 60 },
        { type: 'text', id: 'hero.more', label: 'Service for three or more', help: 'The same, for three places or more.', default: 'Ear Styling Session', maxLength: 60 },
        {
          type: 'image',
          id: 'hero.photo',
          label: 'The ear',
          help: 'The nine points and the close-ups belong to this picture. With your own photo the names are listed beside it instead.',
          default: { src: '/photos/ear-1400.webp', alt: 'A bare ear in profile, very close, with skin and lilac cloth around it', width: 1400, height: 792 },
          aspectRatio: 1.77,
        },
      ],
    },
    {
      id: 'places',
      label: 'The nine places',
      description: 'One or two short sentences for each place. They are shown beside the ear and in the list below it.',
      fields: [
        { type: 'text', id: 'places.title', label: 'Heading', help: EMPHASIS, default: 'Or read your way *around*.', maxLength: 80, required: true },
        { type: 'longText', id: 'places.helix', label: 'Helix', default: 'The outer rim, up top. A small stud first, and a ring once it has settled.', maxLength: 140 },
        { type: 'longText', id: 'places.flat', label: 'Flat', default: 'The smooth panel just inside the rim. There is room here for a little cluster.', maxLength: 140 },
        { type: 'longText', id: 'places.forward', label: 'Forward helix', default: 'The front of the rim, beside your face. One tiny stud, or a row of them.', maxLength: 140 },
        { type: 'longText', id: 'places.rook', label: 'Rook', default: 'The ridge above the bowl. A short curved bar, with a bead over it and a bead under.', maxLength: 140 },
        { type: 'longText', id: 'places.daith', label: 'Daith', default: 'The innermost fold, right above the ear canal. A ring sits best in it.', maxLength: 140 },
        { type: 'longText', id: 'places.tragus', label: 'Tragus', default: 'The small flap in front of the ear canal. A flat stud, close to the skin.', maxLength: 140 },
        { type: 'longText', id: 'places.conch', label: 'Conch', default: 'The bowl of the ear. One stud in the middle, or later a ring around the edge.', maxLength: 140 },
        { type: 'longText', id: 'places.upper', label: 'Upper lobe', default: 'Soft, and a little higher than a first piercing. A small stone looks right here.', maxLength: 140 },
        { type: 'longText', id: 'places.lobe', label: 'Lobe', default: 'The soft part you already know. A stud first, a snug ring later.', maxLength: 140 },
        {
          type: 'longText',
          id: 'places.note',
          label: 'Note after the list',
          default: 'Everything above the lobe is cartilage, and cartilage takes its time. Ask us what to expect before you choose. Some ears have no fold to hold a rook or a daith. We look first and tell you.',
          maxLength: 260,
        },
      ],
    },
    {
      id: 'services',
      label: 'Prices',
      description: 'The heading and the jewelry note. The services themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: EMPHASIS, default: 'What a visit *costs*.', maxLength: 80, required: true },
        { type: 'image', id: 'services.photo', label: 'Photo beside the prices', default: { src: '/photos/nose-800.webp', alt: 'A nose and mouth in profile with one tiny gold stud in the nostril', width: 800, height: 1071 }, aspectRatio: 0.75 },
        { type: 'text', id: 'jewelry.title', label: 'Jewelry: heading', help: EMPHASIS, default: 'Jewelry is *separate*.', maxLength: 60 },
        { type: 'longText', id: 'jewelry.text', label: 'Jewelry: text', default: 'You choose it at the tray, by the piece. You hear the whole price before we start.', maxLength: 200 },
        { type: 'image', id: 'jewelry.photo', label: 'Jewelry: wide photo', default: { src: '/photos/pieces-1400.webp', alt: 'Five small pieces of body jewelry in a row on lilac glass: a flat-back stud, a ring, a curved bar, a stud with a clear stone and a hinged ring', width: 1400, height: 600 }, aspectRatio: 2.33 },
        {
          type: 'list',
          id: 'jewelry.pieces',
          label: 'Names under the jewelry photo',
          itemLabel: 'Piece',
          help: 'From left to right, in the order they lie in the photo.',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'name', label: 'Name', default: '', maxLength: 32, required: true },
            { type: 'text', id: 'where', label: 'Where it goes', default: '', maxLength: 48 },
          ],
          default: [
            { name: 'Flat-back stud', where: 'Helix, flat, tragus, conch' },
            { name: 'Seam ring', where: 'A settled helix or lobe' },
            { name: 'Curved bar', where: 'Rook' },
            { name: 'Stud with a stone', where: 'Forward helix, upper lobe' },
            { name: 'Hinged ring', where: 'Daith, septum' },
          ],
        },
      ],
    },
    {
      id: 'styling',
      label: 'Styled ears',
      description: 'Three finished ears and the session that plans one.',
      fields: [
        { type: 'text', id: 'styling.title', label: 'Heading', help: EMPHASIS, default: 'Three ears, *planned*.', maxLength: 60, required: true },
        { type: 'longText', id: 'styling.text', label: 'Text', default: 'Bring what you already wear. We hold pieces against your ear in front of the mirror, then draw the plan: what goes where, and what to do first.', maxLength: 260 },
        { type: 'text', id: 'styling.service', label: 'Service to book from here', help: 'The name of the service, as it is on the Services page.', default: 'Ear Styling Session', maxLength: 60 },
        { type: 'image', id: 'styling.a', label: 'Large ear', default: { src: '/photos/ear-gold-1000.webp', alt: 'An ear with three gold pieces: a ring through the conch and around the rim, a small ball in the upper lobe and a snug ring in the lobe', width: 1000, height: 1250 }, aspectRatio: 0.8 },
        { type: 'text', id: 'styling.aNote', label: 'Large ear: note', default: 'Conch ring, upper lobe, lobe. All gold, all plain.', maxLength: 80 },
        { type: 'image', id: 'styling.b', label: 'Second ear', default: { src: '/photos/ear-silver-800.webp', alt: 'A freckled ear with two thin silver rings on the rim, one stud on the flat and one in the lobe', width: 800, height: 1071 }, aspectRatio: 0.75 },
        { type: 'text', id: 'styling.bNote', label: 'Second ear: note', default: 'Two helix rings, a flat, a lobe. Silver.', maxLength: 80 },
        { type: 'image', id: 'styling.c', label: 'Third ear', default: { src: '/photos/ear-one-700.webp', alt: 'A gray-haired person seen from behind and to the side, with one small gold stud in the tragus', width: 700, height: 875 }, aspectRatio: 0.8 },
        { type: 'text', id: 'styling.cNote', label: 'Third ear: note', default: 'One tragus. One can be the plan.', maxLength: 80 },
      ],
    },
    {
      id: 'studio',
      label: 'How we work',
      description: 'What happens at the station, in order. Describe your own practice exactly as it is.',
      fields: [
        { type: 'text', id: 'studio.title', label: 'Heading', help: EMPHASIS, default: 'First, a *dot*.', maxLength: 60, required: true },
        { type: 'image', id: 'studio.photo', label: 'Wide photo', default: { src: '/photos/dot-1400.webp', alt: 'A gloved hand with a fine marker has just drawn one violet dot on the rim of an ear', width: 1400, height: 930 }, aspectRatio: 1.5 },
        {
          type: 'list',
          id: 'studio.steps',
          label: 'What happens, in order',
          itemLabel: 'Step',
          maxItems: 6,
          fields: [
            { type: 'text', id: 'title', label: 'Title', default: '', maxLength: 40, required: true },
            { type: 'longText', id: 'text', label: 'Text', default: '', maxLength: 180 },
          ],
          default: [
            { title: 'We draw it', text: 'You sit up straight and we mark the place in violet ink. Nothing else has happened yet.' },
            { title: 'You check it', text: 'Take the mirror and take your time. Up a little, back a little, or not today.' },
            { title: 'We open the pack', text: 'One needle, out of a sealed sterile pack, while you watch. It is used once.' },
            { title: 'You breathe out', text: 'Needle through, jewelry in. Then you look again, sitting up.' },
          ],
        },
        { type: 'image', id: 'studio.tray', label: 'Tray photo', default: { src: '/photos/tray-800.webp', alt: 'A steel tray on lilac glass with a sealed needle, a sealed stud, gauze, swabs and a violet marker, black gloves beside it', width: 800, height: 1000 }, aspectRatio: 0.8 },
        { type: 'longText', id: 'studio.clean', label: 'Text beside the tray', default: 'The station is wiped down and set again after every person. That is why there is a gap between appointments, and why we cannot squeeze you in.', maxLength: 260 },
      ],
    },
    {
      id: 'aftercare',
      label: 'Aftercare',
      description: 'Very short lines, set very large. Follow the advice you give in the studio.',
      fields: [
        { type: 'text', id: 'aftercare.title', label: 'Heading', help: EMPHASIS, default: 'Then, look *after* it.', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'aftercare.lines',
          label: 'Lines',
          itemLabel: 'Line',
          help: 'Six at most, four or five words each.',
          maxItems: 6,
          fields: [{ type: 'text', id: 'text', label: 'Line', default: '', maxLength: 40, required: true }],
          default: [
            { text: 'Wash your hands first' },
            { text: 'Spray it with sterile saline' },
            { text: 'Leave it still' },
            { text: 'Sleep on the other side' },
            { text: 'Skip the pool' },
            { text: 'Keep the jewelry in' },
          ],
        },
        { type: 'longText', id: 'aftercare.worry', label: 'If something worries them', help: 'Send people to you or to a doctor. Never promise how something will heal.', default: 'Worried about how it looks or feels? Call the studio, or see a doctor.', maxLength: 180 },
      ],
    },
    {
      id: 'rules',
      label: 'Ages and ID',
      description: 'Your own rules. Check what your state and city ask for before you publish them.',
      fields: [
        { type: 'text', id: 'rules.title', label: 'Heading', help: EMPHASIS, default: 'Under *eighteen*.', maxLength: 60, required: true },
        { type: 'text', id: 'rules.ageA', label: 'First age', default: '8', maxLength: 4 },
        { type: 'longText', id: 'rules.ageAText', label: 'First age: what it is for', default: 'Lobes, from eight. A parent or guardian comes too and stays in the room the whole time.', maxLength: 180 },
        { type: 'text', id: 'rules.ageB', label: 'Second age', default: '16', maxLength: 4 },
        { type: 'longText', id: 'rules.ageBText', label: 'Second age: what it is for', default: 'Every other place, from sixteen. Until you are eighteen a parent or guardian comes with you and signs.', maxLength: 180 },
        { type: 'longText', id: 'rules.id', label: 'ID and consent', default: 'Bring photo ID. For a child, the adult brings theirs. We ask the person being pierced, not only the parent, and if the answer is no we stop there.', maxLength: 260 },
        { type: 'text', id: 'rules.service', label: 'Service to book from here', help: 'The name of the service, as it is on the Services page.', default: 'First Lobes', maxLength: 60 },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', help: EMPHASIS, default: 'You were about to *ask*.', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'questions.items',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 90, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 320 },
          ],
          default: [
            { question: 'Does it hurt?', answer: 'Yes, for a moment. A lobe is a pinch. Cartilage is more of a push. We tell you before each thing we do.' },
            { question: 'Can I bring my own jewelry?', answer: 'Not for a new piercing. We fit a new piece from a sealed pack. For one you already have, book a Jewelry Change & Check and bring the piece.' },
            { question: 'Two in one visit?', answer: 'Yes, that is the Pair of Piercings. For three or more, start with an Ear Styling Session, so there is an order to it.' },
            { question: 'When can I change it?', answer: 'It depends on the place and on you, so we do not print a number. Come in for a check and we will look at it together.' },
            { question: 'Do you use a gun?', answer: 'No. A needle, every time, lobes included.' },
            { question: 'What if I can’t make it?', answer: 'Call or email the studio as soon as you know, and somebody else gets the time.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The booking section and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'No name for it? *Point*.', maxLength: 60, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Book the appointment here. The exact place is settled in the studio, in front of the mirror.', maxLength: 240 },
        { type: 'image', id: 'book.photo', label: 'Photo', default: { src: '/photos/mirror-1400.webp', alt: 'Somebody holds their hair up and checks their ear in a round mirror in a lilac studio', width: 1400, height: 792 }, aspectRatio: 1.77 },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'Look for the *lilac* light.', maxLength: 60, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'A black shopfront with one big window. Come in when you arrive, we will be at the counter.', maxLength: 320 },
        { type: 'image', id: 'visit.photo', label: 'Photo', default: { src: '/photos/shop-900.webp', alt: 'A narrow black shopfront at dusk with a lilac-lit piercing studio behind the window', width: 900, height: 1125 }, aspectRatio: 0.8 },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'Ears and noses, by appointment.', maxLength: 90 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Halo & Helix · Piercing Studio in Brooklyn', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'A piercing studio in Brooklyn. Touch a place on the ear to see its name and the jewelry in it, check the price, and book your appointment online.', maxLength: 170, required: true },
      ],
    },
  ],
});

/** The page's sections, in order: the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#places', label: 'Places' },
  { href: '#services', label: 'Prices' },
  { href: '#studio', label: 'How we work' },
  { href: '#aftercare', label: 'Aftercare' },
  { href: '#rules', label: 'Under 18' },
  { href: '#questions', label: 'Questions', header: false },
  { href: '#visit', label: 'Visit' },
];

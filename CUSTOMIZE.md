# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this piercing studio website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/New_York>
Spelling and currency: <e.g. en-US, USD>
The youngest ages you pierce, and for what: <e.g. lobes from 8 with a parent, everything else from 16>
Which services one, two and three places should offer: <e.g. Single Piercing, Pair of Piercings, Ear Styling Session>
What you pierce with and how the station is cleaned: <e.g. single-use needles, sterile packs opened in front of the client>
The jewelry you fit, five pieces: <e.g. flat-back stud, seam ring, curved bar>
How people find the door: <e.g. a black shopfront with one big window>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, line under the headline, main button, service for one place, service for two places, service for three or more
   - The nine places: heading, helix, flat, forward helix, rook, daith, tragus, conch, upper lobe, lobe, note after the list
   - Prices: heading, jewelry: heading, jewelry: text, names under the jewelry photo
   - Styled ears: heading, text, service to book from here, large ear: note, second ear: note, third ear: note
   - How we work: heading, what happens, in order, text beside the tray
   - Aftercare: heading, lines, if something worries them
   - Ages and ID: heading, first age, first age: what it is for, second age, second age: what it is for, id and consent, service to book from here
   - Questions: heading, questions
   - Booking: heading, text
   - Visit: heading, finding us
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The ages on the page (lobes from 8, other places from 16, a parent or guardian under 18) are examples, not legal advice. The rules differ by state and city. Set yours in the Website tab before you publish.
- The page says needles only, sealed sterile packs, a station wiped down and set again after every person, and new jewelry only for new piercings. Keep each line only if it is true of your studio.
- It names no healing times and promises no results. For a worry it says to call the studio or see a doctor.
- It claims no licence, inspection, training, membership or award. Add yours in your own words if your area asks for them.
- The form asks people to leave out health and card details. Signed consent is taken at the studio, not online.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. The list follows the order of the dashboard. A line starting with “Good for:” in the description is joined to the text. “from” is shown when a service is priced that way. The first screen finds its services by name.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Check the ages, the parent rule and the ID line against the law where you work.
- If you rename a service, type the new name in the Website tab too (First screen, Styled ears, Ages and ID), so the right appointment is still offered.
- The nine points belong to the ear photograph that comes with the site. With your own photo the names are listed beside it instead. To have points on your own photo, measure them in `src/content/places.ts` and make a matching jewelry picture.
- The five names under the jewelry photograph follow its order from left to right. Change the photograph and the names together.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Bookings are confirmed at once; switch to requests in Booking policies if you prefer to check each one.

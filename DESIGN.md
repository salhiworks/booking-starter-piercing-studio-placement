# Design: Placement

Halo & Helix, a fictional piercing studio in Brooklyn. One appointment is one person, one chair.

## The idea

The ear is a map. People arrive with a photo on their phone and no word for the place they want. So the first screen is one very large ear with nine numbered points. Look at a point and the jewelry appears in the skin while the name of the place is set huge beside it. Press it and it is picked, and the site already knows which appointment that is: one place, a pair, or a styling session for three and more.

The violet dot on the map is the dot the piercer draws on the skin. It ends every headline, it marks the steps of the booking, and "First, a dot." is where the visit starts.

## Colour

| Name | Value | Used for |
| --- | --- | --- |
| Lilac | `#d3d0f1` | The cloth and the studio wall. Header, first screen, jewelry, booking summary |
| Ink violet | `#5b34d6` (`--accent`, the owner's colour) | Dots, halos, buttons, the aftercare panel. White on it: 7.2:1 |
| Black | `#0d0c12` | Text, and the grounds of the places, the station and the visit |
| Paper | `#f1f1f6` | Prices, styling, ages, questions, the booking window |

Steel and gold belong to the jewelry only. Skin is the warmest thing on every screen, and nothing else is warm.

## Type

**Afacad Flux**, one family from very thin to semibold. Names and headings are thin (160 to 320) and very large. The emphasised word leans 14 degrees with the font's own slant. Text is 16 to 24 px, regular. There are no small labels above headings.

## Composition

1. **The map**: the ear bleeds off the right and bottom. Headline small at the top left, the name of the place in type of up to 336 px at the lower left, a hairline from its last letter to the halo.
2. **Places**: the same nine as one running paragraph, each name with its close-up set in the line like a word.
3. **Prices**: a nose in profile down the left edge, the six appointments as a plain list.
4. **Jewelry**: five real pieces on lilac glass from edge to edge, each named under itself.
5. **Styling**: three ears at three very different sizes.
6. **The station**: "First, a dot." across the whole width, the marker touching the rim, four steps in two staggered columns, the tray.
7. **Aftercare**: six lines, as large as the page allows, on the accent.
8. **Under eighteen**: an 8 and a 16. Then the questions.
9. **Book**: somebody at the mirror, for people who still have no word for it. **Visit**: the shop at dusk.

## The signature, exactly

- `src/content/places.ts` holds the points, measured in pixels of the original photograph. The jewelry is `jewels-900.webp`: nine squares cut from a second photograph of the same ear wearing everything, laid back on the bare ear at the same place with a soft round edge.
- Mouse: pointing previews, pressing picks. Leaving the ear returns to the last pick.
- Finger: a tap picks. Every point has a 44 px target, and swiping anywhere on the ear scrolls the page.
- Keyboard: one Tab stop. Arrow keys, Home and End walk round the ear, Space or Enter picks.
- A screen reader hears the nine names as pressed or not pressed, and after each pick the appointment, its length and price.
- The picks travel into the booking as a note, for example "Places: Daith and lobe."
- Without the tool nothing is lost: all nine places are written out in the next section.

## Motion

The halo opens, the piece fades in, the line swings to it. Only `transform` and `opacity` move. Nothing loops and nothing waits for a scroll. With reduced motion every change is immediate.

## Keep it this way

- Check any new label against an anatomy chart. The forward helix is by the face, the flat is inside the rim, the rook is the ridge above the daith.
- Jewelry must pass through something: a ring goes round an edge, a bar goes through a fold, a stud lies flat.
- Real sizes. A stud is a few millimetres.
- No healing times and no promises. A worry goes to the studio or a doctor.
- No photograph of a minor, on any page.
- Round is for dots, rings and buttons. Pictures and panels keep square corners. No shadows.

## Review rounds

1. **First screen.** The ear was right at once, the words were not. The place name was too small to answer the ear, the halos on phones were half the size they should be, and the phone headline sat on the rim. The name went up by half, two-word names got their own size, halos now measure themselves against the photograph, and the ear moved clear of the headline.
2. **The whole page.** The steps and the tray had lost their margins, the third ear was too small to see its stud, "First, a dot." stopped halfway across, and the aftercare lines were timid on phones. All enlarged or recropped. The offer on a phone ran to six lines with four places picked: it now says "4 places" and stays two or three lines.
3. **In use.** The offer's empty box covered the lobe, so point 9 could not be pressed: fixed. The hairline cut through "Forward helix": it now leaves from whichever word is nearer.
4. **Phones, tablets, the booking window.** The four steps collapsed into slivers on phones. Tablets were a stretched phone, and a phone on its side lost the place name: both have their own arrangement now. The booking window was square and quiet; it took the page's thin type, round controls, and the map's dots as its steps.
5. **Other people's words.** A long headline ran across the ear, a replaced photograph sat under the text, and a long business name was cut off in the footer. Long headlines have a size of their own, an owner's photograph gets the right half to itself with the nine names listed beside it, and long names fit.

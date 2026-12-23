import { Fragment } from 'react';
import type { StartBooking } from '../App';
import { EAR_PHOTO, PLACES } from '../content/places';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { Jewel } from './Jewel';
import { Title } from './Title';

/** The same nine places as running text, for anyone who would rather read than touch: a walk round the ear. */
export function Places({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const closeups = values['hero.photo']?.src === EAR_PHOTO; // the close-ups are cut from that photograph
  return (
    <section id="places" className="walk" aria-labelledby="places-title">
      <h2 id="places-title">
        <Title text={values['places.title']} />
      </h2>
      <ol className="walk__text" role="list">
        {PLACES.map((p, i) => (
          <Fragment key={p.id}>
            <li>
              <span className="walk__name">
                {closeups && (
                  <span className="walk__shot closeup" aria-hidden="true">
                    <Jewel index={i} sizes="(max-width: 899px) 260px, 420px" />
                  </span>
                )}
                {p.name}.
              </span>{' '}
              {values[`places.${p.id}`]}
            </li>{' '}
          </Fragment>
        ))}
      </ol>
      <div className="walk__foot">
        {values['places.note'] && <p>{values['places.note']}</p>}
        <a className="btn btn--pale" href="#book" onClick={bookLink(onBook)}>
          {values['hero.cta']}
        </a>
      </div>
    </section>
  );
}

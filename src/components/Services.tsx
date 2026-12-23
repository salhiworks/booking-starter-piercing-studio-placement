import type { CSSProperties } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, ordered, priceTerms, splitDescription } from '../lib/services';
import { Notice } from './Notice';
import { Photo } from './Photo';
import { Title } from './Title';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** The engine's services, each with its own Book link, beside the nose; then the jewelry, which is priced apart. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  const photo = values['services.photo'];
  return (
    <section id="services" className="prices" aria-labelledby="services-title">
      {photo && <Photo image={photo} sizes="(max-width: 899px) 100vw, 38vw" className="prices__photo" />}
      <div className="prices__list">
        <h2 id="services-title">
          <Title text={values['services.title']} />
        </h2>
        {services.status === 'loading' && <span className="skeleton skeleton--block" />}
        {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
          <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
            <p>We couldn't load the prices just now.</p>
          </Notice>
        )}
        {services.status === 'ready' && (
          <ul role="list">
            {ordered(services.data).map((s) => {
              const price = priceTerms(s, locale);
              const { lead, goodFor } = splitDescription(s.description);
              return (
                <li key={s.id} className="cost">
                  <h3>{s.name}</h3>
                  <p className="cost__price">
                    {price.kind === 'from' && <small>from </small>}
                    {price.amount}
                  </p>
                  <p className="cost__about">
                    {lead}
                    {goodFor && <span> For {goodFor[0].toLowerCase() + goodFor.slice(1)}.</span>}
                  </p>
                  <p className="cost__time">
                    <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                    <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                  </p>
                  <a className="go" href="#book" onClick={bookLink(onBook, s.id)}>
                    Book<span className="sr-only"> {s.name}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

/** Where each of the five pieces lies in the wide photograph, in percent of its width. */
const PIECE_X = [12.6, 30.5, 49.3, 68.6, 86.4];

export function Jewelry({ values }: { values: SiteValues }) {
  const photo = values['jewelry.photo'];
  const pieces = values['jewelry.pieces'];
  if (!photo || !values['jewelry.title']) return null;
  return (
    <section className="pieces" aria-labelledby="jewelry-title">
      <div className="pieces__head">
        <h2 id="jewelry-title">
          <Title text={values['jewelry.title']} />
        </h2>
        {values['jewelry.text'] && <p>{values['jewelry.text']}</p>}
      </div>
      <Photo image={photo} sizes="100vw" className="pieces__photo" />
      <ul className="pieces__names" role="list">
        {pieces.map((piece, i) => (
          <li key={piece.name} style={{ '--cx': PIECE_X[i] } as CSSProperties}>
            {/* Phones: each piece on its own, cut from the same photograph. */}
            <span className="pieces__cut" aria-hidden="true">
              <Photo image={{ ...photo, alt: '' }} sizes="(max-width: 899px) 480vw, 1px" />
            </span>
            <strong>{piece.name}</strong>
            {piece.where && <span>{piece.where}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

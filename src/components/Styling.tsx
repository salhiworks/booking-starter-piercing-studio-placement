import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { Photo } from './Photo';
import { Title } from './Title';

/** "Book this", its length and its price, for one service the owner names in the dashboard. Nothing if it is gone. */
export function Offer({ service, business, onBook, label }: { service: Service | null; business: Business | null; onBook: StartBooking; label: string }) {
  if (!service) return null;
  return (
    <div className="offer">
      <a className="btn" href="#book" onClick={bookLink(onBook, service.id)}>
        {label}
      </a>
      <p>
        {service.name}, <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
        <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>, {priceLabel(service, business?.locale ?? 'en-US')}
      </p>
    </div>
  );
}

interface StylingProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

export function Styling({ values, services, business, onBook }: StylingProps) {
  const list = services.status === 'ready' ? services.data : [];
  const ears = [
    { key: 'a', image: values['styling.a'], note: values['styling.aNote'], sizes: '(max-width: 899px) 100vw, 56vw' },
    { key: 'b', image: values['styling.b'], note: values['styling.bNote'], sizes: '(max-width: 899px) 66vw, 27vw' },
    { key: 'c', image: values['styling.c'], note: values['styling.cNote'], sizes: '(max-width: 899px) 44vw, 15vw' },
  ];
  return (
    <section className="ears" aria-labelledby="styling-title">
      <div className="ears__text">
        <h2 id="styling-title">
          <Title text={values['styling.title']} />
        </h2>
        {values['styling.text'] && <p>{values['styling.text']}</p>}
        <Offer service={serviceFor(list, values['styling.service'])} business={business} onBook={onBook} label="Book a session" />
      </div>
      {ears.map(
        ({ key, image, note, sizes }) =>
          image && (
            <figure key={key} className={`ears__${key}`}>
              <Photo image={image} sizes={sizes} />
              {note && <figcaption>{note}</figcaption>}
            </figure>
          ),
      )}
    </section>
  );
}

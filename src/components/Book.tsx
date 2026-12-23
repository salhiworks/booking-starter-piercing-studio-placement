import { formatClockTime, formatDate } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { serviceFor } from '../lib/services';
import { useNextTime } from '../lib/useNextTime';
import type { OpeningInfo } from '../lib/useOpening';
import { BookingFallback } from './booking/BookingFallback';
import { Photo } from './Photo';
import { Title } from './Title';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  opening: OpeningInfo;
  onRetry: () => void;
  onBook: StartBooking;
}

/** #book, #book-title and <BookingFallback> stay: every Book link lands here while online booking is off. */
export function Book({ values, business, services, opening, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const open = business.status === 'ready' ? business.data : null;
  const last = open ? lastStep(open.policies.autoConfirm) : null;
  const single = serviceFor(services.status === 'ready' ? services.data : [], values['hero.one']);
  const next = useNextTime(ready ? open : null, single);
  const photo = values['book.photo'];
  return (
    <section id="book" className="point" aria-labelledby="book-title">
      {photo && <Photo image={photo} sizes="(max-width: 899px) 180vw, 118vw" className="point__photo" />}
      <div className="point__text">
        <h2 id="book-title">
          <Title text={values['book.title']} />
        </h2>
        {values['book.intro'] && <p>{values['book.intro']}</p>}
        {ready ? (
          <>
            <a className="btn btn--big" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
            </a>
            {next && open && single && (
              <p className="point__next">
                Next free for one piercing:{' '}
                <strong>
                  {next.date === opening.today ? 'today' : formatDate(next.date, open.locale, { weekday: 'long' })}, {formatClockTime(next.slot.time, open.locale)}
                </strong>
              </p>
            )}
            {last && <p className="point__last">{last.text}</p>}
          </>
        ) : (
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        )}
      </div>
    </section>
  );
}

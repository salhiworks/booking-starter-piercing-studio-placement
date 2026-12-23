import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';
import { Photo } from './Photo';
import { Title } from './Title';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

export function Visit({ values, business, opening, onRetry }: VisitProps) {
  const photo = values['visit.photo'];
  return (
    <section id="visit" className="find" aria-labelledby="visit-title">
      {photo && <Photo image={photo} sizes="(max-width: 899px) 100vw, 50vw" className="find__photo" />}
      <div className="find__text">
        <h2 id="visit-title">
          <Title text={values['visit.title']} />
        </h2>
        {values['visit.note'] && <p className="find__note">{values['visit.note']}</p>}
        <div className="find__facts">
          <div>
            <OpenStatus opening={opening} />
            <Hours business={business} opening={opening} onRetry={onRetry} />
          </div>
          <Contact business={business} />
        </div>
      </div>
    </section>
  );
}

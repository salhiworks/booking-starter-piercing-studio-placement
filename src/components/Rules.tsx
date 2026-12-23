import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { serviceFor } from '../lib/services';
import { Offer } from './Styling';
import { Title } from './Title';

interface RulesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/** The studio's own ages, set very large, and what the adult has to do. */
export function Rules({ values, services, business, onBook }: RulesProps) {
  const list = services.status === 'ready' ? services.data : [];
  const ages = [
    { age: values['rules.ageA'], text: values['rules.ageAText'] },
    { age: values['rules.ageB'], text: values['rules.ageBText'] },
  ].filter((a) => a.age && a.text);
  return (
    <section id="rules" className="ages" aria-labelledby="rules-title">
      <h2 id="rules-title">
        <Title text={values['rules.title']} />
      </h2>
      {ages.map((a) => (
        <div key={a.age} className="ages__one">
          <span className="ages__n" aria-hidden="true">
            {a.age}
          </span>
          <p>{a.text}</p>
        </div>
      ))}
      <div className="ages__id">
        {values['rules.id'] && <p>{values['rules.id']}</p>}
        <Offer service={serviceFor(list, values['rules.service'])} business={business} onBook={onBook} label="Book first lobes" />
      </div>
    </section>
  );
}

export function Questions({ values }: { values: SiteValues }) {
  return (
    <section id="questions" className="asked" aria-labelledby="questions-title">
      <h2 id="questions-title">
        <Title text={values['questions.title']} />
      </h2>
      <div className="asked__list">
        {values['questions.items'].map((item) => (
          <div key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

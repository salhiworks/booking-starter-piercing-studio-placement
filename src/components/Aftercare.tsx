import type { Business } from '@profitstudio/booking-engine';
import { telHref } from '../lib/contact';
import type { SiteValues } from '../lib/content';
import { Title } from './Title';

export function Aftercare({ values, business }: { values: SiteValues; business: Business | null }) {
  const phone = business?.contact.phone;
  return (
    <section id="aftercare" className="after" aria-labelledby="aftercare-title">
      <h2 id="aftercare-title">
        <Title text={values['aftercare.title']} />
      </h2>
      <ol role="list">
        {values['aftercare.lines'].map((line) => (
          <li key={line.text}>{line.text}</li>
        ))}
      </ol>
      <p className="after__worry">
        {values['aftercare.worry']} {phone && <a href={telHref(phone)}>{phone}</a>}
      </p>
    </section>
  );
}

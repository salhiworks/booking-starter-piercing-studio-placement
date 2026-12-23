import type { CSSProperties } from 'react';
import type { SiteValues } from '../lib/content';
import { plainText } from '../lib/text';
import { Photo } from './Photo';
import { Title } from './Title';

export function Studio({ values }: { values: SiteValues }) {
  const photo = values['studio.photo'];
  const tray = values['studio.tray'];
  return (
    <section id="studio" className="studio" aria-labelledby="studio-title">
      <h2 id="studio-title" style={{ '--n': Math.max(8, plainText(values['studio.title']).length) } as CSSProperties}>
        <Title text={values['studio.title']} />
      </h2>
      {photo && <Photo image={photo} sizes="100vw" className="studio__photo" />}
      <ol className="studio__steps" role="list">
        {values['studio.steps'].map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      <div className="studio__tray">
        {tray && <Photo image={tray} sizes="(max-width: 899px) 100vw, 34vw" />}
        {values['studio.clean'] && <p>{values['studio.clean']}</p>}
      </div>
    </section>
  );
}

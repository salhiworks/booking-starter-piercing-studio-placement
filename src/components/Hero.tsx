import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { EAR_PHONE, EAR_PHOTO, PLACES } from '../content/places';
import type { Place } from '../content/places';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { plainText } from '../lib/text';
import type { OpeningInfo } from '../lib/useOpening';
import { Jewel } from './Jewel';
import { Photo } from './Photo';
import { Title } from './Title';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  opening: OpeningInfo;
  onBook: StartBooking;
}

type Id = Place['id'];
const FIRST: Id = 'helix';
const byId = (id: Id) => PLACES.find((p) => p.id === id) ?? PLACES[0];
const listed = (names: string[]) =>
  names.length < 2 ? (names[0] ?? '') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
/** "Conch, helix and upper lobe": a capital only at the start. */
const spoken = (ids: readonly Id[]) => {
  const text = listed(ids.map((id) => byId(id).name.toLowerCase()));
  return text ? text[0].toUpperCase() + text.slice(1) : '';
};

/**
 * The ear is a map. Nine points on one large photograph: look at one (pointer, focus or arrow keys) and its
 * jewelry appears in place while its name is set large beside it; press it and it is picked. How many places are
 * picked decides which appointment is offered; names, lengths and prices always come from the engine.
 */
export function Hero({ values, services, business, onBook }: HeroProps) {
  const [picks, setPicks] = useState<Id[]>([]);
  const [look, setLook] = useState<Id>(FIRST);
  const [stop, setStop] = useState(0); // the point the Tab key lands on
  const section = useRef<HTMLElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const dots = useRef<(HTMLButtonElement | null)[]>([]);
  const thumb = useThumbBar(card);

  const photo = values['hero.photo'];
  const mapped = photo?.src === EAR_PHOTO; // the points belong to this photograph only
  const place = byId(look);
  const list = services.status === 'ready' ? services.data : [];
  const locale = business?.locale ?? 'en-US';
  const count = picks.length;
  const service = serviceFor(list, values[count > 2 ? 'hero.more' : count === 2 ? 'hero.two' : 'hero.one']);
  const named = count ? spoken(picks) : place.name;
  const note = count ? `${count > 1 ? 'Places' : 'Place'}: ${spoken(picks)}.` : `Place: ${place.name}.`;
  const label = !service ? values['hero.cta'] : count > 2 ? 'Book the session' : count === 2 ? 'Book both' : 'Book this place';
  const book = bookLink(onBook, service?.id, note);

  const press = (id: Id, index: number) => {
    setStop(index);
    setLook(id);
    setPicks((now) => (now.includes(id) ? now.filter((p) => p !== id) : [...now, id]));
  };
  const rest = () => setLook(picks[picks.length - 1] ?? FIRST);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const last = PLACES.length - 1;
    const step: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = -1;
    if (event.key in step) next = (stop + step[event.key] + PLACES.length) % PLACES.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    if (next < 0) return;
    event.preventDefault();
    setStop(next);
    dots.current[next]?.focus();
  };

  // The leader line, from the end of the name to the halo. Transform only.
  const draw = useCallback(() => {
    const [root, from, to, l] = [section.current, word.current, dots.current[PLACES.findIndex((p) => p.id === look)], line.current];
    if (!root || !from || !to || !l) return;
    const o = root.getBoundingClientRect();
    const d = to.getBoundingClientRect();
    // A name of two words: from the first when the place is higher, from the last when it is lower.
    const words = [...from.children].map((w) => w.getBoundingClientRect());
    const a = words[0].top > d.top ? words[0] : words[words.length - 1];
    const halo = (to.querySelector('.dot__halo') as HTMLElement).offsetWidth / 2;
    const x1 = a.right - o.left + 10;
    const y1 = a.top + a.height * 0.56 - o.top;
    const [dx, dy] = [d.left + d.width / 2 - o.left - x1, d.top + d.height / 2 - o.top - y1];
    const angle = Math.atan2(dy, dx);
    const length = Math.hypot(dx, dy) - halo;
    l.style.transform = `translate(${x1}px, ${y1}px) rotate(${angle}rad) scaleX(${Math.max(0, length)})`;
  }, [look]);
  useLayoutEffect(draw, [draw]);
  useEffect(() => {
    void document.fonts.ready.then(draw);
    const watch = new ResizeObserver(draw);
    if (section.current) watch.observe(section.current);
    return () => watch.disconnect();
  }, [draw]);

  const offer = service && (
    <>
      {service.name}, <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
      <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>, {priceLabel(service, locale)}
    </>
  );

  return (
    <section id="top" className={`map${mapped ? '' : ' map--own'}${plainText(values['hero.title']).length > 22 ? ' map--long' : ''}`} aria-labelledby="hero-title" ref={section}>
      <div className="map__head">
        <h1 id="hero-title">
          <Title text={values['hero.title']} />
        </h1>
        {values['hero.intro'] && <p>{values['hero.intro']}</p>}
      </div>

      <div className="map__stage">
        <div className="map__ear" onPointerLeave={rest}>
          {photo && (
            <Photo
              image={photo}
              sizes="min(111vw, 177vh)"
              priority
              small={mapped ? { key: EAR_PHONE, media: '(max-width: 899px)', sizes: '(min-width: 600px) 80vh, 530px' } : undefined}
            />
          )}
          {mapped && (
            <>
              {PLACES.map((p, i) => {
                const { mask } = p.cell;
                const on = p.id === look || picks.includes(p.id);
                return (
                  <span
                    key={p.id}
                    className={`map__jewel closeup${on ? ' is-on' : ''}`}
                    style={
                      {
                        '--x': p.cell.left,
                        '--y': p.cell.top,
                        '--mask': `radial-gradient(${mask.rx}% ${mask.ry}% at ${mask.x}% ${mask.y}%, #000 68%, transparent)`,
                      } as CSSProperties
                    }
                    aria-hidden="true"
                  >
                    <Jewel index={i} sizes="(max-width: 899px) 480px, min(50vw, 79vh)" lazy={false} />
                  </span>
                );
              })}
              <div role="group" aria-label="Nine places on the ear" onKeyDown={onKeyDown}>
                {PLACES.map((p, i) => {
                  const picked = picks.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      ref={(el) => {
                        dots.current[i] = el;
                      }}
                      className={`dot${p.id === look ? ' is-look' : ''}`}
                      style={{ '--x': p.x, '--y': p.y, '--halo': p.halo } as CSSProperties}
                      aria-pressed={picked}
                      tabIndex={i === stop ? 0 : -1}
                      onClick={() => press(p.id, i)}
                      onFocus={() => {
                        setStop(i);
                        setLook(p.id);
                      }}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && setLook(p.id)}
                    >
                      <span className="dot__halo" aria-hidden="true" />
                      <span className="dot__ink" aria-hidden="true">
                        {i + 1}
                      </span>
                      <span className="sr-only">{p.name}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
      {mapped && <span className="map__line" ref={line} aria-hidden="true" />}

      <div className="map__card" ref={card}>
        <p className={`map__name${place.name.includes(' ') ? ' map__name--two' : ''}`}>
          <span ref={word} key={place.id}>
            {place.name.split(' ').map((w) => (
              <span key={w}>{w} </span>
            ))}
          </span>
        </p>
        <p className="map__what">{values[`places.${place.id}`]}</p>
        {!mapped && (
          <ul className="map__list" role="list">
            {PLACES.map((p, i) => (
              <li key={p.id}>
                <button type="button" aria-pressed={picks.includes(p.id)} onClick={() => press(p.id, i)}>
                  {p.name}
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="map__offer">
          <div>
            {count > 0 && (
              <p className="map__picks">
                <span className="map__names">{named}</span>
                <span className="map__count">{count === 1 ? '1 place' : `${count} places`}</span>
                <button type="button" onClick={() => setPicks([])}>
                  Start again
                </button>
              </p>
            )}
            <p className="map__service">
              {count > 2 && <span className="map__why">Three or more is a plan, so we draw it first. </span>}
              {offer}
            </p>
          </div>
          <a className="btn" href="#book" onClick={book}>
            {label}
          </a>
        </div>
        <p className="sr-only" role="status">
          {count > 0 && service && `Picked: ${named}. ${service.name}, ${durationSpoken(service.durationMinutes)}, ${priceLabel(service, locale)}.`}
        </p>
      </div>

      <div className="thumb" data-on={thumb} inert={!thumb}>
        <p>{service && `${count > 0 ? named : service.name}, ${priceLabel(service, locale)}`}</p>
        <a className="btn" href="#book" onClick={count > 0 ? book : bookLink(onBook)}>
          {values['hero.cta']}
        </a>
      </div>
    </section>
  );
}

/** Phones: a Book bar at the thumb while neither the first card nor the booking section is on screen. */
function useThumbBar(card: { current: HTMLElement | null }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const seen = new Map<Element, boolean>();
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) seen.set(e.target, e.isIntersecting);
      setOn(![...seen.values()].some(Boolean));
    });
    const book = document.getElementById('book');
    const foot = document.querySelector('.site-footer');
    for (const el of [card.current, book, foot]) if (el) watch.observe(el);
    return () => watch.disconnect();
  }, [card]);
  return on;
}

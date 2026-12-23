import { JEWELS } from '../content/places';
import { PHOTO_VARIANTS } from '../content/photoVariants';

/** One square of the close-up sheet: place `index` with its jewelry in. The parent's CSS crops it (`.closeup`). */
export function Jewel({ index, sizes, lazy = true }: { index: number; sizes: string; lazy?: boolean }) {
  const sheet = PHOTO_VARIANTS[JEWELS];
  return (
    <picture>
      <source type="image/avif" srcSet={sheet.avif} sizes={sizes} />
      <source type="image/webp" srcSet={sheet.webp} sizes={sizes} />
      <img
        src={JEWELS}
        alt=""
        width={sheet.width}
        height={sheet.height}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        style={{ left: `${(index % 3) * -100}%`, top: `${Math.floor(index / 3) * -100}%` }}
      />
    </picture>
  );
}

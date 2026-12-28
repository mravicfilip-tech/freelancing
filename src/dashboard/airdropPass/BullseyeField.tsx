import './BullseyeField.css';

const art = (name: string) => `${import.meta.env.BASE_URL}airdrop/${name}`;
const set = (name: string, wide: number) => ({ src: art(`${name}.webp`), srcSet: `${art(`${name}-s.webp`)} 1200w, ${art(`${name}.webp`)} ${wide}w` });

/** the four light layers and how wide each full picture is */
const LIGHTS = [2000, 2000, 1600, 1400];

/**
 * The Airdrop Pass's landing field, a bullseye painted on grass at night, in the popup after a
 * purchase and in the ticket on the campaigns card.
 *
 * It is one render (Blender) in five light states, public/airdrop/field-*.webp: the field unlit,
 * then what each ring, outside in, and the crate's own light add to it. The light layers are laid on
 * with `plus-lighter`, so together they are exactly the lit render, and each can be turned up and
 * down by itself. Above the trees it is see-through, so it needs an opaque sky behind it in the same
 * stacking context. The picture is 1500 × 560 with the bullseye's middle at 750, 220 and its outer
 * ring 235 out.
 */
export function BullseyeField({ className, sizes }: { className: string; sizes: string }) {
  return (
    <div className={`bull ${className}`} aria-hidden="true">
      <img {...set('field', 2400)} sizes={sizes} alt="" draggable={false} decoding="async" />
      {LIGHTS.map((wide, i) => (
        <img key={i} className={`bull__light bull__light--${i + 1}`} {...set(`field-${i + 1}`, wide)} sizes={sizes} alt="" draggable={false} decoding="async" />
      ))}
    </div>
  );
}

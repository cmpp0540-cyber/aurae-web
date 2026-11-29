import Link from 'next/link';
import { PRODUCT_CARD } from '@/content/site';
import { accentFor } from '@/lib/accents';
import { formatPrice, subscribeLabel, subscribePrice } from '@/lib/format';
import type { AuraeProduct } from '@/lib/types';
import Reveal from '@/components/ui/Reveal';
import SmartImage from '@/components/ui/SmartImage';

type Props = { product: AuraeProduct; index?: number };

/**
 * A product card in the shop row.
 *
 * FOUR LINES, EACH SAYING SOMETHING THE OTHERS DON'T. That constraint is the
 * whole design, and it is what the previous version kept breaking:
 *
 *   RENEWAL                               brand name
 *   NAD+ 500MG + QUERCETIN + RESVERATROL  what is in it   (Shopify cardIngredient)
 *   3-in-1 longevity stack                why you'd pick it  (PRODUCT_CARD.hook)
 *   Cellular energy & healthy aging*      what it supports   (PRODUCT_CARD.line)
 *
 * Two things used to sit here and were removed on purpose:
 *
 *  · The `cardDetail` metafield. It is written inconsistently in Shopify —
 *    secondary INGREDIENTS on five products ("+ Bromelain · Papain …") but
 *    BENEFITS on RENEWAL, GLOW and RADIANCE ("· cellular energy · cognitive
 *    support"), which collided word-for-word with the benefit line below it.
 *    The actives are already named in cardIngredient and the full list is on
 *    the product page, so the card doesn't need a fifth line to carry it.
 *
 * The productType chip over the image stays. It does overlap the benefit
 * line on five of the eight products — "Cellular Energy" sitting above
 * "Cellular energy & healthy aging" — so if that ever grates, the fix is to
 * reword PRODUCT_CARD.line away from the chip, not to drop the chip.
 *
 * No `min-h` reservations on the text blocks. They were there to line the
 * prices up across the row, but they bought that alignment with a visible gap
 * under every short line. `mt-auto` on the price block does the same job and
 * pools the slack in one place, below the copy, where it reads as padding.
 */
export default function ProductCard({ product, index = 0 }: Props) {
  const card = PRODUCT_CARD[product.handle];
  const accent = accentFor(card?.accent);
  const image = product.images[0];
  const href = `/product/${product.handle}`;

  return (
    <Reveal
      as="article"
      className="group flex flex-col rounded-[18px] border border-coral/25 bg-cream p-3 text-center transition-all duration-300 ease-aurae hover:-translate-y-1 hover:border-coral/45 hover:shadow-card sm:p-4"
      delay={index * 70}
    >
      {/* The frame sits outside the image, as on the bundle cards, so the
          photograph is a panel within the card rather than its top edge. */}
      <Link
        href={href}
        // Capped and centred rather than edge to edge, which is what the
        // bundle cards do. It takes ~75px off the card without cropping the
        // photograph — raise max-w for a bigger image and a taller card.
        className={[
          'relative mx-auto block aspect-square w-full max-w-[210px] overflow-hidden rounded-2xl',
          accent.imageGradient,
        ].join(' ')}
      >
        {image ? (
          <SmartImage
            src={image.url}
            alt={image.altText ?? `${product.title} — ${product.productType}`}
            accent={card?.accent}
            fill
            // The first two cards sit above the fold on most screens.
            priority={index < 2}
            quality={74}
            sizes="210px"
            imgClassName="object-cover transition-transform duration-700 ease-aurae group-hover:scale-[1.05]"
          />
        ) : null}
        <span className="absolute left-2.5 top-2.5 rounded-full bg-cream/85 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-espresso backdrop-blur">
          {product.productType}
        </span>
      </Link>

      <div className="flex flex-1 flex-col px-1 pt-3.5">
        <Link href={href}>
          <h3 className="font-display text-[13px] font-bold uppercase tracking-[0.2em] text-coral">
            {product.title}
          </h3>
          {/* line-clamp-2 caps the longest formula (RENEWAL) at two lines so
              one product can't push the whole row taller. */}
          <p className="mt-2 line-clamp-2 font-display text-[14.5px] font-semibold leading-snug text-espresso transition-colors duration-300 group-hover:text-coral">
            {product.metafields.cardIngredient ?? product.title}
          </p>
        </Link>

        {/* The hook. Display italic in coral is the same treatment the bundle
            cards give their tagline, which is what ties the two card types
            together into one set. */}
        {card?.hook ? (
          <p className="mt-2 font-display text-[14px] italic leading-snug text-coral">
            {card.hook}
          </p>
        ) : null}

        {card?.line ? (
          <p className="mt-1 text-[11px] leading-snug text-espresso/55">{card.line}*</p>
        ) : null}

        <div className="mt-auto pt-3.5">
          <p className="font-display text-[20px] font-bold text-coral">
            {formatPrice(product.price, product.currency)}
          </p>
          <p className="mt-0.5 text-[10.5px] tracking-[0.08em] text-espresso/55">
            {formatPrice(subscribePrice(product.price), product.currency)} SUBSCRIBE &amp; SAVE{' '}
            {subscribeLabel()}
          </p>

          {/* Espresso, not the announcement bar's true black — tried both,
              and the warm dark sits better against cream.

              The hover goes to coral with ESPRESSO text, not ivory. Ivory on
              coral is 2.7:1 and fails AA for body-size text; coral on espresso
              is 4.95:1 and passes. The px/py override .btn's roomier padding,
              which would make the card taller than the underline link this
              replaced. */}
          <Link
            href={href}
            className="btn mt-3.5 w-full rounded-full bg-espresso px-5 py-[13px] text-ivory hover:bg-coral hover:text-espresso"
          >
            Shop Product
          </Link>
        </div>
      </div>
    </Reveal>
  );
}

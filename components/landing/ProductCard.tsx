import Link from 'next/link';
import { PRODUCT_CARD } from '@/content/site';
import { accentFor } from '@/lib/accents';
import { formatPrice, subscribePrice } from '@/lib/format';
import type { AuraeProduct } from '@/lib/types';
import Reveal from '@/components/ui/Reveal';
import SmartImage from '@/components/ui/SmartImage';
import AddToCart from '@/components/cart/AddToCart';

type Props = { product: AuraeProduct; index?: number };

/**
 * A product card in the shop row.
 *
 * NO FRAME, NO CARD BACKGROUND, LEFT ALIGNED. The previous version centred
 * five lines inside a coral outline on a cream page, which is the visual
 * language of a wedding invitation rather than a premium supplement brand.
 * The structure here comes from the photograph — a full-width tinted panel —
 * and from the left margin every line shares. Both are load-bearing: put the
 * outline back, or re-centre the text, and the row goes back to reading like
 * a template.
 *
 * TYPE IS ESPRESSO THROUGHOUT. Coral used to carry the name, the formula, the
 * hook AND the price, so nothing stood out. The colour now lives in the
 * photograph's panel, which is tinted per product — peach, lavender, blue,
 * green as the row scrolls — and the Add pill is one espresso on all eight,
 * because the control that takes money should not change costume per card.
 *
 * Four text levels, each a different job:
 *
 *   Glow                                  the name        (PRODUCT_CARD.shortName)
 *   GRASS-FED COLLAGEN TYPES 1 & 3        what is in it   (Shopify cardIngredient)
 *   Skin, hair, nails & joints*           what it does    (PRODUCT_CARD.line)
 *   $39.90                                what it costs
 *
 * The name is sentence case from shortName, not the uppercase product.title.
 * At 21px in the display face, caps made the longest names collide with the
 * spec line under them.
 *
 * PRODUCT_CARD.hook ("Beauty collagen, daily") is not rendered here. It was a
 * fifth line saying roughly what the benefit line says, and cutting it is most
 * of why this card reads calmer. It stays in content/site.ts.
 */
export default function ProductCard({ product, index = 0 }: Props) {
  const card = PRODUCT_CARD[product.handle];
  const accent = accentFor(card?.accent);
  const image = product.images[0];
  const href = `/product/${product.handle}`;

  return (
    <Reveal as="article" className="group flex h-full flex-col" delay={index * 70}>
      <Link
        href={href}
        className={[
          'relative block aspect-square overflow-hidden rounded-[20px]',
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
            quality={78}
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 300px"
            imgClassName="object-cover transition-transform duration-700 ease-aurae group-hover:scale-[1.04]"
          />
        ) : null}
        <span className="absolute left-3 top-3 rounded-full bg-cream/85 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-espresso backdrop-blur">
          {product.productType}
        </span>
      </Link>

      <div className="flex flex-1 flex-col pt-[18px]">
        <Link href={href}>
          <h3 className="font-display text-[21px] font-semibold leading-[1.1] text-espresso transition-colors duration-300 group-hover:text-coral">
            {card?.shortName ?? product.title}
          </h3>
        </Link>

        {/* The spec line stays in the caps Shopify stores it in. These strings
            carry trademarks, units and initialisms — KSM-66, NAD+, EPA 180MG,
            40 BILLION CFU — so lowercasing them in CSS would damage them. At
            11px in grey it reads as a spec stamp rather than a second headline. */}
        {product.metafields.cardIngredient ? (
          <p className="mt-2 text-[11px] leading-snug tracking-[0.05em] text-espresso/45">
            {product.metafields.cardIngredient}
          </p>
        ) : null}

        {card?.line ? (
          <p className="mt-2 text-[13.5px] leading-[1.45] text-espresso/75">{card.line}*</p>
        ) : null}

        {/* mt-auto pins this row to the bottom so prices line up across a row
            of cards whose copy runs to different lengths.

            That alignment is also the one thing still putting air above the
            price: the rail stretches every card to the tallest, so a product
            whose spec line fits on one line (GLOW) carries the slack that a
            two-line one (RENEWAL) spends on type. Dropping `mt-auto` would
            close it and leave the prices on a ragged line instead. */}
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <div>
            <p className="font-display text-[19px] font-semibold leading-none text-espresso">
              {formatPrice(product.price, product.currency)}
            </p>
            <p className="mt-1.5 text-[10px] leading-none text-espresso/50">
              {formatPrice(subscribePrice(product.price), product.currency)} subscribe &amp; save
            </p>
          </div>

          {/* This REALLY adds to the cart — it is not a link wearing the word.
              It used to say "Shop" and navigate to the product page, which was
              honest for that label but is not for this one: "Add" promises the
              bottle lands in the bag, and a shopper who taps it and arrives on
              a different page has been told something untrue.

              One espresso for all eight, rather than each card's own accent
              wash. The photographs already carry the colour; the control that
              takes money should look the same everywhere it appears. */}
          <AddToCart
            product={product}
            label="Add+"
            className="shrink-0"
            buttonClassName={[
              'btn rounded-full bg-espresso px-6 py-3 text-ivory',
              // Coral with ESPRESSO text on hover: ivory on coral is 2.7:1 and
              // fails AA at this size, espresso on coral is 4.95:1.
              'hover:bg-coral hover:text-espresso',
              'disabled:bg-espresso/30 disabled:text-ivory',
            ].join(' ')}
          />
        </div>
      </div>
    </Reveal>
  );
}

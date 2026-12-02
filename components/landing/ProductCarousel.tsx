'use client';

import { LOOP_MIN, railCopies, useRail } from '@/lib/use-rail';
import type { AuraeProduct } from '@/lib/types';
import ProductCard from './ProductCard';

/**
 * The product rail.
 *
 * Eight products no longer fit a grid without pushing the page down twice its
 * old length, so they scroll sideways instead: native overflow with CSS scroll
 * snap, which means swipe works on a phone, the trackpad works on a laptop and
 * the keyboard works everywhere — no carousel library, no JS needed for the
 * scrolling itself. The arrows are an enhancement on top for mouse users, and
 * are hidden where a finger does the job.
 *
 * Card widths are calc() rather than round percentages so a whole number of
 * cards lands in view at each breakpoint with the gap accounted for: 4 on a
 * wide screen, 3 on a laptop, 2 on a tablet, and 1 plus a sliver on a phone.
 * That sliver matters — it is what tells someone there is more to the right.
 */
export default function ProductCarousel({ products }: { products: AuraeProduct[] }) {
  const loop = products.length >= LOOP_MIN;
  const cards = railCopies(products, loop);
  const { trackRef, step, goTo, active, atStart, atEnd } = useRail({ count: products.length, loop });

  // Visible at every width, not just on a mouse. The dots say how far along
  // the rail you are; the arrows are how you move without swiping.
  //
  // top-28% lands on the middle of the photograph on a phone, where the card
  // is one square image over four short lines. From `lg` the card is narrower
  // and the copy takes proportionally more of it, so the image's centre sits
  // lower — hence the second value.
  //
  // The discs straddle the photograph's edge rather than sitting inside it,
  // which is what keeps them from covering the product. How far out they can
  // go is set by the gutter `.shell` leaves: 20px on a phone, 48px from `lg`.
  // A 56px disc is centred on the edge at -28px, so that is reachable from
  // `xl` but not on a phone, where -16px leaves 4px of clearance and anything
  // more would push the page into sideways scroll.
  // A plain outlined disc: 56px, ivory, one hairline, NO SHADOW. The drop
  // shadow is what made the old 44px version read as a widget sitting on the
  // page rather than part of it — a flat ring over the photograph is both
  // quieter and the thing the reference does.
  const arrow =
    'absolute top-[28%] z-10 grid h-14 w-14 -translate-y-1/2 place-items-center rounded-full ' +
    'border border-espresso/20 bg-ivory/95 text-espresso backdrop-blur ' +
    'transition-colors duration-300 ease-aurae ' +
    // Fills in solid on hover and on press, the arrow flipping to ivory. The
    // `active:` pair is not decoration: a phone has no hover, so without it
    // the disc would never acknowledge a tap.
    'hover:border-espresso hover:bg-espresso hover:text-ivory ' +
    'active:border-espresso active:bg-espresso active:text-ivory ' +
    'focus-visible:border-espresso focus-visible:bg-espresso focus-visible:text-ivory ' +
    'disabled:pointer-events-none disabled:opacity-0 lg:top-[32%]';

  return (
    // `id` is the anchor the review section's button jumps to, so it lands on
    // the products themselves rather than the top of the section. scroll-mt
    // keeps the first row clear of the sticky header.
    <div id="products" className="relative mt-9 scroll-mt-28">
      <button
        type="button"
        onClick={() => step(-1)}
        disabled={atStart}
        aria-label="Previous products"
        className={`${arrow} -left-4 lg:-left-5 xl:-left-7`}
      >
        {/* A full arrow — shaft and head — rather than a bare chevron. */}
        <svg width="19" height="19" viewBox="0 0 20 20" fill="none" aria-hidden>
          <path
            d="M16 10H4m5-5-5 5 5 5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <ul
        ref={trackRef}
        // py/-my so a card's hover lift and shadow are not clipped by overflow.
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain py-3 -my-3 [scrollbar-width:none] sm:gap-6 [&::-webkit-scrollbar]:hidden"
        tabIndex={0}
        aria-label="Aurae products"
      >
        {cards.map(({ item, copy }, index) => (
          <li
            key={`${item.id}-${copy}`}
            // Centred on a phone, with the neighbours peeking.
            //
            // The card fills the scrollport. The track used to carry 10%,
            // then 6%, of side padding so the neighbours peeked and told you
            // there was more to the right — but once the photograph became
            // the card's whole top half, the slivers of the next product read
            // as clutter beside it. The dots under the rail now carry that
            // job, which is both clearer (they say HOW MUCH more) and what
            // the reference does. The page gutter comes from `.shell`.
            //
            // From `sm` up the cards fill the row, so the padding and the
            // centre snap both come off.
            //
            // `[&>*]:h-full` stretches the card to the tallest in the row.
            // A grid cell did this on its own; a flex child does not.
            className="w-full flex-[0_0_auto] snap-center [&>*]:h-full sm:w-[calc((100%-24px)/2)] sm:snap-start lg:w-[calc((100%-48px)/3)] xl:w-[calc((100%-72px)/4)]"
          >
            <ProductCard product={item} index={index % products.length} />
          </li>
        ))}
      </ul>

      {/* Pagination dots, phone only.
          From `sm` up the rail shows two to four cards at once, so "which one
          is active" stops meaning anything and the arrows take over. */}
      <div className="mt-7 flex items-center justify-center gap-1 sm:hidden">
        {products.map((product, index) => (
          <button
            key={product.id}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Show ${product.title}`}
            aria-current={index === active || undefined}
            // 24px of hit area around a 7px dot: the dot is the mark, the
            // button is the target.
            className="grid h-6 w-6 shrink-0 place-items-center"
          >
            {/* The inactive dots are hairline rings and the active one fills
                in solid. A fill reads as "you are here" from much further
                away than a shade of grey does, and it survives a sunlit
                phone screen, where /25 against cream does not. */}
            <span
              className={[
                'block h-2 w-2 rounded-full border transition-colors duration-300',
                index === active
                  ? 'border-espresso bg-espresso'
                  : 'border-espresso/35 bg-transparent',
              ].join(' ')}
            />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => step(1)}
        disabled={atEnd}
        aria-label="More products"
        className={`${arrow} -right-4 lg:-right-5 xl:-right-7`}
      >
        <svg width="19" height="19" viewBox="0 0 20 20" fill="none" aria-hidden>
          <path
            d="M4 10h12m-5-5 5 5-5 5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}

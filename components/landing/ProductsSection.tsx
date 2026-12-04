import { LANDING } from '@/content/site';
import type { AuraeProduct } from '@/lib/types';
import SectionHeading from '@/components/ui/SectionHeading';
import ProductCarousel from './ProductCarousel';

/**
 * The shop row.
 *
 * The header is LEFT ALIGNED, which is not a stylistic preference: the product
 * cards below are left aligned, so a centred title put the eye in the middle
 * and then threw it to the left margin for the first product name. One column,
 * one entry point.
 *
 * It also carries no eyebrow. That read "The Ritual" over a row of eight
 * single products — the bundles section's word, with the title saying
 * "rituals" again two lines under it. "Eight formulas. One standard." names
 * what is actually below, and hands the word back to the bundles.
 *
 * "Eight formulas" IS A COUNT. Add a ninth product and the heading lies.
 */
export default function ProductsSection({ products }: { products: AuraeProduct[] }) {
  return (
    // The hero's last band is #F3D9CE–#F6DFD5, and this section used to open
    // on flat cream (#FFF8F0) — a hard seam right under the fold, the one
    // place on the page where the background jumped instead of drifting. It
    // now starts on the hero's own tone and resolves into cream by 55%, which
    // is above the first card, so the products still sit on a calm ground.
    //
    // Every other join on the page already lines up: bundles ends on #FFE5D9
    // and the next section opens on it, testimonials closes on #FFF1E8 against
    // the FAQ's cream. Only this one needed the bridge.
    <section
      id="shop"
      className="section-y scroll-mt-24 bg-[linear-gradient(180deg,#F4DBD0_0%,#FFF8F0_55%)]"
    >
      <div className="shell">
        <SectionHeading
          align="left"
          lead={LANDING.products.titleLead}
          italic={LANDING.products.titleItalic}
        />

        <ProductCarousel products={products} />

        {/* The brand line sits AFTER the products, not before them.
            Above the rail it was one more thing to scroll past on a phone
            before seeing a single bottle, and the title now says what the
            section is without help. Read here, once the eight have gone by,
            it lands as the closing argument instead of a preamble.

            Poppins, the body face — the same one the hero buttons are set
            in. Not their treatment, though: those are uppercase at 0.18em of
            tracking, which carries three words on a button and falls apart
            over two lines of sentence. Sentence case with a trace of tracking
            keeps the character and stays readable.

            Back down a point from the 15/16 it needed as a serif: Poppins has
            the taller x-height, so the same px reads larger.

            Left aligned, on the same margin as the heading and the product
            names, so the whole section reads as one column. Ahead of the
            disclaimer, because brand copy should not come after legal fine
            print. */}
        <p className="mt-6 max-w-[460px] text-[14px] font-semibold leading-relaxed tracking-[0.02em] text-espresso/85 sm:text-[15px]">
          {LANDING.products.subtitle}
        </p>

        <p className="mx-auto mt-5 max-w-[620px] text-center text-[10px] leading-relaxed text-espresso/45">
          *These statements have not been evaluated by the Food and Drug Administration. This
          product is not intended to diagnose, treat, cure, or prevent any disease.
        </p>
      </div>
    </section>
  );
}

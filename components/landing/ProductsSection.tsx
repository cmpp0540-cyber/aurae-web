import { LANDING } from '@/content/site';
import type { AuraeProduct } from '@/lib/types';
import SectionHeading from '@/components/ui/SectionHeading';
import ProductCarousel from './ProductCarousel';

export default function ProductsSection({ products }: { products: AuraeProduct[] }) {
  return (
    <section id="shop" className="section-y scroll-mt-24 bg-cream">
      <div className="shell">
        {/* The subtitle used to be the eight pillar phrases ("Gut balance ·
            Radiant skin · …"), which were the same eight strings as the
            productType chips on the cards below, word for word, and ran to
            three lines on a phone. LANDING.products.subtitle says something
            the chips don't. LANDING.products.pillars is left in site.ts. */}
        <SectionHeading
          eyebrow={LANDING.products.eyebrow}
          lead={LANDING.products.titleLead}
          italic={LANDING.products.titleItalic}
          subtitle={
            /* SectionHeading sets its subtitle at 16/17px, which here reads
               almost as loud as the serif title above it. The size lives on
               a span inside rather than on SectionHeading itself, so the
               other sections that share that component keep their own. */
            <span className="mx-auto block max-w-[460px] text-[13px] leading-relaxed sm:text-[14px]">
              {LANDING.products.subtitle}
            </span>
          }
        />

        <ProductCarousel products={products} />

        <p className="mx-auto mt-5 max-w-[760px] text-center text-[12px] leading-relaxed text-espresso/50">
          *These statements have not been evaluated by the Food and Drug Administration. This
          product is not intended to diagnose, treat, cure, or prevent any disease.
        </p>
      </div>
    </section>
  );
}

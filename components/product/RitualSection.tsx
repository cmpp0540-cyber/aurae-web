'use client';

import { useState } from 'react';
import type { ProductContent } from '@/content/products';
import { accentFor } from '@/lib/accents';
import Reveal from '@/components/ui/Reveal';
import RichText from '@/components/ui/RichText';
import SectionHeading from '@/components/ui/SectionHeading';

type Props = {
  ritual: ProductContent['ritual'];
  accent: ProductContent['accent'];
  /** Shopify `custom.how_to_use` — the authoritative dosage instructions. */
  howToUse: string | null;
};

/**
 * "How it works" as a numbered timeline, with Shopify’s own dosage copy
 * printed underneath so the label and the site can never disagree.
 *
 * Collapsed by default. The heading and the one-line intro stay visible, so
 * the page still says a ritual exists; the steps open on request.
 *
 * The body is mounted and unmounted rather than hidden with a height
 * transition. Every row inside is a `Reveal`, which waits for an
 * intersection observer — inside a zero-height container that observer may
 * never fire, leaving the rows invisible after the section is opened.
 * Mounting on open means each one animates in properly.
 */
export default function RitualSection({ ritual, accent, howToUse }: Props) {
  const palette = accentFor(accent);
  const [open, setOpen] = useState(false);

  return (
    <section className={['section-y', palette.sectionGradient].join(' ')}>
      <div className="shell">
        <SectionHeading
          eyebrow="The Ritual"
          lead="How to"
          italic="use it."
          subtitle={ritual.intro}
        />

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 hover:text-coral"
          >
            {open ? 'Hide the steps' : 'See the steps'}
            <span
              aria-hidden
              className={[
                'grid h-7 w-7 place-items-center rounded-full text-[18px] leading-none transition-all duration-300 ease-aurae',
                open ? 'rotate-45 bg-coral text-cream' : 'bg-blush text-coral',
              ].join(' ')}
            >
              +
            </span>
          </button>
        </div>

        {open ? (
          <>
            <ol className="relative mx-auto mt-12 max-w-[960px]">
              {/* Vertical rule on mobile, horizontal on desktop */}
              <span
                aria-hidden
                className="absolute left-[19px] top-2 h-[calc(100%-2rem)] w-px bg-coral/25 md:left-0 md:top-[19px] md:h-px md:w-full"
              />

              <div className="grid gap-9 md:grid-cols-3 md:gap-7">
                {ritual.steps.map((step, index) => (
                  <Reveal
                    key={step.title}
                    as="li"
                    delay={index * 110}
                    className="relative pl-14 md:pl-0 md:pt-14"
                  >
                    <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full bg-coral font-display text-[15px] font-bold text-cream">
                      {index + 1}
                    </span>
                    <p className="u-eyebrow">{step.label}</p>
                    <h3 className="mt-2 font-display text-[19px] font-semibold leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-espresso/70">{step.text}</p>
                  </Reveal>
                ))}
              </div>
            </ol>

            {howToUse ? (
              <Reveal className="mx-auto mt-14 max-w-[760px] rounded-2xl border border-coral/20 bg-cream p-7 sm:p-9">
                <p className="u-eyebrow mb-3">Directions from the label</p>
                <RichText value={howToUse} />
                <p className="mt-4 text-[11px] uppercase tracking-[0.12em] text-espresso/40">
                  Pulled live from Shopify · always matches the bottle
                </p>
              </Reveal>
            ) : null}
          </>
        ) : null}
      </div>
    </section>
  );
}

/**
 * The strip under the hero: the four manufacturing marks, held still.
 *
 * This replaced a scrolling marquee of claims. Certification marks are read,
 * not skimmed — moving them undercuts the one thing they are there to do.
 *
 * The art is traced from the certificates in the brand's own supplier pack and
 * tinted to espresso rather than pure black, so the row sits in the page
 * instead of punching a hole in it. Intrinsic sizes are declared on each image
 * so nothing shifts while they load.
 *
 * THE FDA MARK IS GONE ON PURPOSE — DO NOT PUT IT BACK. Registering a facility
 * with the FDA is not approval, endorsement or inspection of the product, and
 * the FDA says so plainly: presenting registration as a seal beside real
 * certifications is the reading it forbids. `fda-registered.png` is still in
 * public/images/badges and nothing references it.
 *
 * What replaced it is CLINICALLY STUDIED INGREDIENTS, drawn here rather than
 * licensed, so it carries the same espresso line work and Poppins as the rest.
 *
 * THE WORD "INGREDIENTS" IS LOAD-BEARING. "Clinically studied" on its own
 * would claim the finished product went through a trial, which it did not.
 * With the noun, the claim is that the components have published human
 * research behind them — KSM-66, EPA/DHA, collagen peptides, resveratrol and
 * the probiotic strains all do. Shortening the seal would turn a true
 * statement into a false one.
 *
 * `no-proprietary-blends.png` is also in that folder and also unreferenced:
 * it was the first replacement, and it lost to this one because it needed
 * explaining. The claim is still worth making in the science section, where
 * there is room to say what a proprietary blend is.
 *
 * On `sun`, the brand yellow. It is the only place the yellow runs full
 * width, which is what makes the strip register as its own statement rather
 * than a footnote to the hero — and espresso marks on yellow are the
 * highest-contrast pairing in the palette.
 *
 * DESKTOP ONLY. On a phone the same marks are rendered inside the hero,
 * under the buttons, where they back the call to action instead of arriving
 * after it. The row of badges is exported as `TrustBadges` so both places
 * draw from one list — add a badge here and it appears in both.
 */
const BADGES = [
  {
    src: '/images/badges/clinically-studied.png',
    alt: 'Formulated with clinically studied ingredients',
    width: 352,
    height: 352,
  },
  {
    src: '/images/badges/cgmp.png',
    alt: 'Current Good Manufacturing Practice certified',
    width: 166,
    height: 165,
  },
  {
    src: '/images/badges/us-based.png',
    alt: 'US-based fulfilment and operations',
    width: 167,
    height: 171,
  },
  {
    src: '/images/badges/formulated-usa.png',
    alt: 'Formulated in the USA',
    width: 207,
    height: 90,
  },
];

/** The row of marks on its own, for mounting anywhere. */
export function TrustBadges({
  className = '',
  imgClassName = 'h-9 w-auto opacity-90 sm:h-11',
}: {
  className?: string;
  imgClassName?: string;
}) {
  return (
    <ul className={`flex flex-wrap items-center justify-center gap-x-10 gap-y-6 ${className}`}>
      {BADGES.map((badge) => (
        <li key={badge.src}>
          {/* A plain img: these are small fixed-size PNGs, so the image
              pipeline would add indirection without buying anything. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={badge.src}
            alt={badge.alt}
            width={badge.width}
            height={badge.height}
            loading="lazy"
            decoding="async"
            className={imgClassName}
          />
        </li>
      ))}
    </ul>
  );
}

export default function TrustBar() {
  return (
    <div className="hidden bg-sun lg:block">
      <div className="shell">
        <TrustBadges className="py-8 sm:gap-x-16 sm:py-9" />
      </div>
    </div>
  );
}

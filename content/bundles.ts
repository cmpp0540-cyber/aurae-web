/**
 * Editorial layer for the three bundle pages.
 *
 * Name, image, price and compare-at price come from Shopify. This file adds
 * what Shopify has no field for: which products are inside (by handle), the
 * synergy argument, the timed ritual, and full-ritual testimonials.
 */

import type { AccentKey } from '@/lib/accents';
import type { Testimonial } from './products';

export type SynergyPoint = { title: string; text: string };

export type RitualSlot = {
  /** "Morning", "Midday", "Early evening", "Before bed" */
  time: string;
  /**
   * Shopify handle of the product taken in this slot, which gives the slot
   * its thumbnail, its title and a link to the product.
   *
   * Omit it for a slot that covers several products at once — a time of day
   * rather than a single dose. Such a slot renders without an image and
   * titles itself from `title`.
   */
  handle?: string;
  /** Heading for a slot that names no single product. */
  title?: string;
  /** Omitted on a slot that is not a single dose. */
  dose?: string;
  why: string;
};

export type BundleContent = {
  accent: AccentKey;
  eyebrow: string;
  tagline: string;
  /** 2–3 sentences. Bundle descriptions in Shopify are one line. */
  intro: string;
  /** Shopify handles of the products inside, in ritual order. */
  contains: string[];
  badge: string | null;
  /**
   * Everything below is optional. A bundle can ship with just its identity
   * — accent, eyebrow, tagline, intro, contains — and the page renders the
   * hero and the contents list without the deeper sections. That matters:
   * without an entry at all, BundleIncludes returns null and the page never
   * says what is in the box.
   *
   * Testimonials stay empty until there are real ones to quote.
   */
  synergy?: {
    /** Overrides the section's default "The synergy" eyebrow. */
    eyebrow?: string;
    headline: string;
    body: string;
    points: SynergyPoint[];
  };
  ritual?: { headline: string; note: string; slots: RitualSlot[] };
  testimonials?: Testimonial[];
  finalCta?: { headline: string; sub: string };
};

export const BUNDLE_CONTENT: Record<string, BundleContent> = {
  'the-unwind-ritual': {
    accent: 'calm',
    eyebrow: 'Two-formula ritual',
    tagline: 'Stress down. Head clear.',
    intro:
      'CALM is the baseline: KSM-66® ashwagandha at 600mg — a full clinical-range dose — with D3, B6, B12 and four botanicals behind it. STILL is the one you reach for when the day turns: reishi at 200mg with L-theanine, lemon balm, passion flower and valerian, in a blackberry gummy. Together they cover the stress you carry and the stress that arrives, so you stay level and stay sharp.',
    contains: ['ashwagandha-plus', 'reishi-relax-gummies'],
    badge: null,
    synergy: {
      headline: 'Stress has two shapes. Most supplements only answer one.',
      body: 'There is the weight you have been carrying since Monday — the one that shortens your patience and wakes you at four in the morning. And there is 3:40pm on a Thursday, when everything lands at once and you still have two hours to go. A formula built for the first does nothing for the second.',
      points: [
        {
          title: 'Bring the baseline down',
          text: 'CALM answers the first. Less tension through the day, and more patience left by the end of it. KSM-66® at 600mg, standardized to 5% withanolides — the most researched ashwagandha extract available, at a dose inside the clinical range, supporting a normal cortisol response in your day-to-day life. Taken with breakfast, it works on the floor you are standing on, not the spike.*',
        },
        {
          title: 'Calm that can still think',
          text: 'STILL answers the second. Tension drops, the body settles, and your focus stays where you put it. Reishi at 200mg, the whole dose in one gummy, with L-theanine, the amino acid in green tea long associated with relaxed alertness, plus lemon balm, passion flower and valerian at 25mg each. The edge comes off and the attention stays on, which is the difference between an afternoon you get through and one you get work done in.*',
        },
        {
          title: 'Stress spends nutrients',
          text: 'This is the part most calming formulas skip, and the one you feel as energy rather than calm — the flatness that has nothing to do with how much you slept. A long stretch of stress draws on what your nervous system runs on, and CALM puts it back: B6 and B12, which help reduce tiredness and fatigue and contribute to normal nervous-system and psychological function, with vitamin D3 at 20mcg for normal immune and muscle function. Composure comes easier when the machinery underneath it is fed.*',
        },
      ],
    },
    ritual: {
      headline: 'Your Unwind Ritual, hour by hour.',
      note: 'One fixed habit, one you reach for. The second is the point.',
      slots: [
        {
          time: 'Morning',
          handle: 'ashwagandha-plus',
          dose: 'Two capsules with a meal',
          why: 'With breakfast. CALM works across the whole day, so it goes in before the day starts rather than after it has already gone wrong.',
        },
        {
          time: 'When the day tightens',
          handle: 'reishi-relax-gummies',
          dose: 'One gummy',
          why: 'Mid-afternoon for most women, or an hour before you want to wind down. The full 200mg of reishi is in a single gummy, so one is the dose — chew it, no water needed.',
        },
      ],
    },
    testimonials: [
      {
        stars: 5,
        body: 'Between work and everyday responsibilities, my mind rarely seemed to slow down. I love having CALM and STILL as part of my routine to support a calmer mindset and better focus.',
        author: 'Margot E.',
      },
      {
        stars: 5,
        body: 'I often felt puffy and bloated, especially during stressful periods. I love making CALM and STILL part of my routine to support my overall sense of balance.',
        author: 'Delphine A.',
      },
      {
        stars: 5,
        body: 'Some days I just needed to feel less overwhelmed and more centered. CALM and STILL are now part of my daily ritual for supporting my sense of balance and mental clarity.',
        author: 'Florence C.',
      },
    ],
    finalCta: {
      headline: 'Calm you can work through.',
      sub: 'The baseline and the spike — two formulas, one ritual.',
    },
  },
  'the-gut-ritual': {
    accent: 'flora',
    eyebrow: 'Two-formula ritual',
    tagline: 'Everything your gut asks for.',
    intro:
      'FLORA seeds the gut with 40 billion CFU across four clinically studied strains, carried past stomach acid by MAKTREK Bi-Pass delivery and fed by prebiotic fibre. RELEASE adds a six-enzyme blend at a declared 2,500 HUT, so what you eat is actually broken down. Culture and digestion, handled together.',
    contains: ['probiotic-40-billion-with-prebiotics', 'digestive-enzyme-pro-blend'],
    badge: null,
    synergy: {
      headline: 'Fix the terrain. Handle the meal.',
      body: 'Gut supplements almost always solve one half of the problem. A probiotic changes what lives in your gut over weeks. An enzyme changes what happens to dinner tonight. Buy one and you are still waiting on the other.',
      points: [
        {
          title: 'Seed',
          text: 'FLORA delivers 40 billion CFU across four named strains, carried past stomach acid by MAKTREK® Bi-Pass delivery. This is the part that takes weeks and lasts.*',
        },
        {
          title: 'Feed',
          text: 'Prebiotic fibre — 24mg of FOS plus a marine polysaccharide — arrives in the same capsule, because cultures that land with nothing to eat do not stay long.*',
        },
        {
          title: 'Break down',
          text: 'RELEASE handles the meal in front of you: 2,500 HUT of protease activity plus lipase, lactase and alpha-galactosidase, twenty minutes before you sit down.*',
        },
      ],
    },
    ritual: {
      headline: 'Your Gut Ritual, hour by hour.',
      note: 'Four small moments, none of which need a reminder after week one.',
      slots: [
        {
          time: 'Morning',
          handle: 'probiotic-40-billion-with-prebiotics',
          dose: 'One capsule',
          why: 'First thing. FLORA is two capsules a day and splitting them keeps a steady supply arriving rather than one crowd all at once.',
        },
        {
          time: 'Before lunch',
          handle: 'digestive-enzyme-pro-blend',
          dose: 'One capsule',
          why: '20–30 minutes ahead of the meal. Taken afterwards the enzymes arrive behind the food they were meant to meet.',
        },
        {
          time: 'Before dinner',
          handle: 'digestive-enzyme-pro-blend',
          dose: 'One capsule',
          why: 'Same again before your second large meal. This is the one you will notice most on a heavy evening.',
        },
        {
          time: 'Evening',
          handle: 'probiotic-40-billion-with-prebiotics',
          dose: 'Second capsule',
          why: 'The other half of the daily dose. Do not exceed two capsules of FLORA per day.',
        },
      ],
    },
    testimonials: [
      {
        stars: 5,
        body: 'I used to struggle with bloating and irregular digestion. This duo has become an easy way to support my gut health every day.',
        author: 'Sienna E.',
      },
      {
        stars: 5,
        body: 'I often felt uncomfortable after meals. Now I love having RELEASE and FLORA as part of my daily digestive wellness routine.',
        author: 'Brielle K.',
      },
      {
        stars: 5,
        body: 'I wanted a more comfortable and regular bathroom routine. I love having FLORA and RELEASE as part of my daily gut health ritual.',
        author: 'Amelie R.',
      },
    ],
    finalCta: {
      headline: 'Ready to stop negotiating with your stomach?',
      sub: 'Seed, feed and break down — one ritual, two formulas.',
    },
  },
  'the-glow-ritual': {
    accent: 'glow',
    eyebrow: 'Two-formula ritual',
    tagline: 'Cellular beauty, from every angle.',
    intro:
      'GLOW rebuilds the structure of your skin. RADIANCE protects what you have just built. Taken together they close the loop — collagen synthesis on one side, antioxidant defence on the other — which is why this is the pairing dermatologists reach for when asked what actually works from the inside.',
    contains: ['grass-fed-hydrolyzed-collagen-peptides', 'resveratrol-50-600mg'],
    badge: null,
    synergy: {
      headline: 'Build and protect, in the same ritual.',
      body: 'Most women take collagen alone and lose a share of it to the same oxidative stress that broke the original down. Pairing it with a high-purity polyphenol changes the arithmetic.',
      points: [
        {
          title: 'Build',
          text: 'GLOW supplies the glycine, proline and hydroxyproline peptides that signal fibroblasts to produce new collagen and hyaluronic acid.',
        },
        {
          title: 'Protect',
          text: 'RADIANCE brings 600mg of resveratrol from Japanese knotweed — antioxidant defence against the free-radical damage that degrades collagen in the first place.',
        },
        {
          title: 'Compound',
          text: 'Building without protecting is a leaking bucket. Running both pathways daily is what turns eight weeks of effort into visible, durable change.',
        },
      ],
    },
    ritual: {
      headline: 'Your Glow Ritual, hour by hour.',
      note: 'Two touchpoints a day. Neither needs a reminder after week one.',
      slots: [
        {
          time: 'Morning',
          handle: 'grass-fed-hydrolyzed-collagen-peptides',
          dose: 'One level scoop',
          why: 'Into coffee, matcha or cold water. Dissolves clear and tasteless — it disappears into whatever you already drink.',
        },
        {
          time: 'Morning & evening',
          handle: 'resveratrol-50-600mg',
          dose: 'One capsule, twice daily',
          why: '20–30 minutes before a meal. Splitting the dose holds antioxidant levels steady across the whole day.',
        },
      ],
    },
    testimonials: [
      {
        stars: 5,
        headline: 'The pairing is what made the difference.',
        body: 'I took collagen alone for a year with okay results. Adding RADIANCE was the switch — three months in, my skin holds light completely differently.',
        author: 'Valentina C.',
        location: 'Los Angeles, CA',
      },
      {
        stars: 5,
        headline: 'Two products, one habit.',
        body: 'Scoop in the coffee, capsule before lunch and dinner. I have never managed to keep a supplement routine before this one.',
        author: 'Thea M.',
        location: 'Nashville, TN',
      },
      {
        stars: 5,
        headline: 'Cheaper than the facial I cancelled.',
        body: 'I dropped one monthly treatment to pay for this and got more out of it. My esthetician agrees, which felt like a real endorsement.',
        author: 'Ingrid P.',
        location: 'Minneapolis, MN',
      },
    ],
    finalCta: {
      headline: 'Ready to glow from every angle?',
      sub: 'Build and protect — one ritual, two formulas.',
    },
  },

  'the-full-aurae-ritual': {
    accent: 'ritual',
    eyebrow: 'The Beauty Within Ritual',
    tagline: 'Beauty begins beneath the surface.',
    intro:
      'Beauty isn\u2019t applied. It\u2019s built. Your skin, your gut, your energy and your balance \u2014 every part of you deserves to be nourished. Eight formulas, one intentional ritual: a complete inside-out approach to beauty, wellness and longevity, curated to support your body from within.',
    contains: [
      'probiotic-40-billion-with-prebiotics',
      'grass-fed-hydrolyzed-collagen-peptides',
      'nad',
      'digestive-enzyme-pro-blend',
      'omega-3-epa-180mg-dha-120mg',
      'resveratrol-50-600mg',
      'reishi-relax-gummies',
      'ashwagandha-plus',
    ],
    badge: 'Best Value',
    // Four pillars rather than one card per formula. The per-formula detail
    // lives on each product page; this section answers why the eight belong
    // together at all.
    synergy: {
      eyebrow: 'Why Aurae',
      headline: 'More than a beauty routine.',
      body: 'A ritual that starts within.',
      points: [
        {
          title: 'Radiant beauty',
          text: 'Nourish your beauty from within with collagen and antioxidant support.*',
        },
        {
          title: 'Gut & digestive health',
          text: 'Support your gut and digestive wellness every day.*',
        },
        {
          title: 'Cellular wellness',
          text: 'Support cellular energy and everyday vitality.*',
        },
        {
          title: 'Inner balance',
          text: 'Make room for calm, relaxation and daily balance.*',
        },
      ],
    },
    // Four times of day instead of eight timed doses. Each slot names the
    // formulas it covers but carries no dose, because this is a picture of
    // the day rather than an instruction — which is what the note says.
    ritual: {
      headline: 'A little care, all day long.',
      note: 'A guide to the shape of the day, not a dosing schedule. Follow the directions printed on each label, and ask your healthcare provider if you are unsure about combining supplements.',
      slots: [
        {
          time: 'Morning',
          title: 'FLORA · GLOW · RENEWAL',
          why: 'Start your day with gut, collagen and cellular wellness support.',
        },
        {
          time: 'Midday',
          title: 'RELEASE · VITAL',
          why: 'Complement your meals with digestive and omega-3 support.',
        },
        {
          time: 'Afternoon',
          title: 'CALM · STILL',
          why: 'Add stress support and relaxation to the part of the day that asks for it.',
        },
        {
          time: 'Evening',
          title: 'RADIANCE',
          why: 'Close your day with antioxidant support, right after your skincare — protecting from within while you treat the surface.',
        },
      ],
    },
    testimonials: [
      {
        stars: 5,
        body: 'I used to think beauty was all about what I put on my skin. Aurae completely changed that perspective. Having a daily ritual that supports my body from within feels like a different kind of self-care. It’s become one of my favorite parts of the day.',
        author: 'Seraphina V.',
      },
      {
        stars: 5,
        body: 'What I love most about Aurae is that it feels like investing in myself, not chasing quick results. Eight formulas, one intentional ritual. I love knowing I’m giving my body thoughtful support from the inside out.',
        author: 'Elowen S.',
      },
      {
        stars: 5,
        body: 'My approach to wellness has become so much more intentional. I love that Aurae brings beauty, gut health, energy, and overall well-being into one daily routine. It’s a reminder that feeling beautiful starts much deeper than skincare.',
        author: 'Alessia M.',
      },
      {
        stars: 5,
        body: 'There is something empowering about being consistent with yourself. Aurae has become part of my everyday routine, and I love the philosophy behind it. Beauty isn’t something you simply apply. It’s something you nurture, nourish, and build.',
        author: 'Ottilie B.',
      },
    ],
    finalCta: {
      headline: 'Ready for the whole ritual?',
      sub: 'Your glow starts within.',
    },
  },
};

export function bundleContent(handle: string): BundleContent | null {
  return BUNDLE_CONTENT[handle] ?? null;
}

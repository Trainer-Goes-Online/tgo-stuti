/**
 * What the call is, verbatim from funnel-copy/01-landing.md (the client's
 * "Stutie Project File", 2026-12). One source for the landing page, the
 * booking page and the thank-you, so they cannot drift.
 *
 * `**text**` marks the copy doc's bold phrases: render with rich() from
 * lib/rich.tsx, or plain() where only a string fits.
 */

export const CALL_NAME = 'Private 1:1 Consultation';

/** "What Happens During Your Private 1:1 Consultation?" deck. */
export const CALL_DECK =
  "A brief, personal conversation with Stutie Gupta to understand what you're seeking guidance for and whether her 4D Clarity Method is the right approach for you.";

export const CALL_STEPS = [
  {
    title: 'Share Your Most Pressing Question',
    body: "Briefly discuss the area of your life where you're seeking guidance, whether it's a personal concern, relationship, important decision or something else.",
  },
  {
    title: 'Understand Her Personalised Approach',
    body: 'Learn how Stutie uses Soul Blueprint insights, Astrology, Numerology and other spiritual perspectives to explore individual concerns.',
  },
  {
    title: 'Explore The Right Next Step For You',
    body: "Understand what a comprehensive reading involves, the available levels of personalised guidance and whether you'd like to proceed.",
  },
] as const;

export type Faq = { q: string; a: string[] };

/** FAQ 1, verbatim. */
export const FAQ_DIFFERENT: Faq = {
  q: 'How is the 4D Clarity Method different from a regular Astrology or future prediction reading?',
  a: [
    'In a regular Astrology reading, the Astrologer typically studies your birth chart. In Numerology, the focus is on your numbers.',
    "**Stutie's approach begins with you, not just your chart or numbers.**",
    "She first tries to understand what you're going through, the concerns you're facing and what may be influencing your situation. She calls this starting point your **Soul Blueprint**, which she explores through her intuitive spiritual reading.",
    'Based on what comes up, she may also use Astrology, Numerology, energy insights or Vastu to look at your situation from different angles.',
    "This way, you're not limited to what one method can tell you. **You get a more complete picture of your situation and personalised guidance on what to explore next.**",
  ],
};

/** FAQ 2, verbatim. */
export const FAQ_TRIED: Faq = {
  q: "I've already consulted astrologers and tried different remedies. How will this be different?",
  a: [
    'You may have received predictions, followed remedies or consulted several Astrologers, but still feel that some of your biggest questions remain unanswered.',
    "**Stutie doesn't simply repeat the same reading or give you another list of remedies.**",
    'She takes time to understand your situation and uses different spiritual methods wherever relevant, rather than following one fixed approach.',
    'The idea is to help you look at concerns you may have been dealing with for years from a different perspective, understand recurring patterns and explore what you can do next.',
  ],
};

/** FAQ 3, verbatim. */
export const FAQ_PRIOR: Faq = {
  q: 'Do I need to know anything about Astrology, Numerology or spiritual practices before booking?',
  a: [
    "Not at all. You don't need to understand birth charts, numbers, planets or any spiritual practices. **You only need to be open to looking at your situation from a different perspective.**",
    'Some people come to Stutie after consulting several Astrologers, while others are exploring spiritual guidance for the first time. Both are welcome.',
  ],
};

/** FAQ 4, verbatim. */
export const FAQ_REMEDIES: Faq = {
  q: 'Will I be asked to follow expensive remedies or make changes to my home?',
  a: [
    "Not necessarily. **Stutie doesn't recommend the same remedies or changes to everyone.** Her suggestions depend on your concerns and what comes up during your reading.",
    "If she feels an additional Vastu consultation or another service could be useful, she'll explain why, what it involves and any additional costs. **The final decision is always yours.**",
  ],
};

/** FAQ 5, verbatim. */
export const FAQ_WHO: Faq = {
  q: 'Will my 1:1 consultation be directly with Stutie Gupta?',
  a: [
    'Yes. Your **free 15-minute introductory consultation will be directly with Stutie Gupta.**',
    "You'll briefly share the concern you're seeking help with, understand how her approach works and find out whether a personalised 4D reading would be suitable for you.",
    "**This call is not the actual reading.** If you'd like to proceed, Stutie will explain her paid reading options and what they include.",
  ],
};

export const FAQS: Faq[] = [FAQ_DIFFERENT, FAQ_TRIED, FAQ_PRIOR, FAQ_REMEDIES, FAQ_WHO];

/** What the call is and is not, from FAQ 5: used on the booking and thank-you pages. */
export const CALL_NOTE =
  "This call is not the actual reading. If you'd like to proceed, Stutie will explain her paid reading options and what they include.";

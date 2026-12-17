import type { CSSProperties } from 'react';
import { rich } from '@/lib/rich';
import { StarIcon } from './icons';

/**
 * Proof · written case files, verbatim from the copy doc (the five-column
 * table under the chat screenshots), with its bold phrases kept as `**…**`.
 * Desktop: cards, 3 + 2 centred. Phone: a swipe row, so five long stories
 * do not stack into a wall of text.
 */
type Case = { title: string; who: string; body: string[] };

const CASES: Case[] = [
  {
    title: 'Career & Relationship Clarity',
    who: '36 | Engineer, Switzerland',
    body: [
      'Struggling to choose between career opportunities and uncertain about a new relationship, this 36-year-old engineer discovered how **perfectionism, overthinking and unresolved childhood experiences** were influencing his decisions.',
      'Through **Numerology and Energy Readings**, he gained immediate clarity on these patterns, helping him approach important career and relationship decisions with greater confidence.',
    ],
  },
  {
    title: 'Found The Confidence To Leave A Troubling 4-Year Relationship',
    who: '30 | Banking Professional, Delhi',
    body: [
      'After 4 years in a relationship, she was considering eloping with her partner, even though it meant losing contact with her family. She had serious doubts but struggled to walk away.',
      'Through **Numerology, Astrology & Energy Readings**, she explored patterns of emotional manipulation, fears of abandonment and the reasons she felt unable to leave.',
      'With personalised guidance and emotional grounding exercises, **she decided to end the relationship within 2 days** and began working towards healing and rebuilding her confidence.',
    ],
  },
  {
    title: 'Gained Clarity On Long-Standing Anxiety & Emotional Patterns',
    who: '50 | Head of Recruitment, Delhi',
    body: [
      'Experiencing intense anxiety during unexpected situations, sometimes to the point of feeling physically unwell, this 50-year-old professional sought guidance alongside her mother.',
      '**Through Soul & Aura Readings**, Stutie explored a **possible connection between her anxiety and a traumatic experience her mother had during pregnancy**, which her mother confirmed had occurred.',
      'This insight helped her mother better understand her struggles and become a stronger source of emotional support, while she was encouraged to explore therapy, journaling and healing practices.',
    ],
  },
  {
    title: 'Improved Emotional Wellbeing & Gained Clarity On A Business Partnership',
    who: '50 | Architect, Delhi',
    body: [
      'Concerned about **her husband’s increasing anger and irritability after changing his Rudraksha**, his wife also sought guidance about a potential new business partnership.',
      'Through **Soul Readings, Tarot & Numerology**, Stutie explored both concerns, recommending a return to his earlier Rudraksha and personalised remedies for work.',
      'His wife reported that **his anger reduced within 2–3 days** of the change. 6 months later, the couple also felt that Stutie’s earlier concerns about the business partnership had proved accurate.',
    ],
  },
  {
    title: 'Conceived & Relocated Abroad Within 3 Months',
    who: '35 | Architect, Delhi',
    body: [
      'Struggling to **conceive and purchase a new home**, this 35-year-old architect was feeling anxious and uncertain about her future, particularly due to family pressures and strained relationships with her in-laws.',
      'Through **Tarot & Aura Readings**, Stutie explored her emotional concerns and interpreted signs of a possible relocation, while suggesting personalised manifestation practices.',
      'Within **2–3 months, she conceived and relocated to another country** due to her husband’s job, outcomes that aligned with possibilities discussed during her reading. She also reported feeling more confident and clear about her direction.',
    ],
  },
];

export function CaseStudies() {
  return (
    <div className="sdp-cases" aria-label="Client stories">
      {CASES.map((c, i) => (
        <article
          className="sdp-case"
          key={c.title}
          data-sdp-reveal
          style={{ '--d': `${0.04 + i * 0.06}s` } as CSSProperties}
        >
          <header className="sdp-case-head">
            <h3 className="sdp-case-title">{c.title}</h3>
            <p className="sdp-case-who">{c.who}</p>
            <span className="sdp-case-stars" role="img" aria-label="5 out of 5">
              {[0, 1, 2, 3, 4].map((s) => (
                <StarIcon key={s} size={14} />
              ))}
            </span>
          </header>
          <div className="sdp-case-body">
            {c.body.map((p) => (
              <p key={p.slice(0, 32)}>{rich(p)}</p>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

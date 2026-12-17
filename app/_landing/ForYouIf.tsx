import type { CSSProperties } from 'react';
import { CheckIcon } from './icons';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEAT 2 · this is for you if (§2, one-sided ✓ self-recognition list).
 * The copy disqualifies nobody, so no ✗ column, and it puts no CTA here.
 * Each point has its own heading and body in the copy; every word verbatim.
 */
const ITEMS = [
  {
    head: 'You Have Everything You Once Wanted, But Something Still Feels Missing',
    body: 'You have a successful career, financial security and a comfortable lifestyle, yet you still struggle with a sense of emptiness, restlessness or dissatisfaction that you can’t fully explain.',
  },
  {
    head: 'Your Marriage Or Relationship Isn’t As Fulfilling As The Life You’ve Built Together',
    body: 'Despite having a secure and comfortable life, repeated disagreements, emotional distance or unresolved issues are affecting your relationship with your spouse or partner.',
  },
  {
    head: 'You’re Worried About Your Children, Despite Giving Them Every Opportunity',
    body: 'You’ve provided them with a good education and a secure upbringing, but concerns about their marriage, relationships, career or future still leave you worried and uncertain.',
  },
  {
    head: 'You’re At An Important Crossroads In Your Career, Business Or Personal Life',
    body: 'Whether you’re considering a leadership role, expanding your business, relocating or making a major life decision, you want to explore the bigger picture before moving forward.',
  },
  {
    head: 'You’re Seeking A Deeper Understanding Of What You’re Experiencing',
    body: 'Whether you’re dealing with personal loss, recurring emotional challenges or questions about your spiritual path, you’re looking for guidance that considers your individual circumstances rather than generic predictions.',
  },
] as const;

export function ForYouIf() {
  return (
    <section id="for-you" className="sdp-who sdp-light-alt">
      <div className="sdp-wrap">
        <SectionMasthead
          eyebrow="For Men & Women Who’ve Built A Successful Life But Still Have Unanswered Questions"
          title={
            <>
              This Is For You <em>If:</em>
            </>
          }
          delay=".06s"
        />

        <ul className="sdp-who-list">
          {ITEMS.map((it, i) => (
            <li key={it.head} data-sdp-reveal style={{ '--d': `${0.04 + i * 0.05}s` } as CSSProperties}>
              <span className="ck" aria-hidden>
                <CheckIcon />
              </span>
              <span className="sdp-who-txt">
                <strong className="sdp-who-head">{it.head}</strong>
                <span className="sdp-who-body">{it.body}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

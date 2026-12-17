import { MethodCompare } from './MethodCompare';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEAT 6 · 4D method. The copy is heading → deck → the comparison
 * (Conventional readings vs Stutie's 4D Clarity Method), built as a page
 * element in MethodCompare.tsx. No body paragraph and no CTA here.
 */
export function Method() {
  return (
    <section id="method" className="sdp-mech sdp-light">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              Your Horoscope Is <u>Just</u> <em>One Piece Of The Puzzle.</em>
            </>
          }
          sub={
            <>
              Astrology looks at your planets. Numerology looks at your numbers. Both can offer valuable
              insights.{' '}
              <strong>
                But what if the answers you’re looking for require a more complete understanding of your
                situation?
              </strong>
            </>
          }
          delay=".06s"
        />

        <MethodCompare />
      </div>
    </section>
  );
}

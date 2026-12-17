import type { CSSProperties } from 'react';
import { CALL_DECK, CALL_STEPS } from '@/lib/call-copy';
import { CtaLockup } from './CtaLockup';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEAT 7 · what happens on the call (§1 call-agenda ledger, LIGHT-ALT). This
 * is the order the call runs in and the copy numbers it, so the ordinals stay
 * and a spine joins them. Titles and bodies verbatim, from lib/call-copy.ts.
 */
export function CallAgenda() {
  return (
    <section id="call" className="sdp-agenda sdp-light-alt">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              What Happens During Your <em>Private 1:1 Consultation?</em>
            </>
          }
          sub={CALL_DECK}
          delay=".06s"
        />

        <ol className="sdp-agenda-list">
          {CALL_STEPS.map((s, i) => (
            <li
              className="sdp-agenda-row"
              key={s.title}
              data-sdp-reveal
              style={{ '--d': `${0.04 + i * 0.08}s` } as CSSProperties}
            >
              <span className="sdp-agenda-num" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="sdp-agenda-card">
                <h3 className="sdp-agenda-title">
                  <span className="sdp-visually-hidden">{i + 1}. </span>
                  {s.title}
                </h3>
                <p className="sdp-agenda-body">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="sdp-agenda-cta" data-sdp-reveal>
          <CtaLockup />
        </div>
      </div>
    </section>
  );
}

import { FAQS } from '@/lib/call-copy';
import { rich } from '@/lib/rich';
import { SectionMasthead } from './SectionMasthead';
import { PlusIcon } from './icons';

/**
 * BEAT 10 · FAQ (§5 ruled ledger, LIGHT). Native <details>, so it works
 * with no JS. Q1 opens on load. The copy's "1." numbering becomes the Q.0N
 * ordinal; questions and answers verbatim from lib/call-copy.ts (shared with
 * the booking page), with the copy's bold phrases kept.
 */
export function Faq() {
  return (
    <section id="faq" className="sdp-faq sdp-light">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              Frequently Asked <em>Questions</em>
            </>
          }
          delay=".06s"
        />

        <div className="sdp-faq-list">
          {FAQS.map((item, i) => (
            <details className="sdp-q" key={item.q} open={i === 0}>
              <summary className="sdp-q-head">
                <span className="sdp-q-text">
                  <span className="qn">Q.{String(i + 1).padStart(2, '0')}</span>
                  {item.q}
                </span>
                <span className="ic" aria-hidden>
                  <PlusIcon />
                </span>
              </summary>
              <div className="sdp-q-inner">
                {item.a.map((p) => (
                  <p key={p.slice(0, 32)}>{rich(p)}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

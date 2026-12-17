import type { CSSProperties } from 'react';
import { asset } from './asset-version';
import { CtaLockup } from './CtaLockup';

/**
 * BEAT 1 · hero (§8 focal media). There is no VSL: the focal object is
 * Stutie's photograph with its stat badges, set in the VSL frame's place.
 *
 * Copy order, fixed (funnel-copy/01-landing.md): audience pill → two-line
 * H1 → italic positioning line → lead → concern chips (3 + 3) → photo →
 * name plate → CTA lockup → credibility table.
 */
export const HERO_PHOTO = { src: '/expert/stutie.webp', w: 1200, h: 1500 };

const CHIP_ROWS = [
  ['Marital & Relationship Issues', 'Grief & Personal Loss', 'Chronic Health Issues'],
  ['Family & Children’s Concerns', 'Major Life Transitions', 'Personal & Spiritual Growth'],
] as const;

const STATS = [
  { num: '1000+', lbl: 'People Guided Globally' },
  { num: '17+ Years', lbl: 'Of Experience' },
  { num: '4-Part Life Analysis', lbl: 'Beyond Traditional Astrology' },
  { num: '100%', lbl: 'Personalised Reading' },
] as const;

const d = (s: string) => ({ '--d': s }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="sdp-hero">
      <div className="sdp-wrap sdp-hero-inner">
        <div className="sdp-eyebrow-pill">
          <span className="glowdot" aria-hidden />
          <span className="eb-text">
            <span className="eb-kicker">For Successful Men &amp; Women</span>{' '}
            <span className="eb-body">Seeking Deeper Clarity In Their Personal Lives</span>
          </span>
        </div>

        <h1 className="sdp-h1" data-sdp-reveal style={d('.06s')}>
          <span className="sdp-h1-l1">You’ve Built A Successful Life.</span>
          <span className="sdp-h1-l1">
            But Some Questions Still Don’t Have <em>Clear Answers.</em>
          </span>
        </h1>

        <p className="sdp-hero-sub" data-sdp-reveal style={d('.12s')}>
          <em>
            Personalised Spiritual Guidance That Goes Beyond Conventional Astrology, Numerology &amp; Future
            Predictions.
          </em>
        </p>

        <p className="sdp-hero-lead" data-sdp-reveal style={d('.15s')}>
          Through her signature <strong>4D Clarity Method</strong>, Stutie begins with your Soul Blueprint,
          exploring your energetic imprint and drawing on Astrology, Numerology, soul-level insights &amp; your
          surroundings to offer a broader perspective on your situation.
        </p>

        <div className="sdp-hero-markers" data-sdp-reveal style={d('.17s')} aria-label="Concerns covered">
          {CHIP_ROWS.map((row, r) => (
            <div className="sdp-hero-markers-row" key={r}>
              {row.map((m) => (
                <span className="sdp-marker-chip" key={m}>
                  <span className="sdp-marker-dot" aria-hidden />
                  {m}
                </span>
              ))}
            </div>
          ))}
        </div>

        <div className="sdp-hero-feature" data-sdp-reveal style={d('.2s')}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset('/expert/Stutie_VSL_Image.webp')}
            alt="Stutie Gupta: 4D comprehensive reading, 1000+ people guided globally, 17+ years of experience"
            width={1448}
            height={1086}
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="sdp-hero-name" data-sdp-reveal style={d('.23s')}>
          <p className="sdp-hero-name-nm">Stutie Gupta</p>
          <p className="sdp-hero-name-role">
            <span className="part">Soul Architect</span> <span className="sep" aria-hidden>|</span>{' '}
            <span className="part">Founder, 4D Clarity Method</span>
          </p>
        </div>

        <div data-sdp-reveal style={d('.26s')}>
          <CtaLockup />
        </div>

        <div className="sdp-cred-row" data-sdp-reveal style={d('.34s')}>
          {STATS.map((s) => (
            <div className="sdp-cred-card" key={s.lbl}>
              <div className="sdp-cred-num">{s.num}</div>
              <div className="sdp-cred-lbl">{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { CSSProperties } from 'react';
import { asset } from './asset-version';

/**
 * Method · Conventional readings vs Stutie's 4D Clarity Method, built as a
 * page element from the copy doc's comparison graphic: live text, a CSS Venn,
 * and the graphic's own artwork cut out as assets in /method/compare
 * (three illustration discs; line icons as alpha masks, coloured by CSS).
 *
 * Grid of 2 columns × 5 rows (head + 4 rows). The 4D column's cells share
 * one continuous gold-edged panel; on phones it stays side by side, smaller.
 */

const ILLOS = [
  { src: '/method/compare/illo-astrology.webp', label: 'Astrology' },
  { src: '/method/compare/illo-numerology.webp', label: 'Numerology' },
  { src: '/method/compare/illo-other.webp', label: 'Other Readings' },
] as const;

const ROWS = [
  {
    conv: {
      icon: 'ic-method',
      title: 'Starts with one method',
      body: 'Most readings begin with one approach, like Astrology, Numerology or another single practice.',
    },
    clarity: {
      icon: 'ic-situation',
      title: 'Starts with your situation',
      body: 'Stutie begins with your Soul Blueprint to understand what really needs attention in your case.',
    },
  },
  {
    conv: {
      icon: 'ic-lens',
      title: 'Looks through one lens',
      body: 'The reading usually follows one main system and gives guidance from that perspective.',
    },
    clarity: {
      icon: 'ic-lenses',
      title: 'Looks through multiple lenses',
      body: 'She may draw on Astrology, Numerology, soul-level insights and your surroundings, depending on what is most relevant for you.',
    },
  },
  {
    conv: {
      icon: 'ic-question',
      title: 'Answers the question you ask',
      body: 'Many readings focus mainly on the specific question you bring, or on future predictions.',
    },
    clarity: {
      icon: 'ic-bigger',
      title: 'Looks at the bigger picture',
      body: 'The reading also helps uncover deeper patterns, underlying influences and things you may not have considered before.',
    },
  },
  {
    conv: {
      icon: 'ic-support',
      title: 'One reading, one level of support',
      body: 'You receive insights and recommendations based on that reading.',
    },
    clarity: {
      icon: 'ic-depth',
      title: 'Personalised guidance with depth',
      body: 'You receive guidance based on your personal situation, with the option for continued support if needed.',
    },
  },
] as const;

/** A line icon from the graphic, as a CSS mask so it takes the theme colour. */
function MaskIcon({ name }: { name: string }) {
  return (
    <span
      className="cmp-ic"
      aria-hidden
      style={{ '--m': `url(${asset(`/method/compare/${name}.webp`)})` } as CSSProperties}
    />
  );
}

/* Venn glyphs, drawn to match the graphic's thin line style */
const Planet = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
    <circle cx="12" cy="12" r="5.2" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <ellipse cx="12" cy="12" rx="10" ry="3.6" fill="none" stroke="currentColor" strokeWidth="1.3" transform="rotate(-22 12 12)" />
  </svg>
);
const Dots = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
    {[5, 12, 19].flatMap((y) => [5, 12, 19].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" fill="currentColor" />))}
  </svg>
);
const House = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
    <path d="M3.5 11 12 4l8.5 7M6 9.5V20h4.5v-5h3v5H18V9.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);

function Venn() {
  return (
    <div className="cmp-venn" role="img" aria-label="Astrology, Numerology, Soul Insights and Surroundings, overlapping">
      <span className="v v-astro">
        <Planet />
        Astrology
      </span>
      <span className="v v-num">
        <Dots />
        Numerology
      </span>
      <span className="v v-soul">
        <MaskIcon name="ic-situation" />
        Soul Insights
      </span>
      <span className="v v-surr">
        <House />
        Surroundings
      </span>
      <span className="v-core">
        <MaskIcon name="ic-situation" />
      </span>
    </div>
  );
}

export function MethodCompare() {
  return (
    <div className="sdp-cmp">
      <div className="sdp-cmp-orn" aria-hidden>
        <span />
        <MaskIcon name="ic-situation" />
        <span />
      </div>

      <div className="sdp-cmp-grid" role="table" aria-label="Conventional readings compared with Stutie’s 4D Clarity Method">
        {/* reveal runs on the cell CONTENT (.cmp-in): the cell boxes stay put, so
            the gold column never breaks and hover transitions are not overridden */}
        <div className="cmp-cell cmp-head is-conv" role="columnheader">
          <div className="cmp-in" data-sdp-reveal style={{ '--d': '.04s' } as CSSProperties}>
            <h3 className="cmp-head-title">Conventional Astrology / Numerology Readings</h3>
            <ul className="cmp-illos">
              {ILLOS.map((it) => (
                <li key={it.label}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(it.src)} alt="" width={240} height={240} loading="lazy" decoding="async" />
                  <span>{it.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="cmp-cell cmp-head is-4d" role="columnheader">
          <div className="cmp-in" data-sdp-reveal style={{ '--d': '.12s' } as CSSProperties}>
            <h3 className="cmp-head-title">
              Stutie’s <span>4D Clarity Method</span>
            </h3>
            <Venn />
          </div>
        </div>

        {ROWS.map((r, i) => (
          <div className="cmp-row" role="row" key={r.conv.title} style={{ '--i': i } as CSSProperties}>
            {(['conv', 'clarity'] as const).map((side) => {
              const c = r[side];
              return (
                <div
                  key={side}
                  role="cell"
                  className={`cmp-cell ${side === 'conv' ? 'is-conv' : 'is-4d'}${i === ROWS.length - 1 ? ' is-last' : ''}`}
                >
                  <div
                    className="cmp-in"
                    data-sdp-reveal
                    style={{ '--d': `${0.08 + i * 0.08 + (side === 'clarity' ? 0.05 : 0)}s` } as CSSProperties}
                  >
                    <MaskIcon name={c.icon} />
                    <div className="cmp-txt">
                      <h4>{c.title}</h4>
                      <p>{c.body}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

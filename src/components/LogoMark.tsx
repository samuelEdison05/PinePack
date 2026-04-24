import React, { useEffect, useRef, useState } from 'react';

/**
 * Pine Pack — exact recreation of the uploaded PP monogram logo.
 *
 * Two overlapping P letterforms, thick rounded monoline strokes,
 * warm amber-gold colour (#F5AD1E).
 *
 * Outer P: large, stem on far left, big D-bowl.
 * Inner P: smaller, offset right+down, smaller D-bowl.
 * Both stems extend to same bottom point.
 *
 * Modes: draw | pulse | hover | static
 */

const GOLD = '#F5AD1E';

interface Props {
  size?:     number;
  mode?:     'draw' | 'pulse' | 'hover' | 'static';
  delay?:    number;
  showText?: boolean;
}

export function LogoMark({
  size     = 44,
  mode     = 'static',
  delay    = 0,
  showText = false,
}: Props) {
  const outerRef = useRef<SVGPathElement>(null);
  const innerRef = useRef<SVGPathElement>(null);
  const [drawn, setDrawn]   = useState(false);

  /* ── Draw animation ── */
  useEffect(() => {
    if (mode !== 'draw') { setDrawn(true); return; }
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const oLen = outer.getTotalLength();
    const iLen = inner.getTotalLength();

    outer.style.strokeDasharray  = `${oLen}`;
    outer.style.strokeDashoffset = `${oLen}`;
    inner.style.strokeDasharray  = `${iLen}`;
    inner.style.strokeDashoffset = `${iLen}`;

    // Outer P draws first
    const t1 = setTimeout(() => {
      outer.style.transition       = `stroke-dashoffset 1.1s cubic-bezier(0.22,1,0.36,1)`;
      outer.style.strokeDashoffset = '0';
    }, delay * 1000 + 80);

    // Inner P draws after
    const t2 = setTimeout(() => {
      inner.style.transition       = `stroke-dashoffset 0.95s cubic-bezier(0.22,1,0.36,1)`;
      inner.style.strokeDashoffset = '0';
      setTimeout(() => setDrawn(true), 700);
    }, delay * 1000 + 320);

    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [mode, delay]);

  /*
   * ViewBox: 0 0 220 260
   *
   * Outer P — large:
   *   Stem centre x=28, top y=20, bowl bottom terminus y=162, stem bottom y=248
   *   Bowl: Q 28,6 43,6  →  L 130,6  →  Q 194,6 194,78  →  Q 194,150 130,150  →  L 43,150  →  Q 28,150 28,162
   *
   * Inner P — smaller, offset right 35, down 30:
   *   Stem centre x=63, top y=50, bowl bottom terminus y=190, stem bottom y=248
   *   Bowl: Q 63,36 76,36  →  L 154,36  →  Q 208,36 208,112  →  Q 208,178 154,178  →  L 76,178  →  Q 63,178 63,190
   */
  const VW = 220, VH = 260;
  const h  = size * (VH / VW);

  const markSvg = (
    <svg
      viewBox={`0 0 ${VW} ${VH}`}
      width={size}
      height={h}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: 'visible', display: 'block' }}>

      <defs>
        <filter id="pp-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feFlood floodColor={GOLD} floodOpacity="0.65" result="c" />
          <feComposite in="c" in2="blur" operator="in" result="glow" />
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {mode === 'pulse' && (
          <style>{`
            @keyframes pp-breathe {
              0%,100% { opacity:0.82; filter:drop-shadow(0 0 4px ${GOLD}55); }
              50%      { opacity:1;   filter:drop-shadow(0 0 14px ${GOLD}aa) drop-shadow(0 0 28px ${GOLD}44); }
            }
            @keyframes pp-stroke-pulse {
              0%,100% { stroke: ${GOLD}; }
              50%      { stroke: #FFD060; }
            }
            .pp-pulse-g      { animation: pp-breathe 3.2s ease-in-out infinite; }
            .pp-pulse-g path { animation: pp-stroke-pulse 3.2s ease-in-out infinite; }
          `}</style>
        )}

        {mode === 'hover' && (
          <style>{`
            .pp-hover-g           { transition: filter 0.3s ease, opacity 0.3s ease; }
            .pp-hover-g:hover     { filter: drop-shadow(0 0 10px ${GOLD}cc) drop-shadow(0 0 22px ${GOLD}66); }
          `}</style>
        )}
      </defs>

      <g className={
        mode === 'pulse' ? 'pp-pulse-g' :
        mode === 'hover' ? 'pp-hover-g' : ''
      }>

        {/* ── Outer P ───────────────────────────────────────────────
            Large P: stem left, big rounded D-bowl.
            Path traces: up stem → across top → around bowl → back to mid-stem stub
        ──────────────────────────────────────────────────────────── */}
        <path
          ref={outerRef}
          d="M 28,248 L 28,20 Q 28,6 43,6 L 130,6 Q 194,6 194,78 Q 194,150 130,150 L 43,150 Q 28,150 28,162"
          stroke={GOLD}
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* ── Inner P ───────────────────────────────────────────────
            Smaller P: offset right+down inside outer P's bowl.
            Bowl is smaller — creates the layered PP depth effect.
        ──────────────────────────────────────────────────────────── */}
        <path
          ref={innerRef}
          d="M 63,248 L 63,50 Q 63,36 76,36 L 154,36 Q 208,36 208,112 Q 208,178 154,178 L 76,178 Q 63,178 63,190"
          stroke={GOLD}
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

      </g>
    </svg>
  );

  if (!showText) return markSvg;

  /* ── Full lockup: mark + wordmark ── */
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap: size * 0.2 }}>
      {markSvg}

      {/* PINE PACK */}
      <div style={{ overflow:'hidden' }}>
        <p style={{
          fontFamily: '"Outfit","Helvetica Neue",Arial,sans-serif',
          fontWeight:  700,
          fontSize:    size * 0.3,
          letterSpacing: '0.3em',
          color:       GOLD,
          lineHeight:  1,
          margin:      0,
          opacity:    drawn ? 1 : 0,
          transform:  drawn ? 'translateY(0)' : 'translateY(70%)',
          transition: 'opacity 0.5s ease 0.05s, transform 0.55s cubic-bezier(0.22,1,0.36,1) 0.05s',
        }}>
          PINE PACK
        </p>
      </div>

      {/* TIMBER */}
      <div style={{ overflow:'hidden', marginTop: -(size * 0.06) }}>
        <p style={{
          fontFamily: '"Outfit","Helvetica Neue",Arial,sans-serif',
          fontWeight:  300,
          fontSize:    size * 0.17,
          letterSpacing: '0.55em',
          color:       GOLD,
          lineHeight:  1,
          margin:      0,
          opacity:    drawn ? 0.9 : 0,
          transform:  drawn ? 'translateY(0)' : 'translateY(70%)',
          transition: 'opacity 0.5s ease 0.2s, transform 0.55s cubic-bezier(0.22,1,0.36,1) 0.2s',
        }}>
          TIMBER
        </p>
      </div>
    </div>
  );
}

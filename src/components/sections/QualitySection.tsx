import React, { useRef, useState, useEffect } from 'react';

/* Design tokens */
const GOLD = '#B8962E';
const GOLD_LIGHT = '#DBC77A';
const CREAM = '#F5E8C7';
const EASE = 'cubic-bezier(0.22,1,0.36,1)';

const GLASS: React.CSSProperties = {
  background:
    'linear-gradient(145deg, rgba(14,11,18,0.68) 0%, rgba(6,5,9,0.82) 100%)',
  border: '1px solid rgba(184,150,46,0.14)',
  borderRadius: 24,
  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',
  boxShadow:
    '0 14px 42px rgba(0,0,0,0.45), inset 0 1px 0 rgba(219,199,122,0.06)',
};

function FadeIn({ children, delay = 0, y = 24, className = '' }: {
  children: React.ReactNode; delay?: number; y?: number; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.05 }
    );
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : `translateY(${y}px)`,
      transition: `opacity 0.8s ${EASE} ${delay}s, transform 0.8s ${EASE} ${delay}s`,
    }}>{children}</div>
  );
}

/* Shield icon — ISPM-15 mark */
const ShieldIcon = () => (
  <svg viewBox="0 0 64 64" width="100%" height="100%" fill="none">
    <defs>
      <linearGradient id="qShield" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={GOLD} />
        <stop offset="100%" stopColor={GOLD_LIGHT} />
      </linearGradient>
    </defs>
    <path d="M32 4 L56 14 V30 C56 46 44 56 32 60 C20 56 8 46 8 30 V14 Z"
      stroke="url(#qShield)" strokeWidth="1.4" />
    <path d="M22 32 L29 39 L42 24" stroke={GOLD_LIGHT} strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" />
    <text x="32" y="52" textAnchor="middle" fill={GOLD}
      fontSize="5" fontFamily="monospace" letterSpacing="1">IPPC</text>
  </svg>
);

export const QualitySection = () => {
  const stats = [
    { n: '56°C',  l: 'Core Temperature',   s: 'ISPM-15 minimum'      },
    { n: '30+',   l: 'Min Treatment Time', s: 'Per cycle'             },
    { n: '180+',  l: 'Countries Covered',  s: 'Full IPPC compliance'  },
    { n: '0',     l: 'Rejection Risk',     s: 'With valid IPPC stamp' },
  ];

  const included = [
    'In-house heat treatment chamber',
    'IPPC stamp on every unit',
    'Full customs documentation',
    'Same-day treatment available',
    'Covers EU, USA, China, GCC & 175+ more',
    'Zero risk of cargo rejection',
  ];

  return (
    <section id="quality" className="w-full relative"
      style={{ paddingTop: '6rem', paddingBottom: '7rem' }}>

      {/* Base */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'rgba(4,4,6,0.94)' }} />

      {/* Radial gold lighting */}
      <div className="absolute pointer-events-none"
        style={{
          top: '8%', right: '-12%', width: '55%', height: '55%',
          background: 'radial-gradient(circle, rgba(184,150,46,0.10) 0%, transparent 60%)',
          filter: 'blur(40px)',
        }} />
      <div className="absolute pointer-events-none"
        style={{
          bottom: '5%', left: '-10%', width: '45%', height: '45%',
          background: 'radial-gradient(circle, rgba(184,150,46,0.07) 0%, transparent 60%)',
          filter: 'blur(36px)',
        }} />

      <div className="relative z-10 section-container">

        {/* Eyebrow */}
        <FadeIn delay={0}>
          <div className="flex items-center gap-4 mb-10">
            <span style={{
              padding: '6px 16px',
              borderRadius: 999,
              border: '1px solid rgba(184,150,46,0.35)',
              background: 'linear-gradient(135deg, rgba(184,150,46,0.10), rgba(184,150,46,0.02))',
              backdropFilter: 'blur(6px)',
            }}>
              <span className="font-mono uppercase tracking-[0.4em]"
                style={{ fontSize: '0.6rem', color: GOLD_LIGHT }}>
                ◆&nbsp;&nbsp;Heat&nbsp;Treatment&nbsp;&amp;&nbsp;Compliance
              </span>
            </span>
          </div>
        </FadeIn>

        {/* Headline + subtitle */}
        <FadeIn delay={0.05}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <h2 className="font-serif font-semibold"
                style={{
                  fontSize: 'clamp(3.2rem,6.5vw,8.5rem)',
                  lineHeight: 0.9,
                  letterSpacing: '-0.02em',
                  margin: 0,
                  color: CREAM,
                }}>
                ISPM-15
              </h2>
              <h2 className="font-serif font-semibold italic"
                style={{
                  fontSize: 'clamp(3.2rem,6.5vw,8.5rem)',
                  lineHeight: 0.9,
                  letterSpacing: '-0.02em',
                  margin: 0,
                  background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 50%, ${GOLD} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                Certified
              </h2>
            </div>
            <p className="font-light md:text-right"
              style={{
                fontSize: '1rem',
                color: 'rgba(245,232,199,0.55)',
                maxWidth: 260,
                lineHeight: 1.75,
                paddingBottom: '0.6rem',
              }}>
              Certified for 180+ countries.<br />Every unit IPPC stamped.
            </p>
          </div>
        </FadeIn>

        {/* BENTO GRID — hero card + stats */}
        <FadeIn delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-5 mb-6">

            {/* Hero IPPC card — spans 2 cols */}
            <div className="md:col-span-2 md:row-span-2 relative overflow-hidden flex flex-col justify-between"
              style={{
                ...GLASS,
                padding: '2rem',
                background:
                  'linear-gradient(160deg, rgba(184,150,46,0.14) 0%, rgba(14,11,18,0.72) 55%, rgba(6,5,9,0.88) 100%)',
                border: '1px solid rgba(184,150,46,0.26)',
                minHeight: 320,
              }}>
              <div style={{ width: 110, height: 110 }}>
                <ShieldIcon />
              </div>
              <div>
                <p className="font-mono uppercase tracking-[0.3em] mb-3"
                  style={{ fontSize: '0.56rem', color: 'rgba(219,199,122,0.7)' }}>
                  Compliance Mark
                </p>
                <h3 className="font-serif"
                  style={{
                    fontSize: 'clamp(1.6rem,2.4vw,2.2rem)',
                    lineHeight: 1.1,
                    color: CREAM,
                    margin: 0,
                    fontWeight: 500,
                  }}>
                  Globally recognised{' '}
                  <span style={{ color: GOLD_LIGHT, fontStyle: 'italic' }}>
                    IPPC stamp
                  </span>
                </h3>
                <p className="font-light mt-3"
                  style={{
                    fontSize: '0.92rem',
                    color: 'rgba(245,232,199,0.55)',
                    lineHeight: 1.6,
                  }}>
                  Applied to every pallet, crate &amp; dunnage unit.
                </p>
              </div>
            </div>

            {/* Stat cards */}
            {stats.map((st, i) => (
              <div key={st.l} className="md:col-span-2 relative overflow-hidden group"
                style={{
                  ...GLASS,
                  padding: '1.6rem 1.8rem',
                  minHeight: 150,
                  transition: `transform 0.45s ${EASE}, border-color 0.3s ease, box-shadow 0.45s ${EASE}`,
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget;
                  el.style.transform = 'translateY(-4px)';
                  el.style.borderColor = 'rgba(184,150,46,0.32)';
                  el.style.boxShadow =
                    '0 22px 56px rgba(0,0,0,0.55), 0 0 42px rgba(184,150,46,0.18), inset 0 1px 0 rgba(219,199,122,0.10)';
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget;
                  el.style.transform = 'translateY(0)';
                  el.style.borderColor = 'rgba(184,150,46,0.14)';
                  el.style.boxShadow =
                    '0 14px 42px rgba(0,0,0,0.45), inset 0 1px 0 rgba(219,199,122,0.06)';
                }}>
                <div className="flex items-start justify-between mb-5">
                  <span className="font-mono"
                    style={{ fontSize: '0.58rem', color: 'rgba(184,150,46,0.55)', letterSpacing: '0.18em' }}>
                    0{i + 1}
                  </span>
                  <div style={{
                    width: 28, height: 2,
                    background: `linear-gradient(to right, ${GOLD}, rgba(184,150,46,0.1))`,
                  }} />
                </div>
                <div className="font-serif"
                  style={{
                    fontSize: 'clamp(2.4rem,3.8vw,3.6rem)',
                    lineHeight: 1,
                    color: CREAM,
                    fontWeight: 600,
                    letterSpacing: '-0.02em',
                  }}>
                  {st.n}
                </div>
                <div className="font-mono uppercase mt-3"
                  style={{ fontSize: '0.66rem', color: GOLD_LIGHT, letterSpacing: '0.2em' }}>
                  {st.l}
                </div>
                <div className="font-light mt-1"
                  style={{ fontSize: '0.78rem', color: 'rgba(245,232,199,0.42)' }}>
                  {st.s}
                </div>
              </div>
            ))}

          </div>
        </FadeIn>

        {/* Description + Included card */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-5">

          <FadeIn delay={0.18} className="md:col-span-3">
            <div style={{ ...GLASS, padding: 'clamp(1.8rem,3vw,2.6rem)' }}>
              <p className="font-light"
                style={{
                  fontSize: 'clamp(1rem,1.2vw,1.18rem)',
                  color: 'rgba(245,232,199,0.82)',
                  lineHeight: 2,
                  margin: 0,
                }}>
                All export pallets and crates are heat treated in-house to{' '}
                <strong style={{ color: CREAM, fontWeight: 500 }}>
                  56°C core temperature
                </strong>{' '}
                for 30+ minutes, meeting ISPM-15 requirements for 180+ countries including
                the EU, USA, China, Saudi Arabia and Australia.
              </p>
              <div className="h-px my-6"
                style={{ background: 'linear-gradient(to right, rgba(184,150,46,0.35), transparent)' }} />
              <p className="font-light"
                style={{
                  fontSize: 'clamp(1rem,1.2vw,1.18rem)',
                  color: 'rgba(245,232,199,0.82)',
                  lineHeight: 2,
                  margin: 0,
                }}>
                Every unit receives an official{' '}
                <strong style={{ color: CREAM, fontWeight: 500 }}>IPPC stamp</strong>{' '}
                with full traceability — zero risk of customs rejection at any port worldwide.
              </p>

              {/* Pill CTA */}
              <a href="#contact"
                className="inline-flex items-center gap-3 mt-8 group"
                style={{
                  padding: '14px 28px',
                  borderRadius: 999,
                  background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`,
                  color: '#0a0810',
                  fontWeight: 600,
                  boxShadow: '0 10px 28px rgba(184,150,46,0.28)',
                  transition: `transform 0.3s ${EASE}, box-shadow 0.3s ${EASE}`,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 16px 36px rgba(184,150,46,0.4)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 28px rgba(184,150,46,0.28)';
                }}>
                <span className="font-mono uppercase tracking-[0.3em]"
                  style={{ fontSize: '0.68rem' }}>
                  Get ISPM-15 Pallets
                </span>
                <span style={{ fontSize: '0.9rem' }}>→</span>
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.25} className="md:col-span-2">
            <div style={{ ...GLASS, padding: 'clamp(1.8rem,3vw,2.4rem)', height: '100%' }}>
              <div className="flex items-center gap-3 mb-6">
                <span style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: `linear-gradient(135deg, ${GOLD}, ${GOLD_LIGHT})`,
                  boxShadow: `0 0 10px ${GOLD}`,
                }} />
                <p className="font-mono uppercase"
                  style={{ fontSize: '0.62rem', letterSpacing: '0.38em', color: GOLD_LIGHT }}>
                  What's&nbsp;Included
                </p>
              </div>
              <div className="flex flex-col gap-2.5">
                {included.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 group"
                    style={{
                      padding: '0.85rem 1rem',
                      borderRadius: 14,
                      background: 'rgba(184,150,46,0.04)',
                      border: '1px solid rgba(184,150,46,0.10)',
                      transition: `background 0.25s, border-color 0.25s, transform 0.3s ${EASE}`,
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgba(184,150,46,0.09)';
                      e.currentTarget.style.borderColor = 'rgba(184,150,46,0.22)';
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(184,150,46,0.04)';
                      e.currentTarget.style.borderColor = 'rgba(184,150,46,0.10)';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}>
                    <span style={{
                      color: GOLD_LIGHT,
                      fontSize: '0.9rem',
                      lineHeight: 1.4,
                      flexShrink: 0,
                    }}>✓</span>
                    <span className="font-light"
                      style={{
                        fontSize: 'clamp(0.88rem,1vw,1rem)',
                        color: 'rgba(245,232,199,0.82)',
                        lineHeight: 1.55,
                      }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};

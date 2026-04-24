import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { SplitText } from '../SplitText';

const GOLD = '#B8962E';
const GOLD_LIGHT = '#DBC77A';
const CREAM = '#F5E8C7';
const EASE = 'cubic-bezier(0.22,1,0.36,1)';

const GLASS: React.CSSProperties = {
  background:
    'linear-gradient(145deg, rgba(14,11,18,0.68) 0%, rgba(6,5,9,0.82) 100%)',
  border: '1px solid rgba(184,150,46,0.14)',
  borderRadius: 22,
  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',
  boxShadow:
    '0 14px 42px rgba(0,0,0,0.45), inset 0 1px 0 rgba(219,199,122,0.06)',
};

/* ─── Icon set (inline SVG) ───────────────────────────────── */
const Icons = {
  'Logistics & Freight': (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3">
      <rect x="4" y="16" width="22" height="18" rx="1" />
      <path d="M26 22 h10 l6 6 v6 H26 z" />
      <circle cx="14" cy="38" r="3" fill="currentColor" />
      <circle cx="34" cy="38" r="3" fill="currentColor" />
    </svg>
  ),
  'Oil & Gas': (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3">
      <path d="M24 6 C28 14 32 18 32 26 C32 32 28 36 24 36 C20 36 16 32 16 26 C16 18 20 14 24 6 Z"
        fill="currentColor" fillOpacity="0.12" />
      <path d="M24 6 C28 14 32 18 32 26 C32 32 28 36 24 36 C20 36 16 32 16 26 C16 18 20 14 24 6 Z" />
      <circle cx="24" cy="28" r="2.5" fill="currentColor" />
    </svg>
  ),
  'Manufacturing': (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3">
      <rect x="6" y="20" width="36" height="18" rx="1" />
      <path d="M14 20 V10 l6 4 V10 l6 4 V10 l6 4 V20" />
      <rect x="12" y="28" width="6" height="6" fill="currentColor" fillOpacity="0.3" />
      <rect x="22" y="28" width="6" height="6" fill="currentColor" fillOpacity="0.3" />
      <rect x="32" y="28" width="6" height="6" fill="currentColor" fillOpacity="0.3" />
    </svg>
  ),
  'Construction': (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3">
      <path d="M8 40 L24 10 L40 40 Z" fill="currentColor" fillOpacity="0.10" />
      <path d="M8 40 L24 10 L40 40 Z" />
      <rect x="18" y="28" width="12" height="12" fill="currentColor" fillOpacity="0.25" />
      <path d="M24 10 V6" strokeWidth="2" />
    </svg>
  ),
  'Electrical & Cable': (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3">
      <circle cx="24" cy="24" r="14" />
      <circle cx="24" cy="24" r="6" fill="currentColor" fillOpacity="0.2" />
      <circle cx="24" cy="24" r="2" fill="currentColor" />
      <path d="M24 10 V6 M24 42 V38 M10 24 H6 M42 24 H38" strokeWidth="2" />
    </svg>
  ),
  'Machinery Export': (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3">
      <circle cx="18" cy="26" r="8" />
      <circle cx="18" cy="26" r="3" fill="currentColor" />
      <circle cx="32" cy="18" r="6" />
      <circle cx="32" cy="18" r="2" fill="currentColor" />
      <path d="M18 18 V10 M38 18 H44" strokeWidth="2" />
    </svg>
  ),
  'FMCG & Retail': (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3">
      <path d="M8 12 H12 L16 32 H40 L44 18 H16" />
      <circle cx="18" cy="40" r="3" fill="currentColor" />
      <circle cx="36" cy="40" r="3" fill="currentColor" />
      <rect x="22" y="22" width="14" height="8" fill="currentColor" fillOpacity="0.15" />
    </svg>
  ),
  'Furniture': (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3">
      <path d="M10 18 H38 V30 H10 Z" fill="currentColor" fillOpacity="0.12" />
      <path d="M10 18 V12 H38 V18" />
      <path d="M10 30 V38 M38 30 V38" strokeWidth="2" />
      <path d="M14 26 H34" />
    </svg>
  ),
};

const industries = [
  { name: 'Logistics & Freight', tag: 'Primary sector' },
  { name: 'Oil & Gas',           tag: 'Heavy-duty'     },
  { name: 'Manufacturing',       tag: 'High volume'    },
  { name: 'Construction',        tag: 'Custom crates'  },
  { name: 'Electrical & Cable',  tag: 'Cable drums'    },
  { name: 'Machinery Export',    tag: 'ISPM-15'        },
  { name: 'FMCG & Retail',       tag: 'Rapid turnover' },
  { name: 'Furniture',           tag: 'Protective'     },
];

/* ─── Industry card ─────────────────────────────────────── */
function IndustryCard({ name, tag, i }: { name: string; tag: string; i: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 8;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 8;
    el.style.transform = `perspective(800px) rotateX(${-y}deg) rotateY(${x}deg) translateY(-6px)`;
  };
  const onLeave = () => {
    if (ref.current)
      ref.current.style.transform =
        'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, margin: '-60px' }}>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="relative overflow-hidden group cursor-default"
        style={{
          ...GLASS,
          padding: '2rem 1.6rem',
          minHeight: 220,
          transition: `transform 0.5s ${EASE}, border-color 0.3s ease, box-shadow 0.5s ${EASE}`,
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'rgba(184,150,46,0.32)';
          e.currentTarget.style.boxShadow =
            '0 24px 60px rgba(0,0,0,0.55), 0 0 48px rgba(184,150,46,0.18), inset 0 1px 0 rgba(219,199,122,0.10)';
        }}>
        {/* Radial glow on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(184,150,46,0.14) 0%, transparent 70%)',
            transition: 'opacity 0.4s ease',
          }} />

        {/* Tag chip */}
        <div className="relative flex items-center justify-between mb-6">
          <span className="font-mono"
            style={{
              fontSize: '0.55rem',
              color: 'rgba(184,150,46,0.55)',
              letterSpacing: '0.25em',
            }}>
            {String(i + 1).padStart(2, '0')}
          </span>
          <span style={{
            padding: '3px 10px',
            borderRadius: 999,
            border: '1px solid rgba(184,150,46,0.22)',
            background: 'rgba(184,150,46,0.06)',
            fontSize: '0.55rem',
            color: GOLD_LIGHT,
            fontFamily: 'monospace',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}>
            {tag}
          </span>
        </div>

        {/* Icon */}
        <div className="relative flex items-center justify-center mb-7"
          style={{
            width: 64, height: 64,
            color: GOLD,
            transition: `transform 0.45s ${EASE}, color 0.3s ease`,
          }}>
          <div className="absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(circle, rgba(184,150,46,0.18) 0%, transparent 70%)',
              filter: 'blur(12px)',
            }} />
          <div className="relative" style={{ color: GOLD_LIGHT }}>
            {Icons[name as keyof typeof Icons]}
          </div>
        </div>

        {/* Label */}
        <h3 className="relative font-serif"
          style={{
            fontSize: 'clamp(1.1rem,1.3vw,1.3rem)',
            color: CREAM,
            lineHeight: 1.25,
            fontWeight: 500,
            letterSpacing: '-0.01em',
          }}>
          {name}
        </h3>

        {/* Hover gold line */}
        <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full"
          style={{
            background: `linear-gradient(to right, ${GOLD}, ${GOLD_LIGHT}, ${GOLD})`,
            transition: `width 0.55s ${EASE}`,
          }} />
      </div>
    </motion.div>
  );
}

/* ─── Main section ──────────────────────────────────────── */
export const Industries = () => (
  <section id="industries"
    className="min-h-screen w-full flex flex-col items-center justify-center relative"
    style={{ padding: '6rem 0 7rem' }}>

    <div className="absolute inset-0 pointer-events-none"
      style={{ background: 'rgba(4,4,6,0.72)' }} />

    {/* Radial accents */}
    <div className="absolute pointer-events-none"
      style={{
        top: '18%', left: '-8%', width: '40%', height: '40%',
        background: 'radial-gradient(circle, rgba(184,150,46,0.08) 0%, transparent 60%)',
        filter: 'blur(40px)',
      }} />
    <div className="absolute pointer-events-none"
      style={{
        bottom: '12%', right: '-10%', width: '45%', height: '45%',
        background: 'radial-gradient(circle, rgba(184,150,46,0.06) 0%, transparent 60%)',
        filter: 'blur(46px)',
      }} />

    <div className="relative z-10 section-container"
      style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>

      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: '-60px' }}
          className="inline-flex items-center mb-7"
          style={{
            padding: '6px 18px',
            borderRadius: 999,
            border: '1px solid rgba(184,150,46,0.32)',
            background: 'linear-gradient(135deg, rgba(184,150,46,0.1), rgba(184,150,46,0.02))',
            backdropFilter: 'blur(6px)',
          }}>
          <span className="font-mono uppercase tracking-[0.45em]"
            style={{ fontSize: '0.6rem', color: GOLD_LIGHT }}>
            ◆&nbsp;&nbsp;Who&nbsp;We&nbsp;Supply
          </span>
        </motion.div>

        <div className="flex flex-wrap justify-center" style={{ columnGap: '0.3em' }}>
          <SplitText
            text="Industries"
            as="h2"
            className="font-serif font-light justify-center"
            style={{
              fontSize: 'clamp(3rem,7vw,7rem)',
              lineHeight: 0.9,
              letterSpacing: '-0.02em',
              color: CREAM,
            }}
            stagger={0.06}
            duration={0.9}
          />
          <SplitText
            text="We Serve"
            as="h2"
            className="font-serif font-light italic justify-center"
            style={{
              fontSize: 'clamp(3rem,7vw,7rem)',
              lineHeight: 0.9,
              letterSpacing: '-0.02em',
              color: GOLD_LIGHT,
            }}
            stagger={0.06}
            duration={0.9}
            delay={0.18}
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: '-60px' }}
          className="font-light mt-6"
          style={{ fontSize: '1.05rem', color: 'rgba(245,232,199,0.55)' }}>
          Trusted across the UAE's most demanding sectors
        </motion.p>
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
        {industries.map((ind, i) => (
          <IndustryCard key={ind.name} name={ind.name} tag={ind.tag} i={i} />
        ))}
      </div>

      {/* Service areas card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, margin: '-80px' }}
        className="flex flex-col md:flex-row items-center justify-between gap-5"
        style={{ ...GLASS, padding: '1.6rem 2rem', borderRadius: 999 }}>
        <div className="flex items-center gap-3">
          <span style={{
            width: 8, height: 8, borderRadius: '50%',
            background: `linear-gradient(135deg, ${GOLD}, ${GOLD_LIGHT})`,
            boxShadow: `0 0 10px ${GOLD}`,
          }} />
          <span className="font-mono uppercase"
            style={{ fontSize: '0.62rem', color: GOLD_LIGHT, letterSpacing: '0.3em' }}>
            Service&nbsp;Areas
          </span>
        </div>
        <p className="font-light text-center md:text-right"
          style={{
            fontSize: 'clamp(0.85rem,1vw,0.98rem)',
            color: 'rgba(245,232,199,0.7)',
            letterSpacing: '0.04em',
          }}>
          All UAE Emirates · Oman · Saudi Arabia · Qatar · Kuwait · Bahrain · All GCC
        </p>
      </motion.div>

    </div>
  </section>
);

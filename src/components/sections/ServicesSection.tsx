import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import { SplitText } from '../SplitText';

/* 01 Manufacturing — CNC pallet production machines */
import s1a from '../../Assets/services images/Ultra-realistic_cinematic_scene_202604230625.jpeg';
import s1b from '../../Assets/services images/Ultra-realistic_cinematic_scene_202604230625 (1).jpeg';
/* 02 ISPM-15 Heat Treatment — industrial kiln with steam */
import s2a from '../../Assets/services images/Cinematic_industrial_kiln_202604230625.jpeg';
import s2b from '../../Assets/services images/Cinematic_industrial_kiln_202604230626.jpeg';
/* 03 Storage & Logistics — warehouse + forklift operations */
import s3a from '../../Assets/services images/Large_warehouse_filled_202604230626.jpeg';
import s3b from '../../Assets/services images/Large_warehouse_filled_202604230626 (1).jpeg';
/* 04 Packaging Consultation — blueprint/planning meetings */
import s4a from '../../Assets/services images/Close-up_cinematic_scene_202604230627.jpeg';
import s4b from '../../Assets/services images/Close-up_cinematic_scene_202604230627 (1).jpeg';
/* 05 Bulk Supply Contracts — massive aerial pallet stacks */
import s5a from '../../Assets/services images/Massive_stacks_of_202604230628.jpeg';
import s5b from '../../Assets/services images/Massive_stacks_of_202604230628 (1).jpeg';
/* 06 Fast Delivery — UAE desert delivery truck + warehouse */
import s6a from '../../Assets/services images/Cinematic_scene_of_202604230628.jpeg';
import s6b from '../../Assets/services images/Large_warehouse_filled_202604230626 (2).jpeg';

const GOLD = '#B8962E';
const GOLD_LIGHT = '#DBC77A';
const CREAM = '#F5E8C7';
const EASE = 'cubic-bezier(0.22,1,0.36,1)';

const SERVICES = [
  { num: '01', tag: 'Manufacturing',     t: 'Custom Pallet Manufacturing', imgs: [s1a, s1b],
    sub: 'Any dimension, load capacity, forklift configuration. CAD-engineered to your exact spec.' },
  { num: '02', tag: 'Heat Treatment',    t: 'ISPM-15 Certified',           imgs: [s2a, s2b],
    sub: 'In-house chamber to 56°C for 30+ min. IPPC stamped, 180+ countries.' },
  { num: '03', tag: 'Logistics',         t: 'Storage & Logistics',         imgs: [s3a, s3b],
    sub: 'JIT delivery across all UAE emirates. Same-day dispatch available.' },
  { num: '04', tag: 'Advisory',          t: 'Packaging Consultation',      imgs: [s4a, s4b],
    sub: 'Free expert guidance on cargo type, compliance and best-value packaging.' },
  { num: '05', tag: 'Bulk Contracts',    t: 'Bulk Supply Contracts',       imgs: [s5a, s5b],
    sub: 'Fixed AED pricing and guaranteed weekly or monthly delivery volumes.' },
  { num: '06', tag: 'Delivery',          t: 'Fast UAE & Oman',             imgs: [s6a, s6b],
    sub: '24–48h across all UAE and Oman. Open to all GCC countries.' },
];

/* ─── Accordion panel ───────────────────────────────────── */
function ServicePanel({ s, i, isActive, onEnter }: {
  s: typeof SERVICES[0]; i: number;
  isActive: boolean; onEnter: () => void;
}) {
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setImgIdx(p => (p + 1) % s.imgs.length), 3200 + i * 300);
    return () => clearInterval(t);
  }, [s.imgs.length, i]);

  return (
    <div
      onMouseEnter={onEnter}
      onClick={() => { window.location.hash = '#contact'; }}
      style={{
        flex: isActive ? '4 0 0' : '1 0 0',
        transition: `flex 0.7s ${EASE}`,
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        minWidth: 0,
        height: '72vh',
        minHeight: '520px',
        borderRadius: 18,
      }}>

      {/* Auto-sliding images */}
      {s.imgs.map((img, di) => (
        <img key={di} src={img} alt={s.t}
          loading="lazy" decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            opacity: imgIdx === di ? 1 : 0,
            transform: isActive ? 'scale(1.03)' : 'scale(1.0)',
            transition: `opacity 1s ease, transform 0.9s ${EASE}`,
          }} />
      ))}

      {/* Gradient overlay */}
      <div className="absolute inset-0" style={{
        background: isActive
          ? 'linear-gradient(to top,rgba(3,3,5,0.92) 0%,rgba(3,3,5,0.15) 40%,transparent 70%)'
          : 'linear-gradient(to top,rgba(3,3,5,0.9) 0%,rgba(3,3,5,0.35) 55%,rgba(3,3,5,0.08) 100%)',
        transition: 'background 0.6s ease',
      }} />

      {/* Gold side bar on active */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: 3,
        background: `linear-gradient(to bottom, ${GOLD}, ${GOLD_LIGHT})`,
        transform: isActive ? 'scaleY(1)' : 'scaleY(0)',
        transformOrigin: 'top',
        transition: `transform 0.6s ${EASE}`,
        boxShadow: isActive ? `0 0 16px ${GOLD}` : 'none',
      }} />

      {/* Top row — pill tag + number */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        padding: '22px 20px 0',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
      }}>
        <span style={{
          fontFamily: 'monospace', fontSize: '0.55rem',
          textTransform: 'uppercase', letterSpacing: '0.22em',
          color: GOLD_LIGHT,
          padding: '5px 12px',
          borderRadius: 999,
          border: '1px solid rgba(184,150,46,0.5)',
          background: 'rgba(3,3,5,0.7)',
          backdropFilter: 'blur(8px)',
          whiteSpace: 'nowrap',
          opacity: isActive ? 1 : 0.8,
          transition: 'opacity 0.4s ease',
        }}>
          ◆&nbsp;&nbsp;{s.tag}
        </span>
        <span style={{
          fontFamily: 'monospace', fontSize: '0.62rem',
          color: 'rgba(245,232,199,0.35)',
          padding: '3px 8px',
          letterSpacing: '0.18em',
        }}>
          {s.num}
        </span>
      </div>

      {/* Image dots */}
      <div style={{
        position: 'absolute', bottom: 80, right: 18, display: 'flex', gap: 5,
        opacity: isActive ? 1 : 0, transition: 'opacity 0.4s ease',
      }}>
        {s.imgs.map((_, di) => (
          <div key={di} style={{
            height: 3, borderRadius: 2,
            width: imgIdx === di ? 20 : 6,
            background: imgIdx === di ? GOLD_LIGHT : 'rgba(245,232,199,0.3)',
            transition: 'all 0.4s ease',
          }} />
        ))}
      </div>

      {/* Bottom content */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 22px 24px' }}>

        {/* Vertical number — collapsed state */}
        <div style={{
          position: 'absolute', right: 14, bottom: 82,
          fontFamily: '"Cormorant Garamond",serif',
          fontSize: 'clamp(3rem,4vw,5rem)',
          color: 'rgba(184,150,46,0.14)',
          lineHeight: 1,
          opacity: isActive ? 0 : 1,
          transition: 'opacity 0.4s ease',
          userSelect: 'none',
          writingMode: 'vertical-rl',
        }}>{s.num}</div>

        {/* Description */}
        <div style={{
          maxHeight: isActive ? '80px' : '0',
          opacity: isActive ? 1 : 0,
          overflow: 'hidden',
          marginBottom: isActive ? 14 : 0,
          transition: `max-height 0.5s ${EASE}, opacity 0.35s ease, margin-bottom 0.4s ease`,
        }}>
          <p style={{
            fontSize: 'clamp(0.86rem,1vw,0.98rem)',
            color: 'rgba(245,232,199,0.7)',
            lineHeight: 1.65,
            fontWeight: 300,
            margin: 0,
          }}>
            {s.sub}
          </p>
        </div>

        {/* Title + CTA */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
          <h3 style={{
            fontFamily: '"Cormorant Garamond",serif',
            fontWeight: 500,
            color: CREAM,
            lineHeight: 1.05,
            letterSpacing: '-0.01em',
            margin: 0,
            fontSize: isActive ? 'clamp(1.6rem,2.6vw,2.6rem)' : 'clamp(0.95rem,1.2vw,1.45rem)',
            transition: `font-size 0.6s ${EASE}`,
            writingMode: isActive ? 'horizontal-tb' : 'vertical-rl',
            transform: isActive ? 'none' : 'rotate(180deg)',
          }}>
            {s.t}
          </h3>

          {/* Pill CTA — active only */}
          <a href="#contact"
            style={{
              flexShrink: 0,
              padding: '9px 18px',
              borderRadius: 999,
              background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`,
              color: '#0a0810',
              fontSize: '0.58rem',
              fontFamily: 'monospace',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              fontWeight: 700,
              boxShadow: '0 6px 20px rgba(184,150,46,0.35)',
              opacity: isActive ? 1 : 0,
              transform: isActive ? 'translateY(0)' : 'translateY(10px)',
              transition: `opacity 0.4s ease 0.15s, transform 0.4s ease 0.15s, box-shadow 0.3s ease`,
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 10px 28px rgba(184,150,46,0.5)')}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 6px 20px rgba(184,150,46,0.35)')}>
            Quote →
          </a>
        </div>

        {/* Gold sweep line */}
        <div style={{
          height: 1, marginTop: 12,
          background: `linear-gradient(to right, ${GOLD}, ${GOLD_LIGHT} 50%, rgba(184,150,46,0.1))`,
          width: isActive ? '100%' : '0%',
          transition: `width 0.65s ${EASE}`,
        }} />
      </div>
    </div>
  );
}

/* ─── Main section ──────────────────────────────────────── */
export const ServicesSection = () => {
  const [active, setActive] = useState(0);
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Lock body scroll when modal open
  useEffect(() => {
    if (openIdx !== null) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [openIdx]);

  // Close on ESC
  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpenIdx(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIdx]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useMotionValueEvent(smooth, 'change', v => {
    const idx = Math.min(5, Math.floor(v * 6));
    setActive(idx);
  });

  return (
    <section id="services" ref={sectionRef}
      className="w-full relative md:h-[700vh]">

      <div className="md:sticky md:top-0 md:h-screen w-full md:overflow-hidden relative">

        {/* Base */}
        <div className="absolute inset-0 pointer-events-none z-0"
          style={{ background: 'rgba(3,3,5,0.9)' }} />

        {/* Radial accents */}
        <div className="absolute pointer-events-none z-0"
          style={{
            top: '8%', right: '-10%', width: '45%', height: '45%',
            background: 'radial-gradient(circle, rgba(184,150,46,0.08) 0%, transparent 60%)',
            filter: 'blur(40px)',
          }} />

        <div className="relative z-10 w-full h-full flex flex-col justify-between">

          {/* Header */}
          <div className="section-container" style={{ paddingTop: '5rem', paddingBottom: '1.6rem' }}>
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
                ◆&nbsp;&nbsp;What&nbsp;We&nbsp;Offer
              </span>
            </motion.div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
              <div>
                <SplitText text="Wood Packaging" as="h2"
                  className="font-serif font-semibold"
                  style={{
                    fontSize: 'clamp(2rem,4.5vw,5.5rem)',
                    lineHeight: 0.9,
                    letterSpacing: '-0.02em',
                    color: CREAM,
                  }}
                  stagger={0.07} duration={0.9} />
                <SplitText text="Services" as="h2"
                  className="font-serif font-semibold italic"
                  style={{
                    fontSize: 'clamp(2rem,4.5vw,5.5rem)',
                    lineHeight: 0.9,
                    letterSpacing: '-0.02em',
                    color: GOLD_LIGHT,
                  }}
                  stagger={0.07} delay={0.18} duration={0.9} />
              </div>
              <motion.p
                initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                viewport={{ once: true, margin: '-80px' }}
                className="font-light pb-2 md:text-right"
                style={{
                  fontSize: '1rem',
                  color: 'rgba(245,232,199,0.55)',
                  maxWidth: 280,
                  lineHeight: 1.7,
                }}>
                Six specialised services — manufacturing to GCC-wide delivery.
              </motion.p>
            </div>
          </div>

          {/* Desktop accordion */}
          <motion.div
            className="hidden md:flex px-4"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: '-60px' }}
            style={{ width: '100%', gap: 6 }}>
            {SERVICES.map((s, i) => (
              <ServicePanel key={s.num} s={s} i={i}
                isActive={active === i}
                onEnter={() => setActive(i)} />
            ))}
          </motion.div>

          {/* Mobile vertical grid */}
          <div className="md:hidden grid grid-cols-1 gap-4 px-5">
            {SERVICES.map((s, i) => (
              <motion.div key={s.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, margin: '-40px' }}
                className="relative overflow-hidden cursor-pointer"
                style={{
                  height: 260,
                  borderRadius: 18,
                  border: '1px solid rgba(184,150,46,0.16)',
                  boxShadow: '0 12px 34px rgba(0,0,0,0.4)',
                }}
                onClick={() => setOpenIdx(i)}>

                <img src={s.imgs[0]} alt={s.t} loading="lazy" decoding="async"
                  className="absolute inset-0 w-full h-full object-cover" />

                <div className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to top, rgba(3,3,5,0.95) 0%, rgba(3,3,5,0.2) 60%, transparent 100%)',
                  }} />

                <div className="absolute left-0 top-0 bottom-0 w-[3px]"
                  style={{ background: `linear-gradient(to bottom, ${GOLD}, ${GOLD_LIGHT})` }} />

                <div className="absolute top-0 left-0 right-0 flex justify-between p-4">
                  <span className="font-mono uppercase tracking-[0.22em]"
                    style={{
                      fontSize: '0.54rem',
                      color: GOLD_LIGHT,
                      padding: '4px 10px',
                      borderRadius: 999,
                      border: '1px solid rgba(184,150,46,0.5)',
                      background: 'rgba(3,3,5,0.7)',
                      backdropFilter: 'blur(6px)',
                    }}>
                    ◆ {s.tag}
                  </span>
                  <span className="font-mono"
                    style={{ fontSize: '0.6rem', color: 'rgba(245,232,199,0.35)' }}>
                    {s.num}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between gap-3">
                  <h3 className="font-serif font-semibold"
                    style={{
                      fontSize: 'clamp(1.2rem,4vw,1.6rem)',
                      lineHeight: 1.1,
                      color: CREAM,
                    }}>
                    {s.t}
                  </h3>
                  <a href="#contact"
                    style={{
                      flexShrink: 0,
                      padding: '8px 14px',
                      borderRadius: 999,
                      background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`,
                      color: '#0a0810',
                      fontSize: '0.54rem',
                      fontFamily: 'monospace',
                      letterSpacing: '0.22em',
                      textTransform: 'uppercase',
                      fontWeight: 700,
                      whiteSpace: 'nowrap',
                      textDecoration: 'none',
                      boxShadow: '0 6px 18px rgba(184,150,46,0.3)',
                    }}>
                    Quote →
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="section-container flex items-center justify-between flex-wrap gap-4"
            style={{
              paddingTop: '1.6rem',
              paddingBottom: '1.6rem',
              borderTop: '1px solid rgba(184,150,46,0.1)',
            }}>
            <a href="#contact"
              className="inline-flex items-center gap-3 group"
              style={{
                padding: '10px 18px',
                borderRadius: 999,
                border: '1px solid rgba(184,150,46,0.3)',
                background: 'rgba(184,150,46,0.05)',
                color: GOLD_LIGHT,
                transition: `background 0.3s, transform 0.3s ${EASE}`,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(184,150,46,0.14)';
                e.currentTarget.style.transform = 'translateX(4px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(184,150,46,0.05)';
                e.currentTarget.style.transform = 'translateX(0)';
              }}>
              <span className="font-mono uppercase tracking-[0.32em]"
                style={{ fontSize: '0.6rem' }}>
                Discuss Your Project
              </span>
              <span>→</span>
            </a>

            <div className="hidden md:flex items-center gap-2">
              {SERVICES.map((_, i) => (
                <div key={i} onClick={() => setActive(i)}
                  style={{
                    height: 3, borderRadius: 2, cursor: 'pointer',
                    width: active === i ? 26 : 8,
                    background: active === i
                      ? `linear-gradient(90deg, ${GOLD}, ${GOLD_LIGHT})`
                      : 'rgba(245,232,199,0.18)',
                    boxShadow: active === i ? `0 0 8px ${GOLD}` : 'none',
                    transition: 'all 0.4s ease',
                  }} />
              ))}
            </div>

            <span className="font-mono uppercase"
              style={{
                fontSize: '0.55rem',
                color: 'rgba(245,232,199,0.4)',
                letterSpacing: '0.3em',
              }}>
              {String(active + 1).padStart(2, '0')} / 06 · Scroll to explore
            </span>
          </div>

        </div>
      </div>

      {/* ═══════ MOBILE SERVICE DETAIL MODAL ═══════ */}
      <AnimatePresence>
        {openIdx !== null && (
          <>
            {/* Backdrop */}
            <motion.div
              key="svc-backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpenIdx(null)}
              style={{
                position: 'fixed', inset: 0, zIndex: 90,
                background: 'rgba(4,3,8,0.88)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
              }} />

            {/* Centering wrapper — avoids transform conflicts with framer-motion */}
            <div style={{
              position: 'fixed', inset: 0, zIndex: 100,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '0.5rem', pointerEvents: 'none',
            }}>
              <motion.div
                key="svc-modal"
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22,1,0.36,1] }}
                role="dialog"
                aria-modal="true"
                className="pp-modal-scroll"
                style={{
                  position: 'relative',
                  pointerEvents: 'auto',
                  width: '100%',
                  maxWidth: 640,
                  maxHeight: 'calc(100vh - 1rem)',
                  overflowY: 'auto',
                  background: 'linear-gradient(160deg, rgba(20,16,10,1) 0%, rgba(12,9,6,1) 60%, rgba(6,5,4,1) 100%)',
                  border: `1px solid ${GOLD}`,
                  borderRadius: 3,
                  boxShadow:
                    '0 50px 140px -30px rgba(0,0,0,0.95),' +
                    '0 0 0 8px rgba(184,150,46,0.05),' +
                    'inset 0 1px 0 rgba(219,199,122,0.1)',
                }}>
              {/* Close */}
              <button onClick={() => setOpenIdx(null)}
                aria-label="Close"
                className="pp-modal-close"
                style={{
                  position: 'absolute', top: 14, right: 14, zIndex: 30,
                  width: 44, height: 44, borderRadius: '50%',
                  background: GOLD,
                  border: `2px solid ${GOLD_LIGHT}`,
                  color: '#0a0710',
                  fontSize: '1.6rem', fontWeight: 700, lineHeight: 1,
                  cursor: 'pointer',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.55), 0 0 0 3px rgba(184,150,46,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>×</button>

              {/* Hero image */}
              <div style={{ position: 'relative', width: '100%', height: 'clamp(180px, 32vh, 300px)', overflow: 'hidden' }}>
                <img src={SERVICES[openIdx].imgs[0]} alt={SERVICES[openIdx].t}
                  className="w-full h-full object-cover" />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(12,9,6,1) 0%, rgba(12,9,6,0.4) 50%, transparent 100%)',
                }} />
                <span style={{
                  position: 'absolute', top: 18, left: 18,
                  fontFamily: 'monospace', fontSize: '0.55rem',
                  textTransform: 'uppercase', letterSpacing: '0.22em',
                  color: GOLD_LIGHT,
                  padding: '5px 12px',
                  borderRadius: 999,
                  border: '1px solid rgba(184,150,46,0.5)',
                  background: 'rgba(3,3,5,0.7)',
                  backdropFilter: 'blur(8px)',
                }}>
                  ◆&nbsp;&nbsp;{SERVICES[openIdx].tag}
                </span>
              </div>

              {/* Body */}
              <div style={{ padding: 'clamp(1.5rem, 4vw, 2.25rem)' }}>
                <span className="font-mono"
                  style={{
                    fontSize: '0.58rem', letterSpacing: '0.32em',
                    color: 'rgba(245,232,199,0.45)', display: 'block', marginBottom: 8,
                  }}>
                  SERVICE {SERVICES[openIdx].num}
                </span>
                <h3 className="font-serif"
                  style={{
                    fontSize: 'clamp(1.6rem, 5vw, 2.4rem)',
                    lineHeight: 1.05, letterSpacing: '-0.01em',
                    color: CREAM, fontWeight: 500,
                    margin: '0 0 18px',
                  }}>
                  {SERVICES[openIdx].t}
                </h3>
                <div style={{ height: 1, width: 48, background: GOLD, opacity: 0.65, margin: '0 0 20px' }} />
                <p className="font-light"
                  style={{
                    fontSize: '1rem', lineHeight: 1.75,
                    color: 'rgba(245,232,199,0.82)',
                    margin: '0 0 28px',
                  }}>
                  {SERVICES[openIdx].sub}
                </p>

                <a href="#contact" onClick={() => setOpenIdx(null)}
                  className="inline-flex items-center gap-3 font-mono uppercase"
                  style={{
                    padding: '14px 24px',
                    borderRadius: 999,
                    background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`,
                    color: '#0a0810',
                    fontSize: '0.62rem',
                    letterSpacing: '0.3em',
                    fontWeight: 700,
                    textDecoration: 'none',
                    boxShadow: '0 10px 28px rgba(184,150,46,0.3)',
                  }}>
                  Request&nbsp;Quote&nbsp;→
                </a>
              </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

    </section>
  );
};

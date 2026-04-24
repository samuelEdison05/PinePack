import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SplitText } from '../SplitText';

/* ════════════════════════════════════════════════════════════════════
   FAQ · EDITORIAL Q&A VOLUME
   A magazine-style feature spread — pagination, chapter sidebar,
   massive pull-quote questions, keyboard nav, wood-grain backdrop.
═══════════════════════════════════════════════════════════════════════ */

const GOLD = '#B8962E';
const GOLD_LIGHT = '#DBC77A';
const CREAM = '#F5E8C7';
const EASE = [0.22, 1, 0.36, 1] as const;

const FAQS = [
  { q: 'What is the price of a wooden pallet in Dubai?',
    a: 'Wooden pallet prices in Dubai typically range from AED 25 to AED 150 per pallet, depending on size, timber grade, and whether ISPM-15 heat treatment is required. Contact us for a tailored quote.',
    topic: 'Pricing' },
  { q: 'Do I need ISPM-15 pallets for exporting from UAE?',
    a: 'Yes. Almost all countries including Saudi Arabia, Oman, the EU, USA, and China require ISPM-15 certified wood packaging. Non-compliant pallets result in customs delays, fumigation charges, or cargo rejection.',
    topic: 'Export' },
  { q: 'How fast can you deliver wooden pallets in Dubai?',
    a: 'Standard orders are delivered within 24-48 hours anywhere across the UAE and Oman. We are also open to all GCC countries. Custom orders typically take 3-7 working days depending on volume and specifications.',
    topic: 'Delivery' },
  { q: 'Can you manufacture custom pallet sizes?',
    a: 'Yes. We build custom wooden pallets to any dimensions, load capacity, and forklift entry configuration. Share your product specs and we will engineer the right solution.',
    topic: 'Manufacturing' },
  { q: 'What is the difference between Euro pallets and standard pallets?',
    a: 'Euro pallets are 1200x800mm — the European export standard. In the UAE, 1200x1000mm and 1100x1100mm are common. Euro pallets are preferred for shipments to Europe and the EU.',
    topic: 'Specifications' },
  { q: 'Do you supply pallets outside Dubai?',
    a: 'Yes. We deliver across all seven emirates and GCC export markets including Saudi Arabia, Oman, and Kuwait.',
    topic: 'Coverage' },
  { q: 'What is dunnage wood?',
    a: 'Dunnage is timber used to brace, support, and separate cargo during transport — preventing shifting, crushing, and moisture damage inside shipping containers.',
    topic: 'Product' },
  { q: 'Are your pallets reusable?',
    a: 'Yes. All our heavy-duty pallets are designed for multiple use cycles. We also offer pallet repair and refurbishment services to extend the life of your existing stock.',
    topic: 'Sustainability' },
];

export const FAQ = () => {
  const [active, setActive] = useState(0);
  const total = FAQS.length;
  const current = FAQS[active];

  const prev = useCallback(() => setActive(i => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setActive(i => (i + 1) % total), [total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prev, next]);

  return (
    <section id="faq" className="w-full relative overflow-hidden"
      style={{ padding: 'clamp(5rem,9vw,8rem) 0' }}>

      {/* Edge fades only — middle stays clear so wood-grain shows */}
      <div className="absolute pointer-events-none"
        style={{ top: 0, left: 0, right: 0, height: '18%',
          background: 'linear-gradient(180deg,rgba(4,3,8,0.85) 0%,rgba(4,3,8,0) 100%)' }} />
      <div className="absolute pointer-events-none"
        style={{ bottom: 0, left: 0, right: 0, height: '18%',
          background: 'linear-gradient(0deg,rgba(4,3,8,0.85) 0%,rgba(4,3,8,0) 100%)' }} />

      {/* Whisper gold atmosphere */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 50% 40% at 50% 50%,rgba(184,150,46,0.08),transparent 65%)',
        }} />

      <div className="relative z-10 section-container">

        {/* ══ HEADER — with dark halo for legibility over wood ══════════ */}
        <div className="text-center relative" style={{ marginBottom: 'clamp(3rem,6vw,5rem)' }}>
          <div aria-hidden style={{
            position: 'absolute',
            top: '-20%', left: '50%', transform: 'translateX(-50%)',
            width: '95%', maxWidth: 1100, height: '160%',
            background:
              'radial-gradient(ellipse 60% 55% at 50% 50%,rgba(4,3,8,0.88) 0%,rgba(4,3,8,0.55) 45%,transparent 80%)',
            filter: 'blur(8px)',
            pointerEvents: 'none', zIndex: 0,
          }} />

          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE }}
            viewport={{ once: true, margin: '-80px' }}
            style={{ position: 'relative', zIndex: 1 }}>

            <div className="inline-flex items-center mb-7"
              style={{
                padding: '7px 20px', borderRadius: 999,
                border: '1px solid rgba(184,150,46,0.5)',
                background: 'linear-gradient(135deg,rgba(184,150,46,0.22),rgba(184,150,46,0.06))',
                backdropFilter: 'blur(6px)',
                boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
              }}>
              <span className="font-mono uppercase tracking-[0.45em]"
                style={{
                  fontSize: '0.6rem', color: GOLD_LIGHT, fontWeight: 700,
                  textShadow: '0 1px 2px rgba(0,0,0,0.8)',
                }}>
                ◆&nbsp;&nbsp;Volume&nbsp;I&nbsp;·&nbsp;Common&nbsp;Questions
              </span>
            </div>

            <div className="flex flex-wrap justify-center" style={{ columnGap: '0.3em' }}>
              <SplitText text="Frequently" as="h2"
                className="font-serif font-semibold justify-center"
                style={{
                  fontSize: 'clamp(3rem,7vw,8rem)', lineHeight: 0.9,
                  letterSpacing: '-0.02em', color: CREAM,
                  textShadow: '0 2px 18px rgba(0,0,0,0.85), 0 1px 2px rgba(0,0,0,0.9)',
                }}
                duration={0.85} stagger={0.08} />
              <SplitText text="Asked" as="h2"
                className="font-serif font-semibold italic justify-center"
                style={{
                  fontSize: 'clamp(3rem,7vw,8rem)', lineHeight: 0.9,
                  letterSpacing: '-0.02em', color: GOLD_LIGHT,
                  textShadow: '0 2px 18px rgba(0,0,0,0.85), 0 1px 2px rgba(0,0,0,0.9)',
                }}
                duration={0.85} delay={0.18} stagger={0.08} />
            </div>
            <p className="font-light mt-6"
              style={{
                fontSize: '1.05rem', color: 'rgba(245,232,199,0.9)',
                textShadow: '0 1px 8px rgba(0,0,0,0.85)',
              }}>
              An editorial volume — eight answers, one page at a time.
            </p>
          </motion.div>
        </div>

        {/* ══ EDITORIAL SPREAD ══════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">

          {/* LEFT — Feature page (massive Q with answer) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            viewport={{ once: true, margin: '-80px' }}
            className="lg:col-span-8 relative"
            style={{
              padding: 'clamp(2rem,4vw,3.5rem) clamp(1.75rem,3vw,3rem)',
              borderRadius: 28,
              background:
                'linear-gradient(160deg,rgba(24,20,30,0.97) 0%,rgba(10,8,14,0.98) 55%,rgba(6,5,10,1) 100%)',
              border: '1px solid rgba(184,150,46,0.35)',
              boxShadow:
                '0 40px 100px -30px rgba(0,0,0,0.75),' +
                '0 20px 60px -20px rgba(184,150,46,0.15),' +
                'inset 0 1px 0 rgba(255,255,255,0.05)',
              minHeight: 540,
              overflow: 'hidden',
            }}>

            {/* Corner ornaments */}
            {(['tl','tr','bl','br'] as const).map(pos => (
              <Corner key={pos} pos={pos} />
            ))}

            {/* Top strip — volume, topic, page counter */}
            <div className="flex items-center justify-between relative" style={{ zIndex: 2 }}>
              <div className="flex items-center" style={{ gap: 14 }}>
                <span style={{
                  width: 7, height: 7, borderRadius: 999,
                  background: GOLD_LIGHT, boxShadow: `0 0 10px ${GOLD_LIGHT}`,
                }} />
                <span className="font-mono uppercase"
                  style={{ fontSize: '0.58rem', letterSpacing: '0.35em', color: GOLD_LIGHT, fontWeight: 700 }}>
                  Chapter&nbsp;·&nbsp;{current.topic}
                </span>
              </div>
              <span className="font-mono"
                style={{ fontSize: '0.58rem', letterSpacing: '0.3em',
                  color: 'rgba(245,232,199,0.5)', fontWeight: 600 }}>
                {String(active + 1).padStart(2, '0')}&nbsp;/&nbsp;{String(total).padStart(2, '0')}
              </span>
            </div>

            {/* Massive italic Q numeral */}
            <div className="relative" style={{ marginTop: 'clamp(1.5rem,3vw,2rem)', zIndex: 2 }}>
              <AnimatePresence mode="wait">
                <motion.div key={`num-${active}`}
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.96 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="font-serif italic"
                  style={{
                    fontSize: 'clamp(5rem,9vw,10rem)',
                    lineHeight: 0.8, letterSpacing: '-0.04em',
                    fontWeight: 400,
                    background: `linear-gradient(135deg,${GOLD_LIGHT} 0%,${GOLD} 45%,#8A6E1F 100%)`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    display: 'inline-block',
                  }}>
                  Q.{String(active + 1).padStart(2, '0')}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* The question — massive serif */}
            <AnimatePresence mode="wait">
              <motion.h3 key={`q-${active}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
                className="font-serif"
                style={{
                  fontSize: 'clamp(1.7rem,3vw,2.6rem)',
                  lineHeight: 1.15, letterSpacing: '-0.02em',
                  fontWeight: 400, color: CREAM,
                  margin: 'clamp(0.75rem,1.5vw,1.25rem) 0 0',
                  position: 'relative', zIndex: 2,
                }}>
                {current.q}
              </motion.h3>
            </AnimatePresence>

            {/* Gold divider with A label */}
            <div className="flex items-center"
              style={{ gap: 18, margin: 'clamp(1.5rem,2.5vw,2rem) 0 clamp(1rem,1.5vw,1.25rem)', zIndex: 2, position: 'relative' }}>
              <span className="font-serif italic"
                style={{
                  fontSize: 'clamp(1.5rem,2vw,1.9rem)',
                  color: GOLD_LIGHT, lineHeight: 1, fontWeight: 500,
                }}>
                A.
              </span>
              <span style={{
                flex: 1, height: 1,
                background: `linear-gradient(90deg,${GOLD} 0%,rgba(184,150,46,0.2) 60%,transparent 100%)`,
              }} />
            </div>

            {/* The answer */}
            <AnimatePresence mode="wait">
              <motion.p key={`a-${active}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.55, delay: 0.18, ease: EASE }}
                className="font-light"
                style={{
                  fontSize: 'clamp(1rem,1.18vw,1.12rem)',
                  lineHeight: 1.85, color: 'rgba(245,232,199,0.82)',
                  fontWeight: 300,
                  maxWidth: '62ch',
                  position: 'relative', zIndex: 2,
                }}>
                {current.a}
              </motion.p>
            </AnimatePresence>

            {/* Pagination row */}
            <div className="flex items-center justify-between flex-wrap"
              style={{ gap: 16, marginTop: 'clamp(2.5rem,4vw,3.5rem)', zIndex: 2, position: 'relative' }}>
              <div className="flex items-center" style={{ gap: 12 }}>
                <button onClick={prev} aria-label="Previous question"
                  className="flex items-center justify-center group"
                  style={{
                    width: 52, height: 52, borderRadius: 999,
                    background: 'linear-gradient(135deg,rgba(24,20,30,0.9),rgba(10,8,14,0.95))',
                    border: '1px solid rgba(184,150,46,0.35)',
                    color: GOLD_LIGHT, cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = `linear-gradient(135deg,${GOLD},${GOLD_LIGHT})`;
                    e.currentTarget.style.color = '#0a0810';
                    e.currentTarget.style.transform = 'translateX(-3px)';
                    e.currentTarget.style.boxShadow = `0 10px 24px -8px ${GOLD}`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'linear-gradient(135deg,rgba(24,20,30,0.9),rgba(10,8,14,0.95))';
                    e.currentTarget.style.color = GOLD_LIGHT;
                    e.currentTarget.style.transform = 'translateX(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}>
                  <span style={{ fontFamily: 'serif', fontSize: '1.4rem' }}>←</span>
                </button>
                <button onClick={next} aria-label="Next question"
                  className="flex items-center justify-center group"
                  style={{
                    width: 52, height: 52, borderRadius: 999,
                    background: `linear-gradient(135deg,${GOLD},${GOLD_LIGHT})`,
                    border: 'none',
                    color: '#0a0810', cursor: 'pointer',
                    boxShadow: `0 8px 22px -6px ${GOLD}`,
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateX(3px)';
                    e.currentTarget.style.boxShadow = `0 12px 28px -6px ${GOLD_LIGHT}`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateX(0)';
                    e.currentTarget.style.boxShadow = `0 8px 22px -6px ${GOLD}`;
                  }}>
                  <span style={{ fontFamily: 'serif', fontSize: '1.4rem' }}>→</span>
                </button>
              </div>

              <div className="flex items-center" style={{ gap: 14 }}>
                <span className="font-mono uppercase"
                  style={{ fontSize: '0.52rem', letterSpacing: '0.4em',
                    color: 'rgba(245,232,199,0.4)' }}>
                  Turn page · or use arrow keys
                </span>
              </div>

              {/* Tapered progress bar */}
              <div className="w-full mt-4" style={{ height: 2 }}>
                <div style={{
                  width: '100%', height: '100%',
                  background: 'rgba(184,150,46,0.1)', borderRadius: 999,
                  overflow: 'hidden', position: 'relative',
                }}>
                  <motion.div
                    animate={{ width: `${((active + 1) / total) * 100}%` }}
                    transition={{ duration: 0.6, ease: EASE }}
                    style={{
                      height: '100%',
                      background: `linear-gradient(90deg,${GOLD} 0%,${GOLD_LIGHT} 100%)`,
                      boxShadow: `0 0 12px ${GOLD_LIGHT}`,
                    }} />
                </div>
              </div>
            </div>

            {/* Huge transparent watermark Q in background */}
            <div aria-hidden className="font-serif italic absolute"
              style={{
                top: '50%', right: '-4%', transform: 'translateY(-50%)',
                fontSize: 'clamp(16rem,28vw,28rem)',
                lineHeight: 1, letterSpacing: '-0.05em',
                color: 'rgba(184,150,46,0.025)',
                fontWeight: 400, userSelect: 'none',
                pointerEvents: 'none', zIndex: 1,
              }}>
              ?
            </div>
          </motion.article>

          {/* RIGHT — Chapter sidebar */}
          <div className="lg:col-span-4 flex flex-col" style={{ gap: '1.5rem' }}>

            {/* Chapter index */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
              viewport={{ once: true, margin: '-80px' }}
              style={{
                padding: 'clamp(1.5rem,2.5vw,2rem) clamp(1.25rem,2vw,1.75rem)',
                borderRadius: 22,
                background:
                  'linear-gradient(160deg,rgba(20,16,24,0.95) 0%,rgba(8,6,12,0.98) 100%)',
                border: '1px solid rgba(184,150,46,0.3)',
                boxShadow: '0 30px 80px -25px rgba(0,0,0,0.65)',
              }}>
              <div className="flex items-center"
                style={{ gap: 10, marginBottom: '1.5rem' }}>
                <span style={{
                  width: 5, height: 5, borderRadius: 999,
                  background: GOLD, boxShadow: `0 0 8px ${GOLD}`,
                }} />
                <span className="font-mono uppercase"
                  style={{ fontSize: '0.56rem', letterSpacing: '0.35em',
                    color: GOLD_LIGHT, fontWeight: 700 }}>
                  Index
                </span>
                <span style={{
                  flex: 1, height: 1,
                  background: 'linear-gradient(90deg,rgba(184,150,46,0.3),transparent)',
                }} />
              </div>

              <ul style={{ display: 'flex', flexDirection: 'column', gap: 2, margin: 0, padding: 0, listStyle: 'none' }}>
                {FAQS.map((faq, i) => {
                  const isActive = i === active;
                  return (
                    <li key={i}>
                      <button onClick={() => setActive(i)}
                        className="w-full text-left flex items-center relative"
                        style={{
                          gap: 14,
                          padding: '10px 12px',
                          borderRadius: 10,
                          background: isActive
                            ? 'linear-gradient(90deg,rgba(184,150,46,0.16) 0%,rgba(184,150,46,0.04) 100%)'
                            : 'transparent',
                          border: 'none', cursor: 'pointer',
                          transition: 'background 0.3s ease',
                        }}
                        onMouseEnter={e => {
                          if (!isActive) e.currentTarget.style.background = 'rgba(184,150,46,0.05)';
                        }}
                        onMouseLeave={e => {
                          if (!isActive) e.currentTarget.style.background = 'transparent';
                        }}>
                        {/* Active marker */}
                        <span style={{
                          width: 2, height: isActive ? 22 : 0,
                          background: `linear-gradient(180deg,${GOLD},${GOLD_LIGHT})`,
                          borderRadius: 2,
                          transition: 'height 0.35s cubic-bezier(0.22,1,0.36,1)',
                          flexShrink: 0,
                        }} />
                        <span className="font-mono" style={{
                          fontSize: '0.62rem', letterSpacing: '0.2em',
                          color: isActive ? GOLD_LIGHT : 'rgba(184,150,46,0.45)',
                          fontWeight: 700, flexShrink: 0, width: 24,
                        }}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-serif flex-1" style={{
                          fontSize: '0.82rem',
                          color: isActive ? CREAM : 'rgba(245,232,199,0.55)',
                          lineHeight: 1.35,
                          fontWeight: isActive ? 500 : 300,
                          transition: 'color 0.3s, font-weight 0.3s',
                        }}>
                          {faq.topic}
                        </span>
                        {isActive && (
                          <motion.span
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3 }}
                            style={{
                              width: 16, height: 16, borderRadius: 999,
                              background: `linear-gradient(135deg,${GOLD},${GOLD_LIGHT})`,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              color: '#0a0810', fontSize: '0.65rem',
                              flexShrink: 0,
                            }}>
                            ✓
                          </motion.span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>

            {/* CTA — concierge card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
              viewport={{ once: true, margin: '-80px' }}
              style={{
                padding: 'clamp(1.75rem,2.5vw,2rem)',
                borderRadius: 22,
                background:
                  'linear-gradient(155deg,rgba(184,150,46,0.2) 0%,rgba(20,16,24,0.92) 40%,rgba(6,5,10,0.98) 100%)',
                border: '1px solid rgba(184,150,46,0.45)',
                boxShadow:
                  '0 30px 80px -25px rgba(0,0,0,0.65),' +
                  '0 0 40px -10px rgba(184,150,46,0.15)',
                position: 'relative', overflow: 'hidden',
              }}>

              {/* Subtle decorative gold glow */}
              <div aria-hidden style={{
                position: 'absolute', top: -50, right: -50,
                width: 200, height: 200,
                background: `radial-gradient(circle,${GOLD} 0%,transparent 65%)`,
                opacity: 0.15, filter: 'blur(30px)',
                pointerEvents: 'none',
              }} />

              <div className="flex items-center relative"
                style={{ gap: 10, marginBottom: '1rem', zIndex: 1 }}>
                <span style={{
                  width: 6, height: 6, borderRadius: 999,
                  background: GOLD_LIGHT, boxShadow: `0 0 10px ${GOLD_LIGHT}`,
                }} />
                <span className="font-mono uppercase"
                  style={{ fontSize: '0.56rem', letterSpacing: '0.35em',
                    color: GOLD_LIGHT, fontWeight: 700 }}>
                  Didn't find it?
                </span>
              </div>

              <h3 className="font-serif" style={{
                fontSize: 'clamp(1.3rem,1.8vw,1.65rem)',
                lineHeight: 1.2, letterSpacing: '-0.015em',
                fontWeight: 400, color: CREAM, margin: 0,
                position: 'relative', zIndex: 1,
              }}>
                Ask a{' '}
                <span className="italic" style={{
                  background: `linear-gradient(120deg,${GOLD_LIGHT} 0%,${GOLD} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  pallet expert
                </span>
                .
              </h3>

              <p className="font-light" style={{
                fontSize: '0.88rem', color: 'rgba(245,232,199,0.65)',
                lineHeight: 1.6, margin: '0.75rem 0 0',
                position: 'relative', zIndex: 1,
              }}>
                Tailored quote in under 24 hours. No obligation.
              </p>

              <div className="flex flex-col" style={{ gap: 10, marginTop: '1.5rem', position: 'relative', zIndex: 1 }}>
                <a href="#contact"
                  className="inline-flex items-center justify-between group"
                  style={{
                    padding: '12px 18px', borderRadius: 999,
                    background: `linear-gradient(135deg,${GOLD} 0%,${GOLD_LIGHT} 100%)`,
                    color: '#0a0810', fontWeight: 700,
                    boxShadow: `0 10px 26px -8px ${GOLD}`,
                    transition: 'all 0.3s ease',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = `0 14px 32px -8px ${GOLD_LIGHT}`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = `0 10px 26px -8px ${GOLD}`;
                  }}>
                  <span className="font-mono uppercase" style={{
                    fontSize: '0.62rem', letterSpacing: '0.3em', fontWeight: 700,
                  }}>
                    Get a Quote
                  </span>
                  <span>→</span>
                </a>

                <a href="tel:+97145580614"
                  className="inline-flex items-center justify-between"
                  style={{
                    padding: '12px 18px', borderRadius: 999,
                    border: '1px solid rgba(184,150,46,0.35)',
                    background: 'rgba(184,150,46,0.06)',
                    color: GOLD_LIGHT,
                    transition: 'all 0.3s ease',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(184,150,46,0.15)';
                    e.currentTarget.style.borderColor = GOLD_LIGHT;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(184,150,46,0.06)';
                    e.currentTarget.style.borderColor = 'rgba(184,150,46,0.35)';
                  }}>
                  <span className="font-mono uppercase" style={{
                    fontSize: '0.6rem', letterSpacing: '0.3em', fontWeight: 600,
                  }}>
                    Call Dubai
                  </span>
                  <span style={{ fontSize: '0.8rem' }}>+971 4 558 0614</span>
                </a>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Corner ornament ───────────────────────────────────────── */

const Corner: React.FC<{ pos: 'tl' | 'tr' | 'bl' | 'br' }> = ({ pos }) => {
  const map = {
    tl: { top: 16, left: 16,  borderTopWidth: 1, borderLeftWidth: 1 },
    tr: { top: 16, right: 16, borderTopWidth: 1, borderRightWidth: 1 },
    bl: { bottom: 16, left: 16,  borderBottomWidth: 1, borderLeftWidth: 1 },
    br: { bottom: 16, right: 16, borderBottomWidth: 1, borderRightWidth: 1 },
  }[pos];
  return (
    <div aria-hidden style={{
      position: 'absolute', ...map,
      width: 22, height: 22,
      borderStyle: 'solid',
      borderTopColor: pos.includes('t') ? GOLD_LIGHT : 'transparent',
      borderBottomColor: pos.includes('b') ? GOLD_LIGHT : 'transparent',
      borderLeftColor: pos.includes('l') ? GOLD_LIGHT : 'transparent',
      borderRightColor: pos.includes('r') ? GOLD_LIGHT : 'transparent',
      opacity: 0.55, pointerEvents: 'none', zIndex: 3,
    }} />
  );
};

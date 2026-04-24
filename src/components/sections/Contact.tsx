import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SplitText } from '../SplitText';

/* ════════════════════════════════════════════════════════════════════
   CONTACT · MINIMAL ELEGANCE
   Two quiet columns. A line. A form. Confident typography.
═══════════════════════════════════════════════════════════════════════ */

const GOLD = '#B8962E';
const GOLD_LIGHT = '#DBC77A';
const CREAM = '#F5E8C7';
const EASE = 'cubic-bezier(0.22,1,0.36,1)';

const SERVICES = [
  'Wooden Pallets', 'ISPM-15 Export', 'Wooden Crates',
  'Cable Drums', 'Sawn Timber', 'Dunnage / Custom',
];

const EMPTY = { name: '', company: '', phone: '', email: '', message: '' };

/* ── Quiet underline field ────────────────────────────────── */
function Line({
  label, type = 'text', name, value, onChange, placeholder,
}: {
  label: string; type?: string; name: string; value: string;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}) {
  const [active, setActive] = useState(false);
  const filled = !!value;

  const base: React.CSSProperties = {
    width: '100%',
    background: 'transparent',
    outline: 'none',
    resize: 'none',
    fontSize: '1rem',
    color: CREAM,
    fontWeight: 300,
    padding: '8px 0 10px',
    border: 'none',
    fontFamily: 'inherit',
  };

  return (
    <div style={{ position: 'relative', paddingTop: 16 }}>
      <span className="font-mono uppercase"
        style={{
          position: 'absolute',
          top: active || filled ? 0 : 20,
          left: 0,
          fontSize: active || filled ? '0.54rem' : '0.78rem',
          color: active ? GOLD_LIGHT : 'rgba(245,232,199,0.82)',
          letterSpacing: active || filled ? '0.32em' : '0.04em',
          fontWeight: active || filled ? 700 : 400,
          fontFamily: active || filled ? 'monospace' : 'inherit',
          textTransform: active || filled ? 'uppercase' : 'none',
          pointerEvents: 'none',
          transition: `all 0.3s ${EASE}`,
        }}>
        {label}
      </span>
      {type === 'textarea' ? (
        <textarea rows={3} name={name} value={value} onChange={onChange}
          placeholder={active ? placeholder : ''}
          style={base}
          onFocus={() => setActive(true)} onBlur={() => setActive(false)} />
      ) : (
        <input type={type} name={name} value={value} onChange={onChange}
          placeholder={active ? placeholder : ''}
          style={base}
          onFocus={() => setActive(true)} onBlur={() => setActive(false)} />
      )}
      <div style={{
        height: 1.5, width: '100%',
        background: active
          ? `linear-gradient(90deg,${GOLD_LIGHT},${GOLD})`
          : filled ? 'rgba(184,150,46,0.55)' : 'rgba(245,232,199,0.42)',
        transition: `background 0.3s ${EASE}, height 0.3s ${EASE}`,
      }} />
    </div>
  );
}

export const Contact = () => {
  const [picked, setPicked] = useState<string | null>(null);
  const [fields, setFields] = useState(EMPTY);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const btnRef = useRef<HTMLButtonElement>(null);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields(f => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    const FORMSPREE_ID = 'YOUR_FORM_ID';
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...fields, service: picked ?? 'Not specified' }),
      });
      if (res.ok) { setStatus('success'); setFields(EMPTY); setPicked(null); }
      else setStatus('error');
    } catch { setStatus('error'); }
  };

  const onMove = (e: React.MouseEvent) => {
    if (status === 'loading') return;
    const el = btnRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width/2)*0.15}px,${(e.clientY - r.top - r.height/2)*0.15}px)`;
  };
  const onLeave = () => { if (btnRef.current) btnRef.current.style.transform = 'translate(0,0)'; };

  return (
    <section id="contact" className="w-full relative overflow-hidden"
      style={{ padding: 'clamp(5rem,9vw,8rem) 0' }}>

      {/* Wood tint — reduced opacity for readability */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(180deg,rgba(4,3,8,0.55) 0%,rgba(4,3,8,0.4) 50%,rgba(4,3,8,0.92) 100%)' }} />
      <div className="absolute pointer-events-none"
        style={{ top: 0, left: 0, right: 0, height: '20%',
          background: 'linear-gradient(180deg,rgba(4,3,8,0.95) 0%,rgba(4,3,8,0) 100%)' }} />
      {/* Seamless bottom — match footer #06050C, large fade zone removes hard edge */}
      <div className="absolute pointer-events-none"
        style={{ bottom: 0, left: 0, right: 0, height: '50%',
          background: 'linear-gradient(0deg,#06050C 0%,rgba(6,5,12,0.95) 30%,rgba(6,5,12,0.4) 70%,rgba(6,5,12,0) 100%)' }} />

      <div className="relative z-10 section-container">

        {/* ── Tiny eyebrow ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: '-80px' }}
          className="flex items-center"
          style={{ gap: 14, marginBottom: 'clamp(1.5rem,2.5vw,2rem)' }}>
          <span style={{
            width: 6, height: 6, borderRadius: 999,
            background: GOLD, boxShadow: `0 0 8px ${GOLD}`,
          }} />
          <span className="font-mono uppercase"
            style={{ fontSize: '0.58rem', color: GOLD_LIGHT,
              letterSpacing: '0.42em', fontWeight: 700,
              textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}>
            Get in Touch
          </span>
          <span style={{ flex: 1, height: 1,
            background: 'linear-gradient(90deg,rgba(184,150,46,0.3),transparent)' }} />
        </motion.div>

        {/* ══ TWO-COLUMN SPREAD ══════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-2"
          style={{ gap: 'clamp(3rem,6vw,5rem)' }}>

          {/* ── LEFT: headline + direct lines (readable glass panel) ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: '-80px' }}
            style={{
              position: 'relative',
              padding: 'clamp(1.75rem,3vw,2.75rem)',
              borderRadius: 6,
              background: 'linear-gradient(135deg, rgba(8,6,14,0.78) 0%, rgba(4,3,8,0.82) 100%)',
              backdropFilter: 'blur(18px) saturate(1.4)',
              WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
              border: '1px solid rgba(184,150,46,0.22)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(219,199,122,0.08)',
            }}>

            <div style={{ position: 'relative' }}>
              <div aria-hidden style={{
                position: 'absolute',
                top: '-15%', left: '-8%',
                width: '115%', height: '140%',
                background:
                  'radial-gradient(ellipse 60% 60% at 40% 50%,rgba(4,3,8,0.7) 0%,transparent 75%)',
                filter: 'blur(8px)',
                pointerEvents: 'none', zIndex: 0,
              }} />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <SplitText text="Let's" as="h2"
                  className="font-serif font-light"
                  style={{
                    fontSize: 'clamp(3.5rem,8vw,7.5rem)',
                    lineHeight: 0.9,
                    letterSpacing: '-0.02em',
                    color: CREAM,
                    textShadow: '0 2px 18px rgba(0,0,0,0.85)',
                  }}
                  duration={0.9} stagger={0.08} />
                <SplitText text="Build." as="h2"
                  className="font-serif font-light italic"
                  style={{
                    fontSize: 'clamp(3.5rem,8vw,7.5rem)',
                    lineHeight: 0.9,
                    letterSpacing: '-0.02em',
                    color: GOLD_LIGHT,
                    textShadow: '0 2px 18px rgba(0,0,0,0.85)',
                  }}
                  duration={0.9} delay={0.15} stagger={0.08} />
              </div>
            </div>

            <p className="font-light"
              style={{
                fontSize: '1.08rem',
                color: 'rgba(245,232,199,0.82)',
                lineHeight: 1.8,
                maxWidth: 460,
                marginTop: 'clamp(1.5rem,2.5vw,2rem)',
                textShadow: '0 1px 8px rgba(0,0,0,0.85)',
              }}>
              Pallets, crates, timber and ISPM-15 export packaging —
              built in Dubai, delivered across the GCC.
              Reply within 24 hours.
            </p>

            {/* Direct lines — quiet rows */}
            <div className="flex flex-col"
              style={{ marginTop: 'clamp(2.5rem,4vw,3.5rem)', gap: 0 }}>
              {[
                { label: 'Phone',   value: '+971 4 558 0614',       href: 'tel:+97145580614' },
                { label: 'Email',   value: 'sales@pine-pack.com',   href: 'mailto:sales@pine-pack.com' },
                { label: 'Office',  value: 'Dubai Industrial City, UAE', href: null },
                { label: 'Hours',   value: 'Mon–Sat · 8AM – 5PM GST',    href: null },
              ].map((row, i) => {
                const content = (
                  <div className="flex items-baseline"
                    style={{
                      gap: 18,
                      padding: '18px 0',
                      borderTop: i === 0 ? '1px solid rgba(184,150,46,0.18)' : 'none',
                      borderBottom: '1px solid rgba(184,150,46,0.18)',
                      position: 'relative',
                    }}>
                    <span className="font-mono uppercase"
                      style={{
                        fontSize: '0.56rem',
                        color: GOLD,
                        letterSpacing: '0.38em',
                        fontWeight: 700,
                        width: 70,
                        flexShrink: 0,
                      }}>
                      {row.label}
                    </span>
                    <span className="font-light flex-1"
                      style={{
                        fontSize: '1rem',
                        color: CREAM,
                        fontWeight: 400,
                        textShadow: '0 1px 6px rgba(0,0,0,0.7)',
                      }}>
                      {row.value}
                    </span>
                    {row.href && (
                      <span className="font-serif italic"
                        style={{
                          fontSize: '1rem',
                          color: GOLD_LIGHT,
                          opacity: 0.6,
                          transition: `all 0.3s ${EASE}`,
                        }}>
                        →
                      </span>
                    )}
                  </div>
                );
                return row.href ? (
                  <a key={row.label} href={row.href}
                    className="group block"
                    style={{
                      textDecoration: 'none',
                      transition: `padding 0.3s ${EASE}`,
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.paddingLeft = '12px';
                      const arrow = e.currentTarget.querySelector('span:last-child') as HTMLElement;
                      if (arrow) { arrow.style.opacity = '1'; arrow.style.transform = 'translateX(4px)'; }
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.paddingLeft = '0';
                      const arrow = e.currentTarget.querySelector('span:last-child') as HTMLElement;
                      if (arrow) { arrow.style.opacity = '0.6'; arrow.style.transform = 'translateX(0)'; }
                    }}>
                    {content}
                  </a>
                ) : (
                  <div key={row.label}>{content}</div>
                );
              })}
            </div>
          </motion.div>

          {/* ── RIGHT: clean form (wrapped in readable glass panel) ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: '-80px' }}
            style={{
              position: 'relative',
              padding: 'clamp(1.75rem,3vw,2.75rem)',
              borderRadius: 6,
              background: 'linear-gradient(135deg, rgba(8,6,14,0.78) 0%, rgba(4,3,8,0.82) 100%)',
              backdropFilter: 'blur(18px) saturate(1.4)',
              WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
              border: '1px solid rgba(184,150,46,0.22)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(219,199,122,0.08)',
            }}>

            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  style={{ padding: 'clamp(3rem,5vw,5rem) 0' }}>

                  <div style={{
                    width: 60, height: 60, borderRadius: '50%',
                    border: `1px solid ${GOLD}`,
                    background: 'rgba(184,150,46,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: GOLD_LIGHT,
                    marginBottom: 24,
                  }}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </div>

                  <h3 className="font-serif"
                    style={{
                      fontSize: 'clamp(1.8rem,3vw,2.4rem)',
                      lineHeight: 1.15,
                      color: CREAM,
                      fontWeight: 400,
                      letterSpacing: '-0.01em',
                      margin: 0,
                    }}>
                    Received. <em style={{ color: GOLD_LIGHT }}>Thank you.</em>
                  </h3>
                  <p className="font-light" style={{
                    fontSize: '1rem',
                    color: 'rgba(245,232,199,0.65)',
                    lineHeight: 1.75,
                    maxWidth: 400,
                    marginTop: '1rem',
                  }}>
                    We'll reply within 24 hours — Mon–Sat, Dubai time.
                  </p>
                  <button onClick={() => setStatus('idle')}
                    className="font-mono uppercase"
                    style={{
                      fontSize: '0.58rem',
                      color: GOLD_LIGHT,
                      letterSpacing: '0.38em',
                      fontWeight: 700,
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      marginTop: '2rem',
                      padding: 0,
                    }}>
                    Send another →
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit}>
                  {/* Name + Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2"
                    style={{ gap: 'clamp(1.25rem,2vw,1.75rem)', marginBottom: 'clamp(1.25rem,2vw,1.75rem)' }}>
                    <Line label="Name" name="name" value={fields.name}
                      onChange={onChange} placeholder="Your name" />
                    <Line label="Company" name="company" value={fields.company}
                      onChange={onChange} placeholder="Company" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2"
                    style={{ gap: 'clamp(1.25rem,2vw,1.75rem)', marginBottom: 'clamp(2rem,3.5vw,2.5rem)' }}>
                    <Line label="Phone" type="tel" name="phone" value={fields.phone}
                      onChange={onChange} placeholder="+971" />
                    <Line label="Email" type="email" name="email" value={fields.email}
                      onChange={onChange} placeholder="you@company.com" />
                  </div>

                  {/* Service — quiet row ─── */}
                  <div style={{ marginBottom: 'clamp(2rem,3.5vw,2.5rem)' }}>
                    <div className="font-mono uppercase"
                      style={{
                        fontSize: '0.54rem',
                        color: GOLD,
                        letterSpacing: '0.38em',
                        fontWeight: 700,
                        marginBottom: 14,
                      }}>
                      Service
                    </div>
                    <div className="flex flex-wrap" style={{ gap: 8 }}>
                      {SERVICES.map(s => {
                        const on = picked === s;
                        return (
                          <button key={s} type="button"
                            onClick={() => setPicked(on ? null : s)}
                            style={{
                              padding: '8px 16px',
                              borderRadius: 999,
                              fontSize: '0.78rem',
                              fontWeight: 300,
                              cursor: 'pointer',
                              background: on ? CREAM : 'transparent',
                              color: on ? '#0a0810' : CREAM,
                              border: on ? 'none' : '1px solid rgba(245,232,199,0.25)',
                              letterSpacing: '0.01em',
                              transition: `all 0.3s ${EASE}`,
                            }}
                            onMouseEnter={e => {
                              if (!on) e.currentTarget.style.borderColor = 'rgba(245,232,199,0.55)';
                            }}
                            onMouseLeave={e => {
                              if (!on) e.currentTarget.style.borderColor = 'rgba(245,232,199,0.25)';
                            }}>
                            {s}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message */}
                  <div style={{ marginBottom: 'clamp(2rem,3.5vw,2.5rem)' }}>
                    <Line label="Message" type="textarea" name="message"
                      value={fields.message} onChange={onChange}
                      placeholder="A brief about your requirements…" />
                  </div>

                  {/* Submit */}
                  <div className="flex items-center flex-wrap" style={{ gap: 20 }}>
                    <button
                      ref={btnRef} type="submit"
                      disabled={status === 'loading'}
                      onMouseMove={onMove} onMouseLeave={onLeave}
                      className="inline-flex items-center group"
                      style={{
                        gap: 14,
                        padding: '16px 34px',
                        borderRadius: 0,
                        fontSize: '0.66rem',
                        fontWeight: 700,
                        fontFamily: 'monospace',
                        letterSpacing: '0.42em',
                        textTransform: 'uppercase',
                        background: 'transparent',
                        color: CREAM,
                        cursor: status === 'loading' ? 'wait' : 'pointer',
                        border: `1px solid ${CREAM}`,
                        transition: `transform 0.3s ${EASE}, background 0.3s ${EASE}, color 0.3s ${EASE}, border-color 0.3s ${EASE}`,
                      }}
                      onMouseEnter={e => {
                        if (status === 'loading') return;
                        e.currentTarget.style.background = CREAM;
                        e.currentTarget.style.color = '#0a0810';
                        e.currentTarget.style.borderColor = CREAM;
                      }}
                      onMouseOut={e => {
                        if (status === 'loading') return;
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = CREAM;
                        onLeave();
                      }}>
                      {status === 'loading' ? (
                        <>
                          <span style={{
                            width: 12, height: 12,
                            border: '1.5px solid currentColor',
                            borderTopColor: 'transparent',
                            borderRadius: '50%',
                            animation: 'spin 0.7s linear infinite',
                          }} />
                          Sending
                        </>
                      ) : (
                        <>
                          Send Enquiry
                          <span className="transition-transform duration-300 group-hover:translate-x-1"
                            style={{ fontSize: '0.95rem', fontFamily: 'serif' }}>→</span>
                        </>
                      )}
                    </button>

                    <span className="font-mono uppercase"
                      style={{
                        fontSize: '0.52rem',
                        color: 'rgba(245,232,199,0.5)',
                        letterSpacing: '0.32em',
                      }}>
                      Reply within 24 hours
                    </span>
                  </div>

                  {status === 'error' && (
                    <p className="font-mono uppercase"
                      style={{
                        fontSize: '0.58rem',
                        color: '#E66',
                        letterSpacing: '0.28em',
                        marginTop: 20, fontWeight: 600,
                      }}>
                      Something went wrong — please email sales@pine-pack.com
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { motion } from 'framer-motion';

/* Premium ticker — industry badges + key stats, seamless loop */
const ITEMS = [
  { type: 'stat',     label: '500+ Active Clients' },
  { type: 'industry', label: 'Oil & Gas' },
  { type: 'industry', label: 'Logistics & Freight' },
  { type: 'stat',     label: '15,000+ Pallets / Month' },
  { type: 'industry', label: 'Manufacturing' },
  { type: 'industry', label: 'Construction' },
  { type: 'stat',     label: 'ISPM-15 Certified' },
  { type: 'industry', label: 'Electrical & Cable' },
  { type: 'industry', label: 'Machinery Export' },
  { type: 'stat',     label: '180+ Export Countries' },
  { type: 'industry', label: 'FMCG & Retail' },
  { type: 'industry', label: 'Furniture' },
  { type: 'stat',     label: '24-48h UAE Delivery' },
  { type: 'industry', label: 'Pharmaceuticals' },
  { type: 'industry', label: 'Food & Beverage' },
];

const ALL = [...ITEMS, ...ITEMS];

const GOLD = '#B8962E';
const GOLD_LIGHT = '#DBC77A';
const CREAM = '#F5E8C7';

export const ClientBar = () => (
  <div className="w-full relative overflow-hidden pp-client-bar"
    style={{
      borderTop:    '1px solid rgba(184,150,46,0.10)',
      borderBottom: '1px solid rgba(184,150,46,0.10)',
      background:
        'linear-gradient(180deg, rgba(10,8,14,0.85) 0%, rgba(4,3,6,0.92) 100%)',
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
    }}>

    {/* soft gold glow — top */}
    <div className="absolute inset-x-0 top-0 h-px pointer-events-none"
      style={{ background: 'linear-gradient(90deg, transparent, rgba(184,150,46,0.35), transparent)' }} />

    {/* Section label — glass chip (hidden on mobile to prevent ticker overlap) */}
    <motion.div
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }} viewport={{ once: true }}
      className="pp-trusted-label absolute left-0 top-0 bottom-0 z-20 items-center px-5 md:px-8"
      style={{
        background: 'linear-gradient(to right, rgba(4,3,6,1) 55%, transparent)',
        minWidth: 180,
        display: 'flex',
      }}>
      <div className="flex items-center gap-3">
        <span className="w-1.5 h-1.5 rounded-full animate-pulse"
          style={{ background: GOLD, boxShadow: '0 0 10px ' + GOLD }} />
        <p className="font-mono uppercase tracking-[0.42em] whitespace-nowrap"
          style={{ fontSize: '0.55rem', color: 'rgba(219,199,122,0.7)' }}>
          Trusted&nbsp;Across
        </p>
      </div>
    </motion.div>

    {/* Fade right edge */}
    <div className="absolute right-0 top-0 bottom-0 z-20 w-28 pointer-events-none"
      style={{ background: 'linear-gradient(to left, rgba(4,3,6,1), transparent)' }} />

    {/* Scrolling ticker */}
    <div className="flex w-max py-6"
      style={{ animation: 'clientTicker 55s linear infinite' }}>
      {ALL.map((item, i) => (
        <div key={i} className="flex items-center flex-shrink-0">
          {item.type === 'stat' ? (
            <div className="mx-4 flex items-center gap-3"
              style={{
                padding: '8px 18px',
                borderRadius: 999,
                border: '1px solid rgba(184,150,46,0.38)',
                background:
                  'linear-gradient(135deg, rgba(184,150,46,0.12) 0%, rgba(184,150,46,0.04) 100%)',
                boxShadow:
                  '0 0 20px rgba(184,150,46,0.10), inset 0 1px 0 rgba(219,199,122,0.15)',
                backdropFilter: 'blur(6px)',
              }}>
              <span style={{
                width: 6, height: 6, borderRadius: '50%',
                background: 'linear-gradient(135deg, ' + GOLD + ', ' + GOLD_LIGHT + ')',
                boxShadow: '0 0 8px ' + GOLD,
              }} />
              <span className="font-mono uppercase tracking-[0.2em] whitespace-nowrap"
                style={{
                  fontSize: '0.82rem',
                  color: CREAM,
                  fontWeight: 500,
                  textShadow: '0 1px 8px rgba(184,150,46,0.25)',
                }}>
                {item.label}
              </span>
            </div>
          ) : (
            <span className="mx-6 font-light whitespace-nowrap uppercase tracking-[0.2em]"
              style={{
                fontSize: '0.95rem',
                color: 'rgba(245,232,199,0.45)',
                fontFamily: 'inherit',
              }}>
              {item.label}
            </span>
          )}
          <span style={{
            fontSize: '0.35rem',
            color: 'rgba(184,150,46,0.28)',
            flexShrink: 0,
            margin: '0 2px',
          }}>&#9670;</span>
        </div>
      ))}
    </div>

    {/* soft gold glow — bottom */}
    <div className="absolute inset-x-0 bottom-0 h-px pointer-events-none"
      style={{ background: 'linear-gradient(90deg, transparent, rgba(184,150,46,0.25), transparent)' }} />
  </div>
);

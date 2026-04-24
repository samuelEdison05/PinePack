import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ════════════════════════════════════════════════════════════════════
   PRODUCT SHOWCASE · MINIMAL 2×3 GRID + DETAIL POPUP
   Clean tiles · click any to open a rich in-page modal with full details
═══════════════════════════════════════════════════════════════════════ */

const EASE = [0.22, 1, 0.36, 1] as const;
const GOLD = '#B8962E';
const GOLD_LIGHT = '#DBC77A';
const CREAM = '#F5E8C7';

type Product = {
  ref: string;
  title: string;
  category: string;
  desc: string;            // short (for tile)
  longDesc: string;        // full paragraph(s) for modal
  specs: string[];         // short list for tile
  fullSpecs: { label: string; value: string }[];  // full spec table for modal
  features: string[];      // bullet points for modal
  origin: string;
};

const PRODUCTS: Product[] = [
  {
    ref: 'ST-01',
    title: 'Standard & Euro Pallets',
    category: 'Flagship',
    desc: 'Two-way and four-way forklift entry. Custom dimensions to your load spec.',
    longDesc:
      'Our flagship pallet line — the workhorse of global logistics. Built from precision-milled pine and engineered for repeat cycles across warehouse, transport and export operations. Two-way and four-way forklift entry as standard, with reinforced stringers and nailed or block construction to suit your load profile.',
    specs: ['1200 × 800 mm', 'Up to 1,500 kg'],
    fullSpecs: [
      { label: 'Standard size', value: '1200 × 800 × 145 mm (Euro)' },
      { label: 'Alternate size', value: '1200 × 1000 × 150 mm' },
      { label: 'Entry', value: 'Two-way / four-way' },
      { label: 'Load rating', value: 'Up to 1,500 kg dynamic' },
      { label: 'Construction', value: 'Stringer or block, nailed' },
      { label: 'Treatment', value: 'Kiln-dried, heat-treatable on request' },
    ],
    features: [
      'Custom dimensions engineered to your load',
      'Heat-treated and IPPC-stamped on request',
      'Reinforced stringers available',
      'Bulk pricing for recurring orders',
    ],
    origin: 'Milled & assembled at Dubai Industrial City',
  },
  {
    ref: 'HT-02',
    title: 'ISPM-15 Export Pallets',
    category: 'Export Certified',
    desc: 'Heat-treated to a 56°C core. IPPC-stamped for 180+ countries.',
    longDesc:
      'Phytosanitary-compliant pallets cleared for export into the European Union, United States, China and 180+ member countries. Every unit is heat-treated to a 56°C core for 30 sustained minutes under UAE accreditation AE-001, then IPPC-stamped and documented. Ready for customs, ready for the container.',
    specs: ['56°C · 30 min', '180+ countries'],
    fullSpecs: [
      { label: 'Treatment', value: 'Heat-treated — 56°C core, 30 minutes' },
      { label: 'Certification', value: 'ISPM-15 / IPPC compliant' },
      { label: 'Accreditation', value: 'UAE registration AE-001' },
      { label: 'Stamp', value: 'IPPC heat-treat mark applied' },
      { label: 'Destinations', value: 'EU, USA, China, Australia, 180+' },
      { label: 'Documentation', value: 'Phytosanitary certificate provided' },
    ],
    features: [
      'Full phytosanitary documentation included',
      'Cleared for all major export markets',
      'Certificate traceable by batch',
      'Express turnaround available',
    ],
    origin: 'Kiln-treated under UAE accreditation AE-001',
  },
  {
    ref: 'CR-03',
    title: 'Wooden Crates & Boxes',
    category: 'Heavy Cargo',
    desc: 'Closed, open and slatted crates engineered for oversized cargo.',
    longDesc:
      'Heavy-duty crates engineered for oversized, fragile or high-value cargo — machinery, electronics, specialist equipment. Closed, open and slatted constructions available, with custom internal bracing, shock-mounts and desiccant provision on request. Rated up to 2,000 kg per unit.',
    specs: ['Up to 2,000 kg', 'Custom sizes'],
    fullSpecs: [
      { label: 'Load rating', value: 'Up to 2,000 kg per crate' },
      { label: 'Construction', value: 'Closed / open / slatted' },
      { label: 'Sizing', value: 'Fully custom to cargo' },
      { label: 'Bracing', value: 'Internal bracing & shock-mounts' },
      { label: 'Treatment', value: 'Heat-treatable, export-ready' },
      { label: 'Options', value: 'Desiccant pockets, VCI lining' },
    ],
    features: [
      'Built to your cargo dimensions',
      'Internal bracing engineered per shipment',
      'Available with desiccant & VCI lining',
      'Export certification available',
    ],
    origin: 'Hand-braced to specification',
  },
  {
    ref: 'CD-04',
    title: 'Cable Drums & Reels',
    category: 'Industrial',
    desc: 'Plywood and solid-timber drums built to your flange-and-barrel spec.',
    longDesc:
      'Industrial cable drums turned to precise flange-and-barrel specifications, trusted by electrical contractors, telecom installers and oilfield operators. Plywood and solid-timber constructions available, with heavy-duty axle bores and reinforced flange joinery to handle extended-cycle re-use.',
    specs: ['Custom flange', 'Heavy-duty'],
    fullSpecs: [
      { label: 'Construction', value: 'Plywood or solid timber' },
      { label: 'Flange sizing', value: 'Custom diameter & thickness' },
      { label: 'Barrel sizing', value: 'Custom to cable profile' },
      { label: 'Axle bore', value: 'Heavy-duty, reinforced' },
      { label: 'Re-use rating', value: 'Extended-cycle construction' },
      { label: 'Industry', value: 'Electrical / telecom / oil & gas' },
    ],
    features: [
      'Flange and barrel milled to order',
      'Heavy-duty axle bore for repeated use',
      'Plywood or solid construction',
      'Proven in oilfield and telecom applications',
    ],
    origin: 'Precision-turned on lathe',
  },
  {
    ref: 'PL-05',
    title: 'Sawn Timber & Planks',
    category: 'Raw Material',
    desc: 'Softwood and hardwood, kiln-dried and planed to your exact specification.',
    longDesc:
      'Sawn timber and planks sourced from sustainable forestry, kiln-dried and planed to your specification. Softwood grades for construction and general joinery; hardwood for furniture, flooring and premium carpentry. Cut to length, trimmed to profile, delivered ready to install.',
    specs: ['Kiln dried', 'Custom cuts'],
    fullSpecs: [
      { label: 'Species', value: 'Softwood & hardwood' },
      { label: 'Treatment', value: 'Kiln-dried, planed' },
      { label: 'Profiles', value: 'Cut-to-size, tongue-and-groove, S4S' },
      { label: 'Grades', value: 'Construction, joinery, premium' },
      { label: 'Sourcing', value: 'Sustainable forestry certified' },
      { label: 'Moisture', value: '10–14% stabilised' },
    ],
    features: [
      'Kiln-dried and moisture-stabilised',
      'Cut and planed to your exact profile',
      'Softwood and hardwood grades available',
      'Sustainable forestry sourcing',
    ],
    origin: 'Sourced from sustainable forestry',
  },
  {
    ref: 'DN-06',
    title: 'Industrial Packing Wood',
    category: 'Dunnage',
    desc: 'Dunnage, bracing and packing materials engineered for container loads.',
    longDesc:
      'Dunnage, bracing and industrial packing wood cut to container specification — the invisible backbone of safe freight. Keeps cargo immobilised across road, sea and air transit, protects contact surfaces, and absorbs impact. Cut to any profile, delivered on schedule.',
    specs: ['Container-ready', 'Custom profiles'],
    fullSpecs: [
      { label: 'Application', value: 'Container & vehicle bracing' },
      { label: 'Profiles', value: 'Custom cross-sections' },
      { label: 'Lengths', value: 'Standard or cut-to-length' },
      { label: 'Grade', value: 'Industrial structural' },
      { label: 'Delivery', value: 'UAE-wide, 24–48h' },
      { label: 'Bulk pricing', value: 'Available on request' },
    ],
    features: [
      'Cut to any cross-section',
      'Used by freight forwarders across UAE',
      'Bulk delivery available',
      'Standard or custom lengths',
    ],
    origin: 'Cut to container specification',
  },
];

/* ════════════════════════════════════════════════════════════════════
   MAIN
═══════════════════════════════════════════════════════════════════════ */

export function ProductShowcase() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIndex(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Lock scroll when modal open
  useEffect(() => {
    if (openIndex !== null) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [openIndex]);

  const openProduct = openIndex !== null ? PRODUCTS[openIndex] : null;

  return (
    <section id="products" className="w-full relative"
      style={{ paddingTop: '7rem', paddingBottom: '7rem', overflow: 'hidden' }}>

      {/* Uniform dark wash */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'rgba(4,3,8,0.92)' }} />

      <div className="relative z-10 section-container">

        {/* ════ HEADER ═══════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 'clamp(4rem,6vw,5.5rem)' }}>

          <span className="font-mono uppercase block"
            style={{
              fontSize: '0.6rem', letterSpacing: '0.42em', color: GOLD_LIGHT,
              marginBottom: '1.5rem', fontWeight: 500,
            }}>
            · The Collection ·
          </span>

          <h2 className="font-serif"
            style={{
              fontSize: 'clamp(2.4rem,4.8vw,5rem)',
              lineHeight: 1, letterSpacing: '-0.02em',
              fontWeight: 400, margin: 0, color: CREAM,
            }}>
            Six products,{' '}
            <span className="italic" style={{ color: GOLD_LIGHT }}>
              built to export.
            </span>
          </h2>

          <div style={{
            width: 48, height: 1, margin: '2rem auto 1.75rem',
            background: GOLD, opacity: 0.6,
          }} />

          <p className="font-light"
            style={{
              fontSize: '0.98rem', color: 'rgba(245,232,199,0.7)',
              lineHeight: 1.7, maxWidth: '500px', margin: '0 auto',
            }}>
            ISPM-15 certified. Custom dimensions. UAE-wide delivery in 24 to 48 hours.
          </p>

          <p className="font-mono uppercase"
            style={{
              fontSize: '0.52rem', letterSpacing: '0.34em',
              color: 'rgba(245,232,199,0.4)',
              marginTop: '1.5rem',
            }}>
            Click any product for full details
          </p>
        </motion.div>

        {/* ════ 2 × 3 GRID ═══════════════════════════════════════════ */}
        <div className="pp-products-grid">
          {PRODUCTS.map((p, i) => (
            <ProductTile
              key={p.ref}
              product={p}
              index={i}
              onOpen={() => setOpenIndex(i)}
            />
          ))}
        </div>

        {/* ════ CTA ══════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE }}
          viewport={{ once: true }}
          className="text-center"
          style={{ marginTop: 'clamp(4rem,5vw,5rem)' }}>

          <a href="#contact"
            className="inline-flex items-center"
            style={{
              gap: 14, padding: '14px 36px', borderRadius: 2,
              background: 'transparent',
              color: GOLD_LIGHT,
              border: `1px solid ${GOLD}`,
              textDecoration: 'none',
              transition: 'all 0.45s cubic-bezier(0.22,1,0.36,1)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = GOLD;
              e.currentTarget.style.color = '#0a0710';
              e.currentTarget.style.borderColor = GOLD_LIGHT;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = GOLD_LIGHT;
              e.currentTarget.style.borderColor = GOLD;
            }}>
            <span className="font-mono uppercase"
              style={{ fontSize: '0.64rem', letterSpacing: '0.34em', fontWeight: 600 }}>
              Request a Quote
            </span>
            <span style={{ fontSize: '0.85rem' }}>→</span>
          </a>
        </motion.div>

      </div>

      {/* ════ PRODUCT DETAIL MODAL ════════════════════════════════════ */}
      <AnimatePresence>
        {openProduct && (
          <ProductModal
            product={openProduct}
            onClose={() => setOpenIndex(null)}
          />
        )}
      </AnimatePresence>

      {/* Grid + modal styles */}
      <style>{`
        .pp-products-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.75rem;
        }
        @media (min-width: 640px) {
          .pp-products-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 2rem;
          }
        }
        @media (min-width: 1024px) {
          .pp-products-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 2.25rem;
          }
        }
        .pp-modal-scroll::-webkit-scrollbar { width: 6px; }
        .pp-modal-scroll::-webkit-scrollbar-track { background: transparent; }
        .pp-modal-scroll::-webkit-scrollbar-thumb {
          background: rgba(184,150,46,0.3); border-radius: 3px;
        }
      `}</style>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════
   PRODUCT TILE — minimal, clickable
═══════════════════════════════════════════════════════════════════════ */

const ProductTile: React.FC<{
  product: Product;
  index: number;
  onOpen: () => void;
}> = ({ product: p, index, onOpen }) => (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.65, delay: index * 0.07, ease: EASE }}
    viewport={{ once: true, margin: '-60px' }}
    onClick={onOpen}
    style={{
      position: 'relative',
      padding: 'clamp(2rem,3vw,2.75rem) clamp(1.75rem,2.5vw,2.25rem)',
      background: 'rgba(14,11,18,0.5)',
      border: '1px solid rgba(184,150,46,0.18)',
      borderRadius: 2,
      transition: 'border-color 0.5s ease, background 0.5s ease, transform 0.5s ease',
      minHeight: 280,
      display: 'flex', flexDirection: 'column',
      cursor: 'pointer',
    }}
    whileHover={{ y: -4 }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = 'rgba(184,150,46,0.45)';
      e.currentTarget.style.background = 'rgba(18,14,22,0.6)';
      const arrow = e.currentTarget.querySelector('.pp-tile-arrow') as HTMLElement | null;
      if (arrow) { arrow.style.opacity = '1'; arrow.style.transform = 'translateX(0)'; }
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = 'rgba(184,150,46,0.18)';
      e.currentTarget.style.background = 'rgba(14,11,18,0.5)';
      const arrow = e.currentTarget.querySelector('.pp-tile-arrow') as HTMLElement | null;
      if (arrow) { arrow.style.opacity = '0'; arrow.style.transform = 'translateX(-4px)'; }
    }}>

    {/* Ref code */}
    <div className="flex items-center justify-between"
      style={{ marginBottom: '1.5rem' }}>
      <span className="font-mono uppercase"
        style={{
          fontSize: '0.52rem', letterSpacing: '0.36em', color: GOLD,
        }}>
        {p.ref}
      </span>
      {/* Hover arrow indicator */}
      <span className="pp-tile-arrow font-mono"
        style={{
          fontSize: '0.72rem',
          color: GOLD_LIGHT,
          opacity: 0,
          transform: 'translateX(-4px)',
          transition: 'opacity 0.4s ease, transform 0.4s ease',
        }}>
        view →
      </span>
    </div>

    {/* Title */}
    <h3 className="font-serif"
      style={{
        fontSize: 'clamp(1.35rem,1.7vw,1.6rem)',
        lineHeight: 1.2, letterSpacing: '-0.015em',
        fontWeight: 400, margin: 0, color: CREAM,
      }}>
      {p.title}
    </h3>

    {/* Thin gold rule */}
    <div style={{
      width: 32, height: 1, background: GOLD,
      opacity: 0.5, margin: '1.25rem 0',
    }} />

    {/* Description */}
    <p className="font-light"
      style={{
        fontSize: '0.92rem', color: 'rgba(245,232,199,0.68)',
        lineHeight: 1.7, margin: 0, fontWeight: 300,
      }}>
      {p.desc}
    </p>

    <div style={{ flex: 1, minHeight: '1.5rem' }} />

    {/* Specs */}
    <div className="flex items-center"
      style={{ gap: 16, flexWrap: 'wrap' }}>
      {p.specs.map((s, i) => (
        <React.Fragment key={s}>
          {i > 0 && (
            <span style={{
              width: 3, height: 3, borderRadius: 999,
              background: GOLD, opacity: 0.5,
            }} />
          )}
          <span className="font-mono uppercase"
            style={{
              fontSize: '0.58rem', letterSpacing: '0.22em',
              color: 'rgba(245,232,199,0.72)',
            }}>
            {s}
          </span>
        </React.Fragment>
      ))}
    </div>
  </motion.article>
);

/* ════════════════════════════════════════════════════════════════════
   PRODUCT MODAL — elegant popup with full details
═══════════════════════════════════════════════════════════════════════ */

const ProductModal: React.FC<{
  product: Product;
  onClose: () => void;
}> = ({ product: p, onClose }) => (
  <>
    {/* Backdrop */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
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
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: 0.45, ease: EASE }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pp-modal-title"
      style={{
        position: 'relative',
        pointerEvents: 'auto',
        width: '100%',
        maxWidth: 760,
        maxHeight: 'calc(100vh - 1rem)',
        overflowY: 'auto',
        background: 'linear-gradient(160deg, rgba(20,16,10,1) 0%, rgba(12,9,6,1) 60%, rgba(6,5,4,1) 100%)',
        border: `1px solid ${GOLD}`,
        borderRadius: 3,
        boxShadow:
          '0 50px 140px -30px rgba(0,0,0,0.95),' +
          '0 0 0 8px rgba(184,150,46,0.05),' +
          'inset 0 1px 0 rgba(219,199,122,0.1)',
      }}
      className="pp-modal-scroll">

      {/* Close button — top right (solid, always visible on mobile) */}
      <button onClick={onClose}
        aria-label="Close"
        className="pp-modal-close"
        style={{
          position: 'absolute', top: 14, right: 14, zIndex: 30,
          width: 48, height: 48, borderRadius: '50%',
          background: GOLD,
          border: `2px solid ${GOLD_LIGHT}`,
          color: '#0a0710',
          fontSize: '1.6rem',
          fontWeight: 700,
          lineHeight: 1,
          cursor: 'pointer',
          fontFamily: 'system-ui, sans-serif',
          boxShadow: '0 6px 20px rgba(0,0,0,0.55), 0 0 0 3px rgba(184,150,46,0.25)',
          transition: 'all 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = GOLD_LIGHT;
          e.currentTarget.style.transform = 'scale(1.08)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = GOLD;
          e.currentTarget.style.transform = 'scale(1)';
        }}>
        ×
      </button>

      <div style={{ padding: 'clamp(2rem,4vw,3.5rem) clamp(1.75rem,4vw,3rem)' }}>

        {/* Ref + category */}
        <div className="flex items-center justify-between"
          style={{ marginBottom: '1.5rem', gap: '1rem', flexWrap: 'wrap' }}>
          <span className="font-mono uppercase"
            style={{
              fontSize: '0.54rem', letterSpacing: '0.4em', color: GOLD,
            }}>
            {p.ref}
          </span>
          <span className="font-mono uppercase inline-flex items-center"
            style={{
              gap: 8, padding: '5px 12px',
              border: `1px solid ${GOLD}`,
              borderRadius: 2,
              fontSize: '0.52rem',
              letterSpacing: '0.34em',
              color: GOLD_LIGHT,
            }}>
            <span style={{
              width: 3, height: 3, background: GOLD_LIGHT,
            }} />
            {p.category}
          </span>
        </div>

        {/* Title */}
        <h3 id="pp-modal-title" className="font-serif"
          style={{
            fontSize: 'clamp(2rem,3.5vw,2.8rem)',
            lineHeight: 1.1, letterSpacing: '-0.02em',
            fontWeight: 400, margin: 0, color: CREAM,
          }}>
          {p.title}
        </h3>

        {/* Hairline */}
        <div style={{
          width: 40, height: 1, background: GOLD,
          opacity: 0.5, margin: '1.5rem 0',
        }} />

        {/* Long description */}
        <p className="font-serif"
          style={{
            fontSize: '1rem',
            color: 'rgba(245,232,199,0.8)',
            lineHeight: 1.8,
            margin: 0,
            fontWeight: 300,
          }}>
          {p.longDesc}
        </p>

        {/* ── FEATURES ── */}
        <div style={{ marginTop: 'clamp(2rem,3vw,2.5rem)' }}>
          <span className="font-mono uppercase block"
            style={{
              fontSize: '0.56rem', letterSpacing: '0.4em', color: GOLD_LIGHT,
              marginBottom: '1rem', fontWeight: 600,
            }}>
            Highlights
          </span>
          <ul style={{
            listStyle: 'none', padding: 0, margin: 0,
            display: 'flex', flexDirection: 'column', gap: '0.75rem',
          }}>
            {p.features.map(f => (
              <li key={f} className="flex items-start"
                style={{ gap: 12 }}>
                <span style={{
                  width: 4, height: 4, borderRadius: 999,
                  background: GOLD, marginTop: 9, flexShrink: 0,
                }} />
                <span className="font-light"
                  style={{
                    fontSize: '0.92rem',
                    color: 'rgba(245,232,199,0.8)',
                    lineHeight: 1.6,
                  }}>
                  {f}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── SPEC TABLE ── */}
        <div style={{ marginTop: 'clamp(2rem,3vw,2.5rem)' }}>
          <span className="font-mono uppercase block"
            style={{
              fontSize: '0.56rem', letterSpacing: '0.4em', color: GOLD_LIGHT,
              marginBottom: '1rem', fontWeight: 600,
            }}>
            Specification
          </span>
          <dl style={{
            margin: 0, padding: 0,
            display: 'grid', gridTemplateColumns: '1fr',
            gap: 0,
          }}>
            {p.fullSpecs.map((s, i) => (
              <div key={s.label}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1.4fr',
                  gap: '1rem',
                  padding: '0.75rem 0',
                  borderBottom:
                    i < p.fullSpecs.length - 1
                      ? '1px solid rgba(184,150,46,0.12)'
                      : 'none',
                }}>
                <dt className="font-mono uppercase"
                  style={{
                    fontSize: '0.56rem', letterSpacing: '0.28em',
                    color: 'rgba(245,232,199,0.5)',
                    alignSelf: 'center',
                  }}>
                  {s.label}
                </dt>
                <dd className="font-light"
                  style={{
                    margin: 0, fontSize: '0.88rem',
                    color: CREAM, lineHeight: 1.5, fontWeight: 300,
                  }}>
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ── ORIGIN + CTA ── */}
        <div style={{
          marginTop: 'clamp(2rem,3vw,2.5rem)',
          paddingTop: '1.5rem',
          borderTop: '1px solid rgba(184,150,46,0.12)',
          display: 'flex', flexDirection: 'column',
          gap: '1.25rem', alignItems: 'center', textAlign: 'center',
        }}>
          <p className="font-serif italic"
            style={{
              fontSize: '0.78rem',
              color: 'rgba(219,199,122,0.65)',
              margin: 0,
              letterSpacing: '0.02em',
            }}>
            {p.origin}
          </p>

          <a href="#contact"
            onClick={onClose}
            className="inline-flex items-center"
            style={{
              gap: 14, padding: '14px 36px', borderRadius: 2,
              background: `linear-gradient(135deg, ${GOLD}, ${GOLD_LIGHT})`,
              color: '#0a0710',
              border: 'none',
              textDecoration: 'none',
              boxShadow: `0 12px 40px -10px ${GOLD}`,
              transition: 'all 0.4s cubic-bezier(0.22,1,0.36,1)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = `0 18px 50px -10px ${GOLD_LIGHT}`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = `0 12px 40px -10px ${GOLD}`;
            }}>
            <span className="font-mono uppercase"
              style={{ fontSize: '0.64rem', letterSpacing: '0.34em', fontWeight: 700 }}>
              Request a Quote
            </span>
            <span style={{ fontSize: '0.85rem' }}>→</span>
          </a>
        </div>
      </div>
    </motion.div>
    </div>
  </>
);

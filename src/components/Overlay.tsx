import React, { useState, useRef, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from 'framer-motion';
import heroBg from '../Assets/hero_bg.mp4';
import palletImg from '../Assets/frames/ezgif-frame-150.jpg';
import { QualitySection } from './sections/QualitySection';
import { ServicesSection } from './sections/ServicesSection';
import { Industries } from './sections/Industries';
import { FAQ } from './sections/FAQ';
import { Contact } from './sections/Contact';
import { ProductShowcase } from './sections/ProductShowcase';
import { ClientBar } from './sections/ClientBar';
import { SplitText } from './SplitText';
import { PageLoader } from './PageLoader';
import { LogoMark } from './LogoMark';

/* ─────────────────────────────────────────────────────────────
   FadeIn — useInView + CSS transition (works in every setup)
───────────────────────────────────────────────────────────── */
function FadeIn({
  children,
  delay = 0,
  y = 40,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : `translateY(${y}px)`,
        transition: `opacity 0.85s cubic-bezier(0.22,1,0.36,1) ${delay}s,
                     transform 0.85s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/* Scroll-progress bar */
function ProgressBar({ scrollYProgress }: { scrollYProgress: any }) {
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#B8962E] origin-left z-[200]"
      style={{ scaleX }}
    />
  );
}

/* ── Nav with mobile drawer ── */
const NAV_LINKS = ['About','Products','Services','Industries','FAQ','Contact'];

function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-[2px] left-0 w-full z-[200] px-4 md:px-6 py-4 md:py-5 flex justify-between items-center bg-black/30 backdrop-blur-md border-b border-white/5">
        {/* Logo */}
        <a href="#home" style={{ textDecoration: 'none' }}>
          <LogoMark size={34} mode="hover" showText={false} />
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8 text-sm tracking-[0.25em] font-light uppercase opacity-60">
          {NAV_LINKS.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              className="hover:opacity-100 hover:text-[#B8962E] transition-all duration-200">
              {l}
            </a>
          ))}
        </div>

        {/* Desktop CTA — pill */}
        <a href="tel:+97145580614"
          className="hidden md:inline-flex items-center gap-2 text-sm font-mono"
          style={{
            padding:'8px 18px',
            borderRadius:999,
            border:'1px solid rgba(184,150,46,0.4)',
            color:'#DBC77A',
            background:'rgba(184,150,46,0.06)',
            backdropFilter:'blur(6px)',
            letterSpacing:'0.08em',
            transition:'background 0.25s, color 0.25s, transform 0.25s cubic-bezier(0.22,1,0.36,1)',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.background='linear-gradient(135deg,#B8962E 0%,#DBC77A 100%)';
            (e.currentTarget as HTMLElement).style.color='#0a0810';
            (e.currentTarget as HTMLElement).style.transform='translateY(-1px)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.background='rgba(184,150,46,0.06)';
            (e.currentTarget as HTMLElement).style.color='#DBC77A';
            (e.currentTarget as HTMLElement).style.transform='translateY(0)';
          }}>
          <span style={{ fontSize:'0.55rem' }}>◆</span>
          +971 4 558 0614
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(v => !v)}
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[6px]"
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          aria-label="Toggle menu">
          <span style={{
            display: 'block', width: 24, height: 1.5, borderRadius: 2,
            background: open ? '#B8962E' : '#fff',
            transform: open ? 'rotate(45deg) translate(5px,5px)' : 'none',
            transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1), background 0.25s',
          }} />
          <span style={{
            display: 'block', width: 24, height: 1.5, borderRadius: 2,
            background: open ? '#B8962E' : '#fff',
            opacity: open ? 0 : 1,
            transition: 'opacity 0.2s',
          }} />
          <span style={{
            display: 'block', width: 24, height: 1.5, borderRadius: 2,
            background: open ? '#B8962E' : '#fff',
            transform: open ? 'rotate(-45deg) translate(5px,-5px)' : 'none',
            transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1), background 0.25s',
          }} />
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
              style={{
                position: 'fixed', inset: 0, zIndex: 198,
                background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
              }} />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'fixed', top: 0, right: 0, bottom: 0,
                width: 'min(320px, 85vw)', zIndex: 199,
                background: '#04030A',
                borderLeft: '1px solid rgba(184,150,46,0.18)',
                display: 'flex', flexDirection: 'column',
                padding: '80px 40px 40px',
              }}>

              {/* Gold top accent */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                background: 'linear-gradient(to right,transparent,#B8962E,#DBC77A,#B8962E,transparent)' }} />

              {/* Links */}
              <nav className="flex flex-col gap-1 flex-1">
                {NAV_LINKS.map((l, i) => (
                  <motion.a
                    key={l}
                    href={`#${l.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.05 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex items-center justify-between py-4 border-b"
                    style={{ borderColor: 'rgba(255,255,255,0.06)', textDecoration: 'none' }}>
                    <span className="font-serif font-light text-white/70 group-hover:text-white transition-colors"
                      style={{ fontSize: '1.5rem' }}>{l}</span>
                    <span style={{ fontSize: '0.5rem', color: 'rgba(184,150,46,0.4)' }}>0{i+1}</span>
                  </motion.a>
                ))}
              </nav>

              {/* Contact block */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                className="mt-8 space-y-3">
                <p className="font-mono uppercase tracking-[0.4em]"
                  style={{ fontSize: '0.5rem', color: 'rgba(184,150,46,0.5)' }}>Get in Touch</p>
                <a href="tel:+97145580614"
                  className="block font-light transition-colors hover:text-[#B8962E]"
                  style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.8)' }}>
                  +971 4 558 0614
                </a>
                <a href="mailto:sales@pine-pack.com"
                  className="block font-light transition-colors hover:text-[#B8962E]"
                  style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)' }}>
                  sales@pine-pack.com
                </a>
                <a href="#contact" onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-3 font-mono uppercase tracking-[0.35em] mt-3"
                  style={{
                    fontSize: '0.6rem',
                    padding: '13px 22px',
                    borderRadius: 999,
                    background: 'linear-gradient(135deg,#B8962E 0%,#DBC77A 100%)',
                    color: '#0a0810',
                    textDecoration: 'none',
                    fontWeight: 700,
                    boxShadow: '0 10px 28px rgba(184,150,46,0.3)',
                  }}>
                  Free Quote →
                </a>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* Timeline Rail — reactive via useMotionValueEvent */
const RAIL_LABELS = ['HOME','ABOUT','PRODUCTS','QUALITY','SERVICES'];
function TimelineRail({ scrollYProgress }: { scrollYProgress: any }) {
  const [active, setActive] = useState(0);
  const mapped = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36, 0.54, 0.72, 1],
    [0,  1,    2,    3,    4,    4]
  );
  useMotionValueEvent(mapped, 'change', v => setActive(Math.round(v)));

  return (
    <div className="fixed left-5 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-5 pointer-events-none">
      {RAIL_LABELS.map((label, i) => (
        <div
          key={i}
          className="flex items-center gap-2"
          style={{ opacity: active === i ? 1 : 0.18, transition: 'opacity 0.4s ease' }}
        >
          <div style={{
            width:           active === i ? 28 : 10,
            height:          2,
            backgroundColor: active === i ? '#B8962E' : 'rgba(255,255,255,0.35)',
            transition:      'all 0.4s ease',
          }} />
          <span style={{
            fontSize:   9,
            fontFamily: 'monospace',
            letterSpacing: '0.12em',
            color:      active === i ? '#B8962E' : 'white',
            fontWeight: active === i ? 700 : 300,
            opacity:    active === i ? 1 : 0,
            transition: 'all 0.4s ease',
          }}>
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

/* Footer */
const NAV_FOOTER: string[] = [];

function Footer() {
  const GLASS: React.CSSProperties = {
    background:'linear-gradient(145deg, rgba(14,11,18,0.68) 0%, rgba(6,5,9,0.82) 100%)',
    border:'1px solid rgba(184,150,46,0.14)',
    borderRadius:24,
    backdropFilter:'blur(8px)',
    WebkitBackdropFilter:'blur(8px)',
    boxShadow:'0 14px 42px rgba(0,0,0,0.45), inset 0 1px 0 rgba(219,199,122,0.06)',
  };
  return (
    <footer className="w-full overflow-hidden relative" style={{ background:'#06050C' }}>

      {/* Radial gold glow */}
      <div className="absolute pointer-events-none"
        style={{
          top:'6%', right:'-10%', width:'50%', height:'40%',
          background:'radial-gradient(circle, rgba(184,150,46,0.09) 0%, transparent 60%)',
          filter:'blur(40px)',
        }} />

      {/* Gold top line */}
      <div className="w-full relative" style={{ height:'2px', background:'linear-gradient(to right,transparent,#B8962E 30%,#DBC77A 50%,#B8962E 70%,transparent)' }} />

      <div className="section-container relative" style={{ paddingTop: '4rem', paddingBottom: '3rem' }}>

        {/* ── Info row — single compact line ── */}
        <div className="flex flex-wrap items-center justify-between gap-6 pb-10"
          style={{
            ...GLASS,
            padding: 'clamp(1rem, 2vw, 1.4rem) clamp(1.25rem, 3vw, 2rem)',
            background: 'linear-gradient(135deg, rgba(184,150,46,0.08) 0%, rgba(14,11,18,0.75) 40%, rgba(6,5,9,0.9) 100%)',
            border: '1px solid rgba(184,150,46,0.22)',
          }}>

          {/* Brand */}
          <div className="flex items-center gap-3">
            <LogoMark size={40} mode="pulse" showText={true} />
          </div>

          {/* Divider */}
          <span className="hidden md:inline-block" style={{ width: 1, height: 28, background: 'rgba(184,150,46,0.2)' }} />

          {/* Contact inline */}
          <div className="flex items-center gap-4 flex-wrap">
            <a href="tel:+97145580614"
              className="font-serif"
              style={{ fontSize: '1rem', color: '#F5E8C7', fontWeight: 400 }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.color='#DBC77A'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.color='#F5E8C7'}>
              +971 4 558 0614
            </a>
            <span style={{ color: 'rgba(184,150,46,0.3)' }}>·</span>
            <a href="mailto:sales@pine-pack.com"
              className="font-light"
              style={{ fontSize: '0.92rem', color: 'rgba(245,232,199,0.78)' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.color='#DBC77A'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.color='rgba(245,232,199,0.78)'}>
              sales@pine-pack.com
            </a>
          </div>

          {/* Divider */}
          <span className="hidden md:inline-block" style={{ width: 1, height: 28, background: 'rgba(184,150,46,0.2)' }} />

          {/* Nav inline */}
          <div className="flex items-center gap-4 flex-wrap">
            {['About','Products','Services','Industries','FAQ','Contact'].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`}
                className="font-mono uppercase"
                style={{
                  fontSize: '0.6rem', letterSpacing: '0.22em',
                  color: 'rgba(245,232,199,0.7)',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color='#DBC77A'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color='rgba(245,232,199,0.7)'}>
                {l}
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* ── GIANT FULL-WIDTH BRAND NAME ── */}
      <div className="w-full overflow-hidden select-none" style={{ marginTop:'-0.05em' }}>
        <div className="relative px-4 md:px-10" style={{ lineHeight:0.82 }}>

          {/* Word 1: PINE — solid white */}
          <div className="pp-ftr-block">
            <span className="font-serif font-light pp-ftr-size"
              style={{
                lineHeight:0.82,
                letterSpacing:'-0.03em',
                color:'rgba(255,255,255,0.92)',
                display:'block',
              }}>
              PINE
            </span>
          </div>

          {/* Word 2: PACK — gold outlined */}
          <div className="pp-ftr-block">
            <span className="font-serif font-light pp-ftr-size"
              style={{
                lineHeight:0.82,
                letterSpacing:'-0.03em',
                WebkitTextStroke:'2px #B8962E',
                color:'transparent',
                display:'block',
              }}>
              PACK
            </span>
          </div>

        </div>
      </div>
      <style>{`
        .pp-ftr-block { display: block; }
        .pp-ftr-size  { font-size: clamp(3.2rem, 26vw, 30rem); }
        @media (min-width: 900px) {
          .pp-ftr-block              { display: inline-block; }
          .pp-ftr-block:first-child  { margin-right: 0.08em; }
          .pp-ftr-size               { font-size: clamp(9rem, 23vw, 30rem); }
        }
      `}</style>

      {/* ── Bottom bar ── */}
      <div className="px-5 md:px-14 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left"
        style={{ borderTop:'1px solid rgba(184,150,46,0.12)' }}>
        <div className="inline-flex items-center gap-3"
          style={{
            padding:'6px 14px',
            borderRadius:999,
            border:'1px solid rgba(184,150,46,0.18)',
            background:'rgba(184,150,46,0.04)',
          }}>
          <span className="w-2 h-2 rounded-full animate-pulse"
            style={{ background:'#B8962E', boxShadow:'0 0 8px #B8962E' }} />
          <span className="font-mono uppercase"
            style={{ fontSize:'0.6rem', color:'rgba(245,232,199,0.55)', letterSpacing:'0.26em' }}>
            ISPM-15&nbsp;Certified&nbsp;·&nbsp;24–48h&nbsp;Delivery
          </span>
        </div>
        <span className="font-mono uppercase"
          style={{ fontSize:'0.6rem', color:'rgba(245,232,199,0.35)', letterSpacing:'0.24em' }}>
          &copy;&nbsp;2026&nbsp;Pine&nbsp;Pack&nbsp;Timber&nbsp;Trading&nbsp;LLC
        </span>
      </div>

    </footer>
  );
}


/* Product data */
const PRODUCTS = [
  { id:'ST-01', title:'Standard & Euro Pallets',  desc:'1200x800mm Euro, 1200x1000mm standard, two-way & four-way forklift entry.' },
  { id:'ST-02', title:'ISPM-15 Export Pallets',   desc:'Heat treated & IPPC stamped. Compliant for 180+ countries including EU, USA, China.' },
  { id:'CR-01', title:'Wooden Crates & Boxes',    desc:'Closed, open & slatted crates for heavy machinery, fragile cargo and electronics.' },
  { id:'CD-01', title:'Cable Drums & Reels',      desc:'Plywood & solid timber drums for electrical, telecom and oil & gas projects.' },
  { id:'PL-01', title:'Sawn Timber & Planks',     desc:'Softwood & hardwood timber for construction, packaging, and carpentry.' },
  { id:'XC-01', title:'Industrial Packing Wood',  desc:'Dunnage, bracing, machine packing and custom export packing materials.' },
];

const ABOUT_FEATURES = [
  { label:'ISPM-15 Certified Heat Treatment', desc:'Export compliant wooden pallets for 180+ countries — IPPC stamped, full documentation provided.' },
  { label:'In-House Custom Manufacturing',    desc:'Pallets and crates built to your exact load capacity, dimensions & forklift configuration.' },
  { label:'Heavy-Duty Load Capacity',         desc:'Engineered for machinery, cables, oil & gas equipment — up to 2,000+ kg rated builds.' },
  { label:'Fast Delivery Across UAE & Oman',   desc:'All seven UAE emirates and Oman — 24–48 hour lead times. Open to all GCC countries.' },
  { label:'Bulk Supply Capability',           desc:'Guaranteed weekly and monthly stock for manufacturers, exporters & distribution centres.' },
  { label:'Direct Importer of Raw Materials',  desc:'We import wood and plywood directly from global sources — especially premium European timber — cutting out middlemen for better quality and pricing.' },
  { label:'Direct Manufacturer Rates',        desc:'Competitive AED pricing — no middleman markup, bulk order discounts available.' },
];

/* ═══════════════════════════════════════════════════════════════
   About Section — scroll-spring driven, large bold typography
═══════════════════════════════════════════════════════════════ */
function AboutSection({ features }: { features: typeof ABOUT_FEATURES }) {
  const sectionRef = useRef<HTMLElement>(null);

  // Track scroll progress from when section enters view to when it reaches top
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 88%', 'start 8%'],
  });
  // Spring smoothing for premium elastic feel
  const s = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  // Left column — heading
  const hY       = useTransform(s, [0, 0.55], [70, 0]);
  const hX       = useTransform(s, [0, 0.55], [-45, 0]);
  const hOpacity = useTransform(s, [0, 0.48], [0, 1]);

  // Body block
  const bY       = useTransform(s, [0.08, 0.62], [50, 0]);
  const bOpacity = useTransform(s, [0.08, 0.55], [0, 1]);

  // Stats
  const stY      = useTransform(s, [0.18, 0.68], [40, 0]);
  const stO      = useTransform(s, [0.18, 0.62], [0, 1]);

  // Right column
  const rX       = useTransform(s, [0.12, 0.65], [60, 0]);
  const rOpacity = useTransform(s, [0.12, 0.58], [0, 1]);

  // Gold divider line
  const lineW    = useTransform(s, [0.15, 0.55], ['0%', '100%']);

  return (
    <section id="about" ref={sectionRef} className="w-full relative lg:h-[280vh]">
      <div className="relative lg:sticky lg:top-0 lg:h-screen w-full overflow-hidden">

        <div className="absolute inset-0 pointer-events-none z-[1]"
          style={{ background:'rgba(4,3,8,0.82)' }} />
        <div className="absolute inset-0 pointer-events-none z-[1]"
          style={{ background:'linear-gradient(to bottom,#0A0A0C 0%,transparent 12%,transparent 88%,#0A0A0C 100%)' }} />

        <div className="relative lg:absolute inset-0 z-[2] flex flex-col justify-center py-20 lg:py-0"
          style={{ alignItems: 'stretch' }}>
          <div style={{
            width: '100%',
            maxWidth: '1400px',
            marginLeft: 'auto',
            marginRight: 'auto',
            paddingLeft: 'clamp(1.25rem, 4vw, 4rem)',
            paddingRight: 'clamp(1.25rem, 4vw, 4rem)',
          }}>

            {/* ── EYEBROW — glass pill chip ── */}
            <motion.div style={{ y: hY, opacity: hOpacity }} className="mb-10 md:mb-14">
              <span className="inline-flex items-center"
                style={{
                  padding:'6px 18px',
                  borderRadius:999,
                  border:'1px solid rgba(184,150,46,0.32)',
                  background:'linear-gradient(135deg, rgba(184,150,46,0.1), rgba(184,150,46,0.02))',
                  backdropFilter:'blur(6px)',
                }}>
                <span className="font-mono uppercase tracking-[0.45em]"
                  style={{ fontSize:'0.6rem', color:'#DBC77A' }}>
                  ◆&nbsp;&nbsp;02&nbsp;·&nbsp;Who&nbsp;We&nbsp;Are
                </span>
              </span>
            </motion.div>

            {/* ── BIG HEADING ── */}
            <motion.div style={{ y: hY, x: hX, opacity: hOpacity }} className="mb-16 md:mb-20">
              <div style={{ display:'flex', flexWrap:'wrap', alignItems:'baseline', gap:'0.15em 0.38em' }}>
                <h2 className="font-serif tracking-tight text-white"
                  style={{ fontSize:'clamp(2.6rem,5.5vw,7.5rem)', lineHeight:0.92, fontWeight:600, margin:0 }}>
                  Dubai&rsquo;s
                </h2>
                <h2 className="font-serif italic tracking-tight"
                  style={{ fontSize:'clamp(2.6rem,5.5vw,7.5rem)', lineHeight:0.92, fontWeight:600, color:'#B8962E', margin:0 }}>
                  Wood Packaging
                </h2>
                <h2 className="font-serif tracking-tight text-white"
                  style={{ fontSize:'clamp(2.6rem,5.5vw,7.5rem)', lineHeight:0.92, fontWeight:600, margin:0 }}>
                  Manufacturer
                </h2>
              </div>
              {/* triple-hairline signature — varying weights */}
              <motion.div style={{ marginTop:'2.5rem', width: lineW, maxWidth:'520px' }}>
                <div style={{ height:'3px', background:'linear-gradient(to right,#B8962E,#DBC77A 40%,rgba(184,150,46,0.1))' }} />
                <div style={{ height:'1px', marginTop:'6px', width:'62%', background:'rgba(184,150,46,0.55)' }} />
                <div style={{ height:'1px', marginTop:'4px', width:'22%', background:'rgba(184,150,46,0.35)' }} />
              </motion.div>
            </motion.div>

            {/* ── BOTTOM SPLIT — asymmetric 58/42, generous gutter ── */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.38fr_1fr] gap-16 lg:gap-[120px] items-start mt-20 md:mt-24">

              {/* LEFT */}
              <motion.div style={{ y: bY, opacity: bOpacity }}>

                <p style={{ fontSize:'clamp(1.05rem,1.3vw,1.2rem)', color:'rgba(255,255,255,0.86)', fontWeight:300,
                  lineHeight:1.9, margin:0, maxWidth:'46ch', marginBottom:'4rem' }}>
                  Pine Pack Timber Trading LLC manufactures ISPM-15 certified pallets,
                  export-grade crates, heat treated timber and custom industrial packaging.
                  Direct importers of premium European timber — supplying all UAE, Oman &amp; GCC.
                </p>

                {/* ── Stats — brass-plaque, italic gold serif + full-height dividers ── */}
                <motion.div
                  style={{ y: stY, opacity: stO,
                    borderTop:'1px solid rgba(184,150,46,0.35)',
                    borderBottom:'1px solid rgba(184,150,46,0.35)',
                    marginBottom:'3.5rem' }}
                  className="flex">
                  {[{n:'180+',l:'Export Countries'},{n:'24–48h',l:'UAE Delivery'},{n:'2,000+',l:'KG Rated'}].map((st,i) => (
                    <div key={st.l} className="flex-1 flex flex-col justify-center"
                      style={{
                        padding:'2rem 1.5rem',
                        paddingLeft: i === 0 ? 0 : '2rem',
                        gap:'0.85rem',
                        borderLeft: i > 0 ? '1px solid rgba(184,150,46,0.28)' : 'none',
                      }}>
                      <span className="font-serif italic"
                        style={{ fontSize:'clamp(2.2rem,3.4vw,3.75rem)', color:'#DBC77A',
                          lineHeight:1, fontWeight:500, letterSpacing:'-0.01em' }}>
                        {st.n}
                      </span>
                      <span className="font-mono uppercase"
                        style={{ fontSize:'0.6rem', letterSpacing:'0.28em', color:'rgba(255,255,255,0.42)' }}>
                        {st.l}
                      </span>
                    </div>
                  ))}
                </motion.div>

                {/* ── Region strip — diamond separators, wax-seal feel ── */}
                <motion.div style={{ y: stY, opacity: stO, marginBottom:'4rem' }}>
                  <span className="font-mono uppercase block" style={{
                    fontSize:'0.55rem', letterSpacing:'0.42em',
                    color:'rgba(184,150,46,0.55)', marginBottom:'0.9rem' }}>
                    Supplying
                  </span>
                  <div className="flex flex-wrap items-center" style={{ gap:'0.55rem 0.9rem' }}>
                    {['All UAE','Oman','Saudi Arabia','Qatar','Kuwait','Bahrain'].map((loc, i, arr) => (
                      <React.Fragment key={loc}>
                        <span className="font-mono uppercase"
                          style={{ fontSize:'0.7rem', letterSpacing:'0.3em', color:'#DBC77A' }}>
                          {loc}
                        </span>
                        {i < arr.length - 1 && (
                          <span style={{ color:'rgba(184,150,46,0.45)', fontSize:'0.55rem', lineHeight:1 }}>◆</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </motion.div>

                {/* ── CTA — premium pill gradient ── */}
                <motion.a href="#contact" style={{ opacity: stO }}
                  className="inline-flex items-center gap-3 group w-fit"
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.transform='translateY(-2px)';
                    (e.currentTarget as HTMLElement).style.boxShadow='0 16px 36px rgba(184,150,46,0.5)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.transform='translateY(0)';
                    (e.currentTarget as HTMLElement).style.boxShadow='0 10px 28px rgba(184,150,46,0.28)';
                  }}>
                  <span className="inline-flex items-center gap-3 font-mono uppercase"
                    style={{
                      padding:'14px 28px',
                      borderRadius:999,
                      background:'linear-gradient(135deg,#B8962E 0%,#DBC77A 100%)',
                      color:'#0a0810',
                      fontWeight:600,
                      fontSize:'0.68rem',
                      letterSpacing:'0.32em',
                      boxShadow:'0 10px 28px rgba(184,150,46,0.28)',
                      transition:'transform 0.3s cubic-bezier(0.22,1,0.36,1), box-shadow 0.3s',
                    }}>
                    Request a Free Quote
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </motion.a>
              </motion.div>

              {/* ── RIGHT — capabilities rail with oversized 01 focal ── */}
              <motion.div style={{ x: rX, opacity: rOpacity }} className="hidden lg:block">
                <div className="flex items-center" style={{ marginBottom:'3rem' }}>
                  <p className="font-mono uppercase" style={{
                    fontSize:'0.6rem', letterSpacing:'0.55em', color:'#B8962E' }}>
                    Our Capabilities
                  </p>
                  <div className="h-px flex-1" style={{
                    background:'linear-gradient(to right,rgba(184,150,46,0.4),rgba(184,150,46,0))',
                    marginLeft:20 }} />
                </div>

                {/* Oversized focal 01 — the hero capability */}
                <div className="relative" style={{
                  marginBottom:'2rem', paddingBottom:'2rem',
                  borderBottom:'1px solid rgba(184,150,46,0.18)' }}>
                  <span className="font-serif italic absolute select-none pointer-events-none"
                    style={{
                      fontSize:'clamp(5rem,9vw,10rem)', lineHeight:0.85,
                      color:'transparent',
                      WebkitTextStroke:'1px rgba(184,150,46,0.35)',
                      top:'-0.25em', left:'-0.05em',
                      fontWeight:500 }}>
                    01
                  </span>
                  <div style={{ paddingLeft:'clamp(4.5rem,8vw,8rem)', paddingTop:'0.5rem' }}>
                    <span className="font-mono uppercase block" style={{
                      fontSize:'0.55rem', letterSpacing:'0.45em',
                      color:'rgba(184,150,46,0.7)', marginBottom:'0.75rem' }}>
                      Hero Capability
                    </span>
                    <span className="font-serif block" style={{
                      fontSize:'clamp(1.3rem,1.55vw,1.65rem)', color:'#fff',
                      lineHeight:1.3, fontWeight:400 }}>
                      {features[0].label}
                    </span>
                  </div>
                </div>

                {/* Remaining capabilities */}
                <div>
                  {features.slice(1).map((item, idx) => {
                    const i = idx + 1;
                    return (
                      <div key={i}
                        className="group flex items-center cursor-default transition-all duration-300"
                        style={{
                          padding:'1.4rem 0',
                          borderBottom:'1px solid rgba(255,255,255,0.06)',
                          gap:'2.25rem' }}
                        onMouseEnter={e => {
                          (e.currentTarget as HTMLElement).style.borderBottomColor = 'rgba(184,150,46,0.45)';
                          (e.currentTarget as HTMLElement).style.paddingLeft = '1rem';
                        }}
                        onMouseLeave={e => {
                          (e.currentTarget as HTMLElement).style.borderBottomColor = 'rgba(255,255,255,0.06)';
                          (e.currentTarget as HTMLElement).style.paddingLeft = '0';
                        }}>
                        <span className="font-serif italic flex-shrink-0"
                          style={{ fontSize:'1.1rem', color:'rgba(184,150,46,0.7)',
                            minWidth:'2.5rem', lineHeight:1, fontWeight:500 }}>
                          {String(i+1).padStart(2,'0')}
                        </span>
                        <span className="font-serif transition-colors duration-300"
                          style={{ fontSize:'clamp(1rem,1.15vw,1.2rem)',
                            color:'rgba(255,255,255,0.82)', lineHeight:1.4, fontWeight:400 }}
                          onMouseEnter={e => (e.currentTarget as HTMLElement).style.color='#fff'}
                          onMouseLeave={e => (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.82)'}>
                          {item.label}
                        </span>
                        <span className="ml-auto font-serif italic opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1"
                          style={{ color:'#B8962E', fontSize:'1rem' }}>→</span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   Main Overlay
═══════════════════════════════════════════════════════════════ */
export const Overlay = () => {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);
  const heroY       = useTransform(scrollYProgress, [0, 0.22], [0, -60]);
  const [loaded, setLoaded] = useState(false);

  // Cursor glow — desktop only
  useEffect(() => {
    const orb = document.createElement('div');
    orb.className = 'cursor-glow';
    document.body.appendChild(orb);
    const move = (e: MouseEvent) => {
      orb.style.left = e.clientX + 'px';
      orb.style.top  = e.clientY + 'px';
    };
    window.addEventListener('mousemove', move);
    return () => { window.removeEventListener('mousemove', move); orb.remove(); };
  }, []);

  return (
    <>
      <PageLoader onComplete={() => setLoaded(true)} />
      {/* Ambient gold orbs */}
      <div className="ambient-orb-1" />
      <div className="ambient-orb-2" />
      <div className="relative z-10 w-full" style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.4s ease' }}>
      <ProgressBar scrollYProgress={scrollYProgress} />
      <Nav />
      <TimelineRail scrollYProgress={scrollYProgress} />

      {/* ── HERO — Hollywood Poster ─────────────────────────── */}
      <section id="home" className="h-screen w-full flex flex-col relative overflow-hidden">

        {/* Full-bleed video */}
        <video autoPlay muted loop playsInline preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ willChange: 'transform' }}
          src={heroBg} />

        {/* Only darken the very top (nav) and very bottom (billing block) */}
        <div className="absolute top-0 left-0 right-0 z-[1]"
          style={{ height:'22%', background:'linear-gradient(to bottom,rgba(4,4,6,0.78),transparent)' }} />
        <div className="absolute bottom-0 left-0 right-0 z-[1]"
          style={{ height:'40%', background:'linear-gradient(to top,rgba(4,4,6,0.98),rgba(4,4,6,0.7),transparent)' }} />

        {/* ── Studio tag — top centre ── */}
        <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.6, delay:0.2 }}
          className="absolute top-20 md:top-24 left-0 right-0 z-[2] flex flex-col items-center gap-2 px-4">
          <div className="flex items-center gap-4">
            <div className="h-px w-12" style={{ background:'rgba(184,150,46,0.5)' }} />
            <span className="font-mono uppercase tracking-[0.7em]"
              style={{ fontSize:'0.55rem', color:'rgba(184,150,46,0.9)', letterSpacing:'0.55em',
                textShadow:'0 1px 12px rgba(0,0,0,1), 0 0 30px rgba(0,0,0,0.8)' }}>
              Pine Pack Timber Trading LLC
            </span>
            <div className="h-px w-12" style={{ background:'rgba(184,150,46,0.5)' }} />
          </div>
          <span className="font-mono uppercase tracking-[0.4em]"
            style={{ fontSize:'0.48rem', color:'rgba(255,255,255,0.55)',
              textShadow:'0 1px 8px rgba(0,0,0,1)' }}>
            Dubai Industrial City &middot; United Arab Emirates
          </span>
        </motion.div>

        {/* ── Main title — dead centre ── */}
        <div className="absolute inset-0 z-[2] flex flex-col items-center justify-center text-center px-6">

          {/* Pre-title */}
          <motion.p initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
            transition={{ duration:0.55, delay:0.35 }}
            className="font-mono uppercase tracking-[0.5em] mb-6"
            style={{ fontSize:'0.62rem', color:'rgba(220,190,80,0.95)',
              textShadow:'0 1px 16px rgba(0,0,0,1), 0 0 40px rgba(0,0,0,0.9)' }}>
            Premium Wood Packaging &mdash; Manufactured in Dubai
          </motion.p>

          {/* THE BIG TITLE */}
          <div className="space-y-0">
            {/* WOODEN — outline stroke */}
            <div style={{ overflow:'hidden' }}>
              <motion.div initial={{ y:'110%' }} animate={{ y:0 }}
                transition={{ duration:0.95, delay:0.45, ease:[0.22,1,0.36,1] }}>
                <h1 className="font-serif font-light block text-center"
                  style={{
                    fontSize:'clamp(4rem,12vw,13rem)', lineHeight:0.85,
                    color:'transparent',
                    WebkitTextStroke:'2px rgba(255,255,255,1)',
                    letterSpacing:'-0.02em',
                    filter:'drop-shadow(0 2px 20px rgba(0,0,0,1)) drop-shadow(0 0 60px rgba(0,0,0,0.9))',
                  }}>
                  WOODEN
                </h1>
              </motion.div>
            </div>

            {/* PALLETS — solid gold */}
            <div style={{ overflow:'hidden' }}>
              <motion.div initial={{ y:'110%' }} animate={{ y:0 }}
                transition={{ duration:0.95, delay:0.58, ease:[0.22,1,0.36,1] }}>
                <h1 className="font-serif font-light block text-center"
                  style={{
                    fontSize:'clamp(4rem,12vw,13rem)', lineHeight:0.85,
                    color:'#DBC77A',
                    letterSpacing:'-0.02em',
                    textShadow:'0 2px 40px rgba(0,0,0,1), 0 0 80px rgba(0,0,0,0.95), 0 4px 4px rgba(0,0,0,0.8)',
                  }}>
                  PALLETS
                </h1>
              </motion.div>
            </div>
          </div>

          {/* Gold divider */}
          <motion.div initial={{ scaleX:0 }} animate={{ scaleX:1 }}
            transition={{ duration:0.8, delay:0.9 }}
            className="origin-center my-6"
            style={{ width:'clamp(160px,30vw,320px)', height:'1px',
              background:'linear-gradient(to right,transparent,#B8962E,transparent)' }} />

          {/* Tagline */}
          <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }}
            transition={{ duration:0.6, delay:1.05 }}
            className="font-serif italic font-light"
            style={{
              fontSize:'clamp(1rem,2vw,1.75rem)',
              color:'rgba(255,255,255,1)',
              letterSpacing:'0.05em',
              textShadow:'0 2px 30px rgba(0,0,0,1), 0 0 60px rgba(0,0,0,1)',
            }}>
            Crafted in Dubai. Shipped to the World.
          </motion.p>

          {/* CTAs — premium pill buttons */}
          <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
            transition={{ duration:0.55, delay:1.2 }}
            className="flex flex-wrap items-center justify-center gap-4 mt-10">
            <a href="#contact"
              className="group inline-flex items-center gap-3 font-bold font-mono uppercase tracking-[0.4em]"
              style={{
                fontSize:'0.68rem', padding:'16px 34px',
                borderRadius: 999,
                background:'linear-gradient(135deg,#B8962E 0%,#DBC77A 100%)',
                color:'#0a0810',
                boxShadow:'0 14px 36px rgba(184,150,46,0.4)',
                transition:'transform 0.3s cubic-bezier(0.22,1,0.36,1), box-shadow 0.3s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform='translateY(-2px)';
                (e.currentTarget as HTMLElement).style.boxShadow='0 20px 44px rgba(184,150,46,0.55)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform='translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow='0 14px 36px rgba(184,150,46,0.4)';
              }}>
              Request Free Quote
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a href="tel:+97145580614"
              className="inline-flex items-center gap-3 font-mono uppercase tracking-[0.3em]"
              style={{
                fontSize:'0.68rem', padding:'16px 32px',
                borderRadius: 999,
                border:'1px solid rgba(219,199,122,0.45)',
                color:'#F5E8C7',
                textShadow:'0 1px 8px rgba(0,0,0,0.9)',
                backdropFilter:'blur(8px)',
                background:'rgba(184,150,46,0.08)',
                transition:'background 0.3s, border-color 0.3s, transform 0.3s cubic-bezier(0.22,1,0.36,1)',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background='rgba(184,150,46,0.18)';
                (e.currentTarget as HTMLElement).style.borderColor='#DBC77A';
                (e.currentTarget as HTMLElement).style.transform='translateY(-2px)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background='rgba(184,150,46,0.08)';
                (e.currentTarget as HTMLElement).style.borderColor='rgba(219,199,122,0.45)';
                (e.currentTarget as HTMLElement).style.transform='translateY(0)';
              }}>
              +971 4 558 0614
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}
          transition={{ duration:0.7, delay:1.6 }}
          className="absolute bottom-8 left-0 right-0 z-[2] flex justify-center">
          <motion.div animate={{ y:[0,7,0] }} transition={{ repeat:Infinity, duration:1.8, ease:'easeInOut' }}
            className="w-px h-7" style={{ background:'linear-gradient(to bottom,rgba(184,150,46,0.7),transparent)' }} />
        </motion.div>

      </section>

      {/* ── CLIENT / TRUST BAR ───────────────────────────────── */}
      <ClientBar />

            {/* ── ABOUT ────────────────────────────────────────────── */}
      <AboutSection features={ABOUT_FEATURES} />

            {/* ── PRODUCTS ─────────────────────── */}


      <ProductShowcase />
      <QualitySection />
      <ServicesSection />
      <Industries />
      <FAQ />
      <Contact />
      <Footer />
      </div>
    </>
  );
};

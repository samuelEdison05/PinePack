import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogoMark } from './LogoMark';

interface Props { onComplete: () => void; }

export function PageLoader({ onComplete }: Props) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const FILL_MS = 1600;
    const start = performance.now();

    const tick = (now: number) => {
      const p = Math.min((now - start) / FILL_MS, 1);
      setProgress(p);
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => setExiting(true), 240);
      }
    };
    requestAnimationFrame(tick);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!exiting && (
        <motion.div
          key="loader"
          exit={{ y: '-102%' }}
          transition={{ duration: 0.82, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed', inset: 0, zIndex: 999999,
            background: '#030205',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            gap: 0,
          }}>

          {/* Corner accents */}
          {[
            { top: 24, left: 24 },
            { top: 24, right: 24 },
            { bottom: 24, left: 24 },
            { bottom: 24, right: 24 },
          ].map((pos, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute', ...pos,
                width: 20, height: 20,
                borderTop: i < 2 ? '1px solid rgba(184,150,46,0.35)' : undefined,
                borderBottom: i >= 2 ? '1px solid rgba(184,150,46,0.35)' : undefined,
                borderLeft: i % 2 === 0 ? '1px solid rgba(184,150,46,0.35)' : undefined,
                borderRight: i % 2 === 1 ? '1px solid rgba(184,150,46,0.35)' : undefined,
              }} />
          ))}

          {/* Real brand logo — draws itself then reveals text */}
          <motion.div
            initial={{ opacity: 0, scale: 0.78 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            style={{ marginBottom: 14 }}>
            <LogoMark size={80} mode="draw" delay={0.1} showText={true} />
          </motion.div>

          {/* Tagline — fades in after logo text appears */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.6 }}
            style={{
              fontFamily: '"Outfit", sans-serif',
              fontWeight: 300,
              fontSize: '0.52rem', letterSpacing: '0.42em',
              color: 'rgba(184,150,46,0.5)', textTransform: 'uppercase',
              marginBottom: 44,
            }}>
            Dubai Industrial City &nbsp;·&nbsp; UAE
          </motion.p>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{ width: 'clamp(160px,22vw,240px)', position: 'relative' }}>
            {/* Track */}
            <div style={{ height: 1, background: 'rgba(255,255,255,0.07)', width: '100%' }} />
            {/* Fill */}
            <div style={{
              position: 'absolute', top: 0, left: 0, height: 1,
              width: `${progress * 100}%`,
              background: 'linear-gradient(to right, #B8962E, #DBC77A)',
              transition: 'width 0.05s linear',
            }} />
            {/* Glow tip */}
            <div style={{
              position: 'absolute', top: -2, height: 5, width: 5,
              borderRadius: '50%',
              background: '#DBC77A',
              left: `calc(${progress * 100}% - 2px)`,
              boxShadow: '0 0 8px 2px rgba(219,199,122,0.7)',
              transition: 'left 0.05s linear',
            }} />
          </motion.div>

          {/* % counter */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            style={{
              fontFamily: '"Fira Code", monospace',
              fontSize: '0.5rem', letterSpacing: '0.2em',
              color: 'rgba(255,255,255,0.18)', textTransform: 'uppercase',
              marginTop: 10,
            }}>
            {Math.round(progress * 100)}%
          </motion.p>

        </motion.div>
      )}
    </AnimatePresence>
  );
}

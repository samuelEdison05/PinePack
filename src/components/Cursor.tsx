import { useEffect, useRef } from 'react';

/**
 * Custom cursor — gold dot + lagging ring.
 * Only activates on pointer:fine devices (mouse/trackpad).
 * Ring expands gold on hover over interactive elements.
 */
export function Cursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only on real pointer devices
    if (!window.matchMedia('(pointer: fine)').matches) return;

    document.body.classList.add('custom-cursor');

    const pos  = { x: -200, y: -200 };
    const ring = { x: -200, y: -200 };
    let hovering = false;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${pos.x}px`;
        dotRef.current.style.top  = `${pos.y}px`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      hovering = !!(
        t.matches('a,button,input,textarea,select,[role=button]') ||
        t.closest('a,button,[role=button]')
      );
    };

    const loop = () => {
      ring.x += (pos.x - ring.x) * 0.11;
      ring.y += (pos.y - ring.y) * 0.11;
      if (ringRef.current) {
        const r = ringRef.current;
        r.style.left = `${ring.x}px`;
        r.style.top  = `${ring.y}px`;
        r.style.width  = hovering ? '44px' : '28px';
        r.style.height = hovering ? '44px' : '28px';
        r.style.borderColor = hovering ? '#B8962E' : 'rgba(255,255,255,0.28)';
        r.style.background  = hovering ? 'rgba(184,150,46,0.06)' : 'transparent';
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(raf);
      document.body.classList.remove('custom-cursor');
    };
  }, []);

  return (
    <>
      {/* Dot — snaps instantly */}
      <div ref={dotRef} style={{
        position: 'fixed', zIndex: 99999, pointerEvents: 'none',
        width: 7, height: 7, borderRadius: '50%',
        background: '#B8962E',
        transform: 'translate(-50%,-50%)',
        top: 0, left: 0,
        transition: 'opacity 0.2s',
        mixBlendMode: 'normal',
      }} />
      {/* Ring — lags behind */}
      <div ref={ringRef} style={{
        position: 'fixed', zIndex: 99998, pointerEvents: 'none',
        width: 28, height: 28, borderRadius: '50%',
        border: '1px solid rgba(255,255,255,0.28)',
        transform: 'translate(-50%,-50%)',
        top: 0, left: 0,
        transition: 'width 0.35s cubic-bezier(0.22,1,0.36,1), height 0.35s cubic-bezier(0.22,1,0.36,1), border-color 0.3s ease, background 0.3s ease',
      }} />
    </>
  );
}

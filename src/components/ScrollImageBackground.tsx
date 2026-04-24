import React, { useEffect, useRef } from 'react';

// Every 5th frame — ~48 frames, fast load, smooth animation
const rawModules = import.meta.glob<string>(
  '../Assets/frames/*.jpg',
  { query: '?url', import: 'default', eager: true }
);

const FRAME_URLS: string[] = Object.entries(rawModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .filter((_, i) => i % 5 === 0)
  .map(([, url]) => url);

const TOTAL = FRAME_URLS.length;

export default function ScrollImageBackground() {
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const bitmaps     = useRef<ImageBitmap[]>([]);
  const frameRef    = useRef(TOTAL - 1);   // current frame index (float)
  const rafPending  = useRef(false);
  const allLoaded   = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    if (!ctx) return;

    /* ── Resize ── */
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(frameRef.current);
    };

    /* ── Draw exact frame ── */
    const drawFrame = (idx: number) => {
      const i   = Math.max(0, Math.min(TOTAL - 1, Math.round(idx)));
      const bmp = bitmaps.current[i];
      if (!bmp) return;
      ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    };

    /* ── Calculate target frame from scroll ── */
    const getFrame = (): number => {
      const heroHeight = window.innerHeight;
      const scrollY    = window.scrollY;

      const aboutEl     = document.getElementById('about');
      const aboutTop    = aboutEl ? aboutEl.offsetTop    : heroHeight;
      const aboutHeight = aboutEl ? aboutEl.offsetHeight : heroHeight * 2.8;
      const aboutEnd    = aboutTop + aboutHeight;

      if (scrollY <= aboutEnd) {
        // REWIND through About section: last frame → first frame
        const p = Math.min(1, Math.max(0, (scrollY - aboutTop) / aboutHeight));
        return (1 - p) * (TOTAL - 1);
      } else {
        // FORWARD after About: first frame → last frame
        const scrollAfterAbout = scrollY - aboutEnd;
        const maxScroll = Math.max(1,
          document.documentElement.scrollHeight - window.innerHeight - aboutEnd
        );
        const p = Math.min(1, scrollAfterAbout / maxScroll);
        return p * (TOTAL - 1);
      }
    };

    /* ── Scroll handler — zero lag, rAF-synced ── */
    const onScroll = () => {
      const heroHeight = window.innerHeight;
      const scrollY    = window.scrollY;

      // Opacity fade in as About enters view
      const fadeZone       = heroHeight * 0.12;
      canvas.style.opacity = String(Math.min(1, Math.max(0, (scrollY - heroHeight) / fadeZone)));

      // Calculate exact frame for this scroll position
      frameRef.current = getFrame();

      // Schedule draw on next paint — prevents multiple draws per frame
      if (!rafPending.current) {
        rafPending.current = true;
        requestAnimationFrame(() => {
          drawFrame(frameRef.current);
          rafPending.current = false;
        });
      }
    };

    /* ── Progressive frame loading: first 20 immediately, rest deferred ── */
    let loadedCount = 0;
    const PRIORITY_COUNT = 20;

    const loadFrame = (i: number) => {
      const img = new Image();
      img.onload = () => {
        createImageBitmap(img).then(bmp => {
          bitmaps.current[i] = bmp;
          loadedCount++;
          // Draw first frame as soon as it's ready
          if (i === 0) drawFrame(0);
          // Once priority frames are done, trigger scroll draw
          if (loadedCount === PRIORITY_COUNT) onScroll();
          if (loadedCount === TOTAL) allLoaded.current = true;
        });
      };
      img.src = FRAME_URLS[i];
    };

    // Load first 20 frames immediately
    for (let i = 0; i < Math.min(PRIORITY_COUNT, TOTAL); i++) loadFrame(i);

    // Load remaining frames after 1.5s (after page is interactive)
    setTimeout(() => {
      for (let i = PRIORITY_COUNT; i < TOTAL; i++) loadFrame(i);
    }, 1500);

    resize();
    window.addEventListener('resize', resize,   { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      bitmaps.current.forEach(bmp => bmp?.close?.());
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position:     'fixed',
        inset:         0,
        width:        '100%',
        height:       '100%',
        zIndex:        0,
        opacity:       0,
      }}
    />
  );
}

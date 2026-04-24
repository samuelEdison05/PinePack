import React, { useEffect, useRef } from 'react';

/**
 * ScrollReveal — wraps children with a smooth fade-up on scroll.
 * Uses IntersectionObserver + CSS transitions (no framer-motion dependency).
 * Easing: cubic-bezier(0.22, 1, 0.36, 1) — Apple-style spring feel.
 */
interface Props {
  children: React.ReactNode;
  delay?: 0 | 1 | 2 | 3 | 4;        // maps to .reveal-delay-N
  y?: number;                          // custom translateY start (px)
  className?: string;
  threshold?: number;                  // 0–1, default 0.12
  as?: keyof JSX.IntrinsicElements;
}

export function ScrollReveal({
  children,
  delay = 0,
  y = 36,
  className = '',
  threshold = 0.12,
  as: Tag = 'div',
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Apply custom Y offset if not the default
    if (y !== 36) {
      el.style.transform = `translateY(${y}px)`;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          obs.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -60px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, y]);

  const delayClass = delay > 0 ? ` reveal-delay-${delay}` : '';

  return (
    // @ts-ignore — dynamic tag
    <Tag ref={ref} className={`reveal${delayClass} ${className}`}>
      {children}
    </Tag>
  );
}

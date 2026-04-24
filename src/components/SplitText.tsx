import React, { useEffect, useRef, useState } from 'react';

interface Props {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;       // base delay in seconds
  stagger?: number;     // per-word stagger
  duration?: number;    // seconds
  as?: keyof JSX.IntrinsicElements;
  threshold?: number;
}

/**
 * SplitText — each word slides up from below on scroll enter.
 * Easing: cubic-bezier(0.22,1,0.36,1) — Apple spring feel.
 */
export function SplitText({
  text,
  className = '',
  style = {},
  delay = 0,
  stagger = 0.055,
  duration = 0.8,
  as: Tag = 'div',
  threshold = 0.15,
}: Props) {
  const ref   = useRef<HTMLElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
      { threshold, rootMargin: '-60px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  const words = text.split(' ');

  return (
    // @ts-ignore
    <Tag
      ref={ref}
      className={className}
      style={{ ...style, display: 'flex', flexWrap: 'wrap', columnGap: '0.28em', rowGap: 0 }}
    >
      {words.map((word, i) => (
        <span key={i} style={{ overflow: 'hidden', display: 'inline-block', lineHeight: 'inherit' }}>
          <span style={{
            display: 'inline-block',
            transform: vis ? 'translateY(0) skewY(0deg)' : 'translateY(108%) skewY(4deg)',
            opacity:   vis ? 1 : 0,
            transition: `transform ${duration}s cubic-bezier(0.22,1,0.36,1) ${delay + i * stagger}s,
                         opacity   ${duration * 0.55}s ease ${delay + i * stagger}s`,
          }}>
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}

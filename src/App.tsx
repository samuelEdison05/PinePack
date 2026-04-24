import React, { Suspense, lazy } from 'react';
import { Overlay } from './components/Overlay';

// Lazy-load the image background — doesn't block first paint
const ScrollImageBackground = lazy(() => import('./components/ScrollImageBackground'));

export default function App() {
  return (
    <main className="bg-[#050505] text-white selection:bg-white selection:text-black min-h-screen font-sans">
      {/* Scroll-driven wood image sequence — fixed fullscreen behind all content */}
      <Suspense fallback={null}>
        <ScrollImageBackground />
      </Suspense>

      {/* HTML content overlay */}
      <Overlay />
    </main>
  );
}

import React from 'react';
import { Header } from './components/Header';
import { RooftopHero } from './components/RooftopHero';
import { CatAnimation } from './components/CatAnimation';
import { AccordionSection } from './components/AccordionSection';
import { BloomGame } from './components/BloomGame';
import { Footer } from './components/Footer';
import { AudioPlayer } from './components/AudioPlayer';

// Decorative twinkling star layer for the full-page background
function StarsLayer() {
  const stars = React.useMemo(
    () =>
      Array.from({ length: 80 }).map((_, i) => ({
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 2.2 + 0.8,
        dur: Math.random() * 4 + 3,
        delay: Math.random() * 6,
      })),
    []
  );

  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
      {stars.map(s => (
        <div
          key={s.id}
          className="star"
          style={{
            top: s.top,
            left: s.left,
            width: s.size + 'px',
            height: s.size + 'px',
            '--dur': s.dur + 's',
            animationDelay: s.delay + 's',
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

export default function App() {
  return (
    <div className="page-wrapper">
      {/* Fixed background layer */}
      <div className="bg-layer">
        <StarsLayer />
        <div className="orb-indigo" />
        <div className="orb-rose" />
      </div>

      {/* Floating audio player */}
      <AudioPlayer />

      {/* Page content */}
      <main className="main-content">
        <Header />
        <RooftopHero />
        <CatAnimation />
        <AccordionSection />
        <BloomGame />
        <Footer />
      </main>
    </div>
  );
}

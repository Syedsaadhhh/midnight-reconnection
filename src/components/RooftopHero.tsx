import React from 'react';
import { motion } from 'framer-motion';

// Beautiful hand-crafted hero card — no external API needed
export const RooftopHero: React.FC = () => {
  // Generate a handful of tiny stars for the hero card background
  const miniStars = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 1.8 + 0.8,
    dur: Math.random() * 3 + 2,
    delay: Math.random() * 4,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: 'easeOut', delay: 0.3 }}
      className="hero-card"
    >
      {/* Gradient background */}
      <div className="hero-bg" />

      {/* Mini star field */}
      <div className="hero-stars-inner" aria-hidden="true">
        {miniStars.map(s => (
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

      {/* Moon */}
      <motion.div
        className="hero-moon"
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
      />

      {/* Cats */}
      <div className="hero-cats">
        {/* Black cat */}
        <motion.div
          className="cat-body cat-black"
          animate={{ y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
        >
          <div className="cat-head">
            <div className="cat-ear-l" />
            <div className="cat-ear-r" />
            <div className="cat-eye-l" />
            <div className="cat-eye-r" />
          </div>
          <div className="cat-torso" />
        </motion.div>

        {/* Orange cat */}
        <motion.div
          className="cat-body cat-orange"
          animate={{ y: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
        >
          <div className="cat-head">
            <div className="cat-ear-l" />
            <div className="cat-ear-r" />
            <div className="cat-eye-l" />
            <div className="cat-eye-r" />
          </div>
          <div className="cat-torso" />
        </motion.div>
      </div>

      {/* Floating heart between cats */}
      <motion.div
        className="hero-heart"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.5, type: 'spring' }}
      >
        ❤️
      </motion.div>

      {/* Quote overlay */}
      <div className="hero-quote-box glass">
        <p className="hero-quote-text">
          "The easiest silence I&rsquo;ve ever shared with anyone was sitting next to you."
        </p>
      </div>
    </motion.div>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const POSITIONS = [
  { x: '18%', y: '30%' },
  { x: '50%', y: '15%' },
  { x: '82%', y: '30%' },
  { x: '75%', y: '72%' },
  { x: '50%', y: '88%' },
  { x: '25%', y: '72%' },
];
const TOTAL = POSITIONS.length;

export const BloomGame: React.FC = () => {
  const [count, setCount] = useState(0);
  const [bloomed, setBloomed] = useState<boolean[]>(new Array(TOTAL).fill(false));

  const handleTap = () => {
    if (count < TOTAL) {
      const next = [...bloomed];
      next[count] = true;
      setBloomed(next);
      setCount(count + 1);
    }
  };

  return (
    <motion.section
      className="bloom-section"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7 }}
    >
      <div style={{ textAlign: 'center' }}>
        <h2 className="bloom-title">Bloom for Her</h2>
        <p className="bloom-subtitle">tap to grow each rose</p>
      </div>

      {/* Rose garden */}
      <div className="bloom-garden" aria-label={`${count} of ${TOTAL} roses bloomed`}>
        <AnimatePresence>
          {bloomed.map((isBloomed, i) =>
            isBloomed ? (
              <motion.div
                key={i}
                className="bloom-rose"
                style={{ left: POSITIONS[i].x, top: POSITIONS[i].y }}
                initial={{ scale: 0, opacity: 0, rotate: -30 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 240, damping: 16 }}
              >
                🌹
              </motion.div>
            ) : null
          )}
        </AnimatePresence>
      </div>

      {/* Button */}
      <button
        onClick={handleTap}
        disabled={count === TOTAL}
        className="bloom-btn"
        aria-label={count === TOTAL ? 'All roses bloomed' : `Bloom rose ${count + 1}`}
      >
        {count === TOTAL ? '🌹 Heart Bloomed' : `Bloom Flower (${count}/${TOTAL})`}
      </button>

      {/* Final message */}
      <AnimatePresence>
        {count === TOTAL && (
          <motion.div
            className="bloom-message glass"
            initial={{ opacity: 0, scale: 0.88, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, type: 'spring', stiffness: 160 }}
          >
            <p className="bloom-message-title">I&rsquo;m Sorry, Aisha 💕</p>
            <p className="bloom-message-sub">
              Every rose is a word I couldn&rsquo;t say. I mean them all.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

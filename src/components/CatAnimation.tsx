import React from 'react';
import { motion } from 'framer-motion';

export const CatAnimation: React.FC = () => (
  <motion.div
    className="cat-section glass"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.7 }}
  >
    {/* Duo of cats */}
    <div className="cat-duo">
      {/* Floating heart above */}
      <motion.div
        className="cat-duo-heart"
        initial={{ opacity: 0, scale: 0, y: 10 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, type: 'spring', stiffness: 200 }}
      >
        ❤️
      </motion.div>

      {/* Black cat */}
      <motion.div
        className="cat-body cat-black"
        animate={{ y: [0, -3, 0] }}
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
        animate={{ y: [0, -4, 0] }}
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

    <div className="cat-caption">
      <p className="cat-caption-main">Me &amp; You.</p>
      <p className="cat-caption-sub">Side by side, eventually.</p>
    </div>
  </motion.div>
);

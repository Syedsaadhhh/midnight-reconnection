import React from 'react';
import { motion } from 'framer-motion';

export const Header: React.FC = () => (
  <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="glass header-badge"
    >
      <motion.span
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        style={{ color: '#FDA4AF', lineHeight: 1 }}
      >
        ❤️
      </motion.span>
      <span className="header-badge-text">August 1 &bull; A Quiet Moment</span>
    </motion.div>

    <motion.h1
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
      className="header-title text-gradient text-glow"
    >
      For Aisha
    </motion.h1>
  </header>
);

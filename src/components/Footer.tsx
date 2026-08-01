import React from 'react';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => (
  <motion.footer
    className="footer"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1 }}
  >
    <p className="footer-script">Always, Saad</p>
    <p className="footer-date">August 1, 2026 &bull; Under the same stars</p>
    <motion.p
      className="footer-heart"
      animate={{ scale: [1, 1.3, 1] }}
      transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
    >
      ❤️
    </motion.p>
  </motion.footer>
);

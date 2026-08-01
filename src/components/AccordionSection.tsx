import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const items = [
  {
    id: 'talks',
    title: 'Late Night Conversations',
    content:
      'The 4 AM talks were always the easiest part of my day. No filter, no expectations—just us.',
  },
  {
    id: 'rooftop',
    title: 'Rooftop Moments',
    content:
      "I still think about that moment we shared on the campus rooftop around 5 PM that day. The city felt quiet for once.",
  },
  {
    id: 'story',
    title: 'The Real Story',
    content:
      "If I seemed distant, please know it wasn't because I stopped caring.",
  },
];

export const AccordionSection: React.FC = () => {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <motion.section
      className="accordion-section"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7 }}
    >
      {/* Background image */}
      <img
        src="https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&q=70"
        alt=""
        aria-hidden="true"
        className="accordion-bg"
        loading="lazy"
      />

      <div className="accordion-content">
        <h2 className="accordion-heading">The Unsaid Things</h2>

        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 + 0.1 }}
          >
            <button
              id={`accordion-btn-${item.id}`}
              aria-expanded={expanded === item.id}
              aria-controls={`accordion-body-${item.id}`}
              onClick={() => setExpanded(expanded === item.id ? null : item.id)}
              className="accordion-item-btn glass"
            >
              <span className="accordion-item-title">{item.title}</span>
              <span
                className={`material-symbols-outlined accordion-item-icon ${
                  expanded === item.id ? 'open' : ''
                }`}
              >
                expand_more
              </span>
            </button>

            <AnimatePresence initial={false}>
              {expanded === item.id && (
                <motion.div
                  id={`accordion-body-${item.id}`}
                  role="region"
                  aria-labelledby={`accordion-btn-${item.id}`}
                  key="body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="accordion-item-body glass"
                  style={{ overflow: 'hidden', marginTop: '-1px', borderRadius: '0 0 18px 18px' }}
                >
                  <div className="accordion-item-body-inner">{item.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

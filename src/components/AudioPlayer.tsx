import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {
        // Autoplay blocked — user already tapped so this should work fine
      });
    }
    setIsPlaying(prev => !prev);
  };

  return (
    <>
      <audio ref={audioRef} loop src="/angel.mp3" preload="none" />
      <motion.button
        onClick={togglePlay}
        className={`audio-btn glass ${isPlaying ? 'playing' : ''}`}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={isPlaying ? 'pause' : 'play'}
            className="material-symbols-outlined"
            style={{ fontSize: '20px', lineHeight: 1 }}
            initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
            transition={{ duration: 0.2 }}
          >
            {isPlaying ? 'pause' : 'play_arrow'}
          </motion.span>
        </AnimatePresence>
        <span className="audio-label">
          {isPlaying ? 'Angel – Adrian Sina' : 'Play Music'}
        </span>
      </motion.button>
    </>
  );
};
